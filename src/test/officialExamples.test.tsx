import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import stripJsonComments from "strip-json-comments";
import Visualize from "../visualizer/main.tsx";
import jsonObjectStore, { setObject } from "../store/reduxJsonObjectStore.tsx";
import { RuleSet } from "../utils/definitions.tsx";

// Official examples from the FlexMatch Developer Guide. See fixtures/official-examples/README.md.
const fixtures = import.meta.glob<string>("./fixtures/official-examples/*.jsonc", {
    query: "?raw",
    import: "default",
    eager: true,
});

// Rule sets that cover syntax the official examples do not use. See fixtures/syntax/README.md.
const syntaxFixtures = import.meta.glob<string>("./fixtures/syntax/*.jsonc", {
    query: "?raw",
    import: "default",
    eager: true,
});

function toCases(files: Record<string, string>) {
    return Object.entries(files)
        .map(([path, text]) => [path.split("/").pop() as string, text] as const)
        .sort(([a], [b]) => a.localeCompare(b));
}

const cases = toCases(fixtures);
const syntaxCases = toCases(syntaxFixtures);

// Body element of the SectionPanelContainer that owns the heading.
function panelBody(heading: HTMLElement): Element | null {
    let node: HTMLElement | null = heading.parentElement;
    while (node) {
        const body = node.querySelector('div[style*="width: 450px"]');
        if (body) return body;
        node = node.parentElement;
    }
    return null;
}

afterEach(() => {
    cleanup();
});

describe("official FlexMatch rule set examples", () => {
    it("loads all 11 examples", () => {
        expect(cases).toHaveLength(11);
    });

    it.each(cases)("%s renders every section and rule", (_file, text) => {
        expectRendersEverySectionAndRule(text);
    });
});

describe("syntax fixtures", () => {
    it.each(syntaxCases)("%s renders every section and rule", (_file, text) => {
        expectRendersEverySectionAndRule(text);
    });
});

function expectRendersEverySectionAndRule(text: string) {
    // Same parsing as the editor (useEditorValueManager): strip comments, then JSON.parse.
    const ruleSet = JSON.parse(stripJsonComments(text)) as RuleSet;

    render(<Visualize />);
    act(() => {
        jsonObjectStore.dispatch(setObject(ruleSet));
    });

    for (const title of ["Match overview", "Teams", "Player attributes", "Algorithms"]) {
        expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    }

    // The panel header is rendered for any rule type, so also check that the
    // rule-type specific component rendered something inside the panel.
    const rules = ruleSet.rules ?? [];
    for (const rule of rules) {
        const heading = screen.getByRole("heading", { name: `${rule.name} Rule` });
        expect(panelBody(heading)?.childElementCount ?? 0, `${rule.name} (${rule.type}) panel is empty`).toBeGreaterThan(0);
    }

    const typeCounts = new Map<string, number>();
    for (const rule of rules) {
        typeCounts.set(rule.type, (typeCounts.get(rule.type) ?? 0) + 1);
    }
    for (const [type, count] of typeCounts) {
        expect(screen.getAllByText(`type: ${type}`)).toHaveLength(count);
    }

    const expansionsHeadings = screen.queryAllByRole("heading", { name: "Expansions" });
    expect(expansionsHeadings).toHaveLength(ruleSet.expansions ? 1 : 0);
}
