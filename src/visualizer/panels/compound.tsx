import React from 'react';
import BooleanNode from "../../components/flow/BooleanNode.tsx";
import { Edge, MarkerType, Node } from '@xyflow/react';
import { Icon, SpaceBetween } from '@cloudscape-design/components';
import ReactFlowCanvas from "../../components/flow/ReactFlowCanvas.tsx";
import { CompoundTreeNode, parseCompoundStatement } from "../../utils/compoundStatementParser.tsx";


interface CompoundRule {
    name: string;
    type: string;
    statement: string;
}

interface CompoundRuleProps {
    CompoundRule: CompoundRule;
}

function traverseRuleTreeFromRoot(
    node: CompoundTreeNode,
    nodes: Node[],
    onNodeVisit: (node: CompoundTreeNode, nodes: Node[]) => void) {
    onNodeVisit(node, nodes);

    if (node.left) {
        traverseRuleTreeFromRoot(node.left, nodes, onNodeVisit);
    }
    if (node.right) {
        traverseRuleTreeFromRoot(node.right, nodes, onNodeVisit);
    }
}




const Compound: React.FC<CompoundRuleProps> = ({ CompoundRule }) => {

    const ruleTree = parseCompoundStatement(CompoundRule.statement);

    const nodeTypes = { compoundNode: BooleanNode };
    const centerX = 350;
    const centerY = 30;

    const nodes: Node[] = [];
    const edges: Edge[] = [];

    // 上から下へ
    traverseRuleTreeFromRoot(ruleTree, nodes, (node, nodes) => {
        const isLeaf = !node.left && !node.right;

        const x = centerX - node.depth * 100 - (isLeaf ? 150 : 0);
        const y = centerY + node.depth_idx * 240 / (Math.pow(2, node.depth));


        nodes.push(
            {
                id: node.id,
                type: "compoundNode",
                position: { x, y },
                data: {
                    label: (
                        (isLeaf) ?
                            <>
                                <Icon name="filter" /> {node.value} rule
                            </> :
                            <>
                                {node.value}
                            </>
                    ),
                    name: "user-profile-active",
                    size: "small",
                    isLogicNode: isLeaf,
                    logicType: node.value,
                },
            }
        );

        if (node.left) {
            edges.push(
                {
                    // type: 'icon-edge',
                    id: `e${node.id}-${node.left.id}-reference`,
                    source: node.left.id,
                    target: node.id,
                    targetHandle: 'left',
                    sourceHandle: 'source',
                    markerEnd: { type: MarkerType.Arrow, },
                    style: { strokeWidth: 2, },
                }
            )
        }
        if (node.right) {
            edges.push(
                {
                    // type: 'icon-edge',
                    id: `e${node.id}-${node.right.id}-reference`,
                    source: node.right.id,
                    target: node.id,
                    targetHandle: 'right',
                    sourceHandle: 'source',
                    markerEnd: {
                        type: MarkerType.Arrow,
                    },
                    style: { strokeWidth: 2, },
                }
            )
        }

    });


    return (
        <div style={{ minWidth: "400px" }}>
            <SpaceBetween size="xxxs" direction="vertical">

                <ReactFlowCanvas
                    key={"reactflow"}
                    nodes={nodes}
                    edges={edges}
                    nodeTypes={nodeTypes}

                    width="400px"
                    height="260px"
                />

            </SpaceBetween>

        </div>
    );
};

export default Compound;
