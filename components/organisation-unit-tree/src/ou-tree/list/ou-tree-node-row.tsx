import React, { memo } from 'react'
import type { ChildrenStatus, StoredNode } from '../node-store'
import type { MatchSplitter } from '../search'
import {
    type Row,
    useOuTreeActions,
    useOuTreeMatchSplitter,
    useOuTreeNode,
    useOuTreeRowElementId,
    useOuTreeRowGuide,
    useOuTreeSearchTerm,
    OuTreeRowKeyProvider,
} from '../tree'
import { OuTreeLabelSlot } from './ou-tree-label-slot'
import { OuTreeMatchedText } from './ou-tree-matched-text'
import { OuTreeNodeLabel } from './ou-tree-node-label'
import { OuTreeNodeToggle } from './ou-tree-node-toggle'
import { OuTreeRetryNode } from './ou-tree-retry-node'
import { OuTreeRevealToggle } from './ou-tree-reveal-toggle'
import { OuTreeRowContainer } from './ou-tree-row-container'

export type NodeRow = Extract<Row, { kind: 'node' }>

export interface RenderLabelProps {
    node: StoredNode
    isOpen: boolean
    childrenStatus: ChildrenStatus
    depth: number
    toggle: () => void
    /** A direct search result; false in browse mode. */
    isResult: boolean
    /** The effective search term; undefined in browse mode. */
    searchTerm: string | undefined
    /** Cuts a label into plain and matched segments for the term; undefined in browse mode. */
    splitMatches: MatchSplitter | undefined
}

/**
 * Renders the label slot of a node row; must be a stable function. While
 * the node's children failed to load, the slot sits inside the row's retry
 * button. A control in the label calls `useOuTreeRowControl` and spreads
 * its `controlProps` to be one of the row's controls: out of the page's
 * tab order, reached from the row with Shift+Enter and then Tab, acted on
 * with Enter or Space; without it the tree leaves the element alone.
 */
export type RenderLabel = (props: RenderLabelProps) => React.ReactNode

export interface OuTreeNodeRowProps {
    row: NodeRow
    renderLabel?: RenderLabel
    dataTest?: string
}

interface DefaultLabelProps {
    node: StoredNode
    isResult: boolean
    splitMatches: MatchSplitter | undefined
    dataTest: string
}

/** The label slot when no renderLabel is given: the name, its matches marked. */
const DefaultLabel = ({
    node,
    isResult,
    splitMatches,
    dataTest,
}: DefaultLabelProps) => (
    <OuTreeNodeLabel result={isResult} dataTest={`${dataTest}-label`}>
        {isResult && splitMatches ? (
            <OuTreeMatchedText
                segments={splitMatches(node.displayName)}
                dataTest={`${dataTest}-match`}
            />
        ) : (
            node.displayName
        )}
    </OuTreeNodeLabel>
)

interface NodeBodyProps {
    node: StoredNode
    isOpen: boolean
    loading: boolean
    failed: boolean
    /** The label slot's element id, which names the row. */
    labelId: string
    /** The retry button's element id, which describes a failed row. */
    retryId: string
    onRetry: () => void
    onToggle: () => void
    /** The toggle's line is the lit guide. */
    lit: boolean
    onToggleHover: (hovered: boolean) => void
    dataTest: string
    /** The label slot. */
    children: React.ReactNode
}

/**
 * The toggle and the label slot, or, while the node's first page failed,
 * the retry button around the label slot.
 */
const NodeBody = ({
    node,
    isOpen,
    loading,
    failed,
    labelId,
    retryId,
    onRetry,
    onToggle,
    lit,
    onToggleHover,
    dataTest,
    children,
}: NodeBodyProps) => {
    const slot = <OuTreeLabelSlot id={labelId}>{children}</OuTreeLabelSlot>
    if (failed) {
        return (
            <OuTreeRetryNode
                id={retryId}
                onRetry={onRetry}
                dataTest={`${dataTest}-retry`}
            >
                {slot}
            </OuTreeRetryNode>
        )
    }
    return (
        <>
            <OuTreeNodeToggle
                leaf={node.leaf}
                open={isOpen}
                loading={isOpen && loading}
                onToggle={onToggle}
                lit={lit}
                onHoverChange={onToggleHover}
                dataTest={dataTest}
            />
            {slot}
        </>
    )
}

export const OuTreeNodeRow = memo(function OuTreeNodeRow({
    row,
    renderLabel,
    dataTest = 'dhis2-uicore-outree',
}: OuTreeNodeRowProps) {
    const {
        node,
        isOpen,
        childrenStatus,
        isResult,
        isRevealed,
        hasMatchingChildren,
        isHovered,
        isFocused,
    } = useOuTreeNode(row.id)
    const { open, toggle, toggleRevealed, setHovered, setHoveredGuide } =
        useOuTreeActions()
    const { litLevel, isGuideAncestor, onGuideHover, onGuideClick } =
        useOuTreeRowGuide(row.id)
    const searchTerm = useOuTreeSearchTerm()
    const splitMatches = useOuTreeMatchSplitter()
    const elementId = useOuTreeRowElementId(row.id)
    if (!node) {
        // Rows are built from stored nodes and nodes are never removed.
        throw new Error(`Node row ${row.id} has no node in the store`)
    }
    const onToggle = () => toggle(row.id)
    const pruned = row.view === 'pruned'
    // A pruned-tree node lists all its children only once revealed; its
    // matching children need no page. A failed first page means the node
    // did not open, or keeps its matching children, and the row's body is
    // then a button that requests the page again.
    const showsAllChildren = !pruned || isRevealed
    const failed = showsAllChildren && childrenStatus.status === 'failed'
    const loading = showsAllChildren && childrenStatus.status === 'loading'
    const hasArrow = !node.leaf && !failed && !(isOpen && loading)
    // The eye swaps a visible list of matching children for all of them;
    // it shows while the pointer is over the row or the row is focused.
    const showsEye =
        pruned && hasMatchingChildren && isOpen && (isHovered || isFocused)
    const hasControl = hasArrow || showsEye || failed
    // The label names the row, so its controls do not; a failed node's
    // retry describes it.
    const labelId = `${elementId}-label`
    const retryId = `${elementId}-retry`

    return (
        <OuTreeRowKeyProvider rowKey={row.id}>
            <OuTreeRowContainer
                depth={row.depth}
                elementId={elementId}
                focused={isFocused}
                rowKind="node"
                id={row.id}
                ariaExpanded={node.leaf ? undefined : isOpen}
                posInSet={row.posInSet}
                setSize={row.setSize}
                ariaLabelledBy={labelId}
                ariaDescribedBy={failed ? retryId : undefined}
                keyshortcuts={hasControl ? 'Shift+Enter' : undefined}
                litLevel={litLevel}
                onGuideHover={onGuideHover}
                onGuideClick={onGuideClick}
                onHoverChange={(hovered) =>
                    setHovered(hovered ? row.id : undefined)
                }
                dataTest={`${dataTest}-row`}
            >
                <NodeBody
                    node={node}
                    isOpen={isOpen}
                    loading={loading}
                    failed={failed}
                    labelId={labelId}
                    retryId={retryId}
                    onRetry={() => open(row.id)}
                    onToggle={onToggle}
                    lit={isGuideAncestor}
                    onToggleHover={(hovered) =>
                        setHoveredGuide(
                            hovered
                                ? { key: row.id, level: row.depth }
                                : undefined
                        )
                    }
                    dataTest={dataTest}
                >
                    {renderLabel ? (
                        renderLabel({
                            node,
                            isOpen,
                            childrenStatus,
                            depth: row.depth,
                            toggle: onToggle,
                            isResult,
                            searchTerm,
                            splitMatches,
                        })
                    ) : (
                        <DefaultLabel
                            node={node}
                            isResult={isResult}
                            splitMatches={splitMatches}
                            dataTest={dataTest}
                        />
                    )}
                </NodeBody>
                {showsEye && (
                    <OuTreeRevealToggle
                        revealed={isRevealed}
                        onToggle={() => toggleRevealed(row.id)}
                        dataTest={`${dataTest}-reveal`}
                    />
                )}
            </OuTreeRowContainer>
        </OuTreeRowKeyProvider>
    )
})
