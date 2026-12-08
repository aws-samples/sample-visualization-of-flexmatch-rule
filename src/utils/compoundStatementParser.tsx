// Parser for the "statement" of a FlexMatch compound rule.
// Supported operators (https://docs.aws.amazon.com/gameliftservers/latest/flexmatchguide/match-rules-reference-ruletype.html):
//   and(a, b), or(a, b), xor(a, b) take two arguments; not(a) takes one.

export interface CompoundTreeNode {
    value: string;
    left?: CompoundTreeNode;
    right?: CompoundTreeNode;
    depth: number;
    // Position of the node among the nodes at the same depth (used for layout).
    depth_idx: number;
    id: string;
}

const OPERATOR_ARITY: Record<string, number> = {
    and: 2,
    or: 2,
    xor: 2,
    not: 1,
};

// Split "a, f(b, c), d" into ["a", "f(b, c)", "d"], only at commas outside parentheses.
// Returns null when the parentheses are unbalanced.
function splitTopLevelArguments(text: string): string[] | null {
    const args: string[] = [];
    let depth = 0;
    let start = 0;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === "(") depth++;
        else if (c === ")") {
            depth--;
            if (depth < 0) return null;
        } else if (c === "," && depth === 0) {
            args.push(text.slice(start, i).trim());
            start = i + 1;
        }
    }
    if (depth !== 0) return null;
    args.push(text.slice(start).trim());
    return args;
}

// Returns the operator and its arguments when the statement is "op(...)" with the right
// number of arguments for a known operator, otherwise null.
function matchOperator(statement: string): { operator: string; args: string[] } | null {
    const match = statement.match(/^(\w+)\s*\(([\s\S]*)\)$/);
    if (!match) return null;
    const operator = match[1];
    const arity = OPERATOR_ARITY[operator];
    if (arity === undefined) return null;
    const args = splitTopLevelArguments(match[2]);
    if (!args || args.length !== arity || args.some((a) => a === "")) return null;
    return { operator, args };
}

function parseNode(statement: string, depth: number, depthCounters: number[], id: string): CompoundTreeNode {
    if (depth >= depthCounters.length) {
        depthCounters.push(0);
    }
    const depthIndex = depthCounters[depth]++;

    const trimmed = statement.trim();
    const matched = matchOperator(trimmed);
    if (!matched) {
        // A rule name, or an expression that cannot be parsed: show it as is.
        return { value: trimmed, depth, depth_idx: depthIndex, id };
    }

    const [first, second] = matched.args;
    return {
        value: matched.operator,
        left: parseNode(first, depth + 1, depthCounters, `${id}-0`),
        right: second === undefined ? undefined : parseNode(second, depth + 1, depthCounters, `${id}-1`),
        depth,
        depth_idx: depthIndex,
        id,
    };
}

export function parseCompoundStatement(statement: string): CompoundTreeNode {
    return parseNode(statement, 0, [], "n");
}
