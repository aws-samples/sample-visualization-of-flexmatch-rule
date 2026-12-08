import { describe, expect, it } from "vitest";
import { CompoundTreeNode, parseCompoundStatement } from "../utils/compoundStatementParser.tsx";

// Reduce a tree to "op(child, child)" so tests compare structure only.
function shape(node: CompoundTreeNode): string {
    const children = [node.left, node.right].filter((c): c is CompoundTreeNode => c !== undefined);
    return children.length === 0 ? node.value : `${node.value}(${children.map(shape).join(", ")})`;
}

describe("parseCompoundStatement", () => {
    it("parses a rule name as a leaf", () => {
        expect(shape(parseCompoundStatement("SkillRule"))).toBe("SkillRule");
    });

    it("parses binary operators", () => {
        expect(shape(parseCompoundStatement("and(A, B)"))).toBe("and(A, B)");
        expect(shape(parseCompoundStatement("or(A,B)"))).toBe("or(A, B)");
        expect(shape(parseCompoundStatement("xor( A , B )"))).toBe("xor(A, B)");
    });

    it("parses not with a single argument", () => {
        const tree = parseCompoundStatement("not(CasualMode)");
        expect(shape(tree)).toBe("not(CasualMode)");
        expect(tree.right).toBeUndefined();
    });

    it("parses the official example", () => {
        const statement = "or(and(SeriousPlayers, VeryCloseSkill), and(CasualPlayers, SomewhatCloseSkill))";
        expect(shape(parseCompoundStatement(statement)))
            .toBe("or(and(SeriousPlayers, VeryCloseSkill), and(CasualPlayers, SomewhatCloseSkill))");
    });

    it("parses not nested in other operators", () => {
        expect(shape(parseCompoundStatement("and(not(A), or(B, not(C)))"))).toBe("and(not(A), or(B, not(C)))");
        expect(shape(parseCompoundStatement("not(and(A, B))"))).toBe("not(and(A, B))");
    });

    it("keeps an expression with the wrong number of arguments as a leaf", () => {
        expect(shape(parseCompoundStatement("not(A, B)"))).toBe("not(A, B)");
        expect(shape(parseCompoundStatement("and(A)"))).toBe("and(A)");
    });

    it("assigns depth and the index within each depth", () => {
        const tree = parseCompoundStatement("and(not(A), B)");
        expect([tree.depth, tree.depth_idx]).toEqual([0, 0]);
        expect([tree.left?.depth, tree.left?.depth_idx]).toEqual([1, 0]);
        expect([tree.left?.left?.depth, tree.left?.left?.depth_idx]).toEqual([2, 0]);
        expect([tree.right?.depth, tree.right?.depth_idx]).toEqual([1, 1]);
    });

    it("gives every node a unique id", () => {
        const ids: string[] = [];
        const walk = (n?: CompoundTreeNode) => { if (!n) return; ids.push(n.id); walk(n.left); walk(n.right); };
        walk(parseCompoundStatement("and(not(A), or(B, not(C)))"));
        expect(new Set(ids).size).toBe(ids.length);
    });
});
