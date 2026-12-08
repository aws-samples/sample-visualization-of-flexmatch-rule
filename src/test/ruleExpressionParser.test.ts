import { describe, expect, it } from "vitest";
import { resolveFlexMatchExpression } from "../utils/ruleExpressionParser.tsx";
import { enrichTeamsForVisualization } from "../store/teamEnrichment.tsx";
import { RuleSet } from "../utils/definitions.tsx";

const ruleSet: RuleSet = {
    ruleLanguageVersion: "1.0",
    playerAttributes: [{ name: "skill", type: "number", default: "10" }],
    teams: [
        { name: "red", minPlayers: 2, maxPlayers: 4, quantity: 1 },
        { name: "blue", minPlayers: 2, maxPlayers: 4, quantity: 1 },
    ],
};
const teams = enrichTeamsForVisualization(ruleSet);

describe("resolveFlexMatchExpression aggregations", () => {
    // Every aggregation in the FlexMatch property expression reference that returns a number.
    it.each(["min", "max", "avg", "median", "sum", "count", "stddev"])("supports %s", (op) => {
        const perTeam = resolveFlexMatchExpression(`${op}(teams[*].players.attributes[skill])`, teams);
        expect(perTeam.operations).toEqual([op]);
        expect(perTeam.extractedData).toEqual(["num", "num"]);

        const wholeMatch = resolveFlexMatchExpression(`${op}(flatten(teams[*].players.attributes[skill]))`, teams);
        expect(wholeMatch.operations).toEqual(["flatten", op]);
        expect(wholeMatch.extractedData).toBe("num");
    });
});
