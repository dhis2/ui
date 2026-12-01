import { colors, theme } from '@dhis2/ui-constants'
import cx from 'classnames'
import React from 'react'
import { useHoverReport } from './use-hover-report'

export interface OuTreeRowContainerProps {
    depth: number
    /** The element id `aria-activedescendant` names. */
    elementId?: string
    /** Shows the focus ring: the focused row while the tree has keyboard focus. */
    focused?: boolean
    ariaExpanded?: boolean
    ariaLabel?: string
    /** The id of the element that names the row, a node row's label slot. */
    ariaLabelledBy?: string
    /** The id of the element that describes the row, a failed node's retry. */
    ariaDescribedBy?: string
    ariaBusy?: boolean
    /** The row's place among its siblings; a result placeholder has none. */
    posInSet?: number
    setSize?: number
    /** Announced as `aria-keyshortcuts`: how to reach the row's controls. */
    keyshortcuts?: string
    /** The indent level whose guide segment is lit on this row. */
    litLevel?: number
    /** The pointer entered the guide segment at a level, or left it. */
    onGuideHover?: (level: number | undefined) => void
    /** A click on the guide segment at a level; the container does not get it. */
    onGuideClick?: (level: number) => void
    rowKind?:
        | 'node'
        | 'children-skeleton'
        | 'children-error'
        | 'result-skeleton'
        | 'result-error'
        | 'roots'
    id?: string
    dataTest?: string
    className?: string
    children: React.ReactNode
}

/**
 * The element every row sits in, a treeitem with one indent element per
 * level. It is not focusable and takes no click: the tree container holds
 * focus and the keys, and focuses the row a click lands in; a row's
 * actions are its controls. Nothing is selectable yet, so every row says
 * so. A child marked `data-hover-only`, the eye, shows while the row is
 * hovered or focused. The segments report the hover left when the row
 * unmounts under the pointer, as a row scrolled out of the virtual range
 * does.
 */
export const OuTreeRowContainer = ({
    depth,
    elementId,
    focused = false,
    ariaExpanded,
    ariaLabel,
    ariaLabelledBy,
    ariaDescribedBy,
    ariaBusy,
    posInSet,
    setSize,
    keyshortcuts,
    litLevel,
    onGuideHover,
    onGuideClick,
    rowKind,
    id,
    dataTest,
    className,
    children,
}: OuTreeRowContainerProps) => {
    const guideHover = useHoverReport<number>(onGuideHover)
    return (
        <div
            id={elementId}
            className={cx('row', { focused }, className)}
            role="treeitem"
            aria-selected={false}
            aria-level={depth + 1}
            aria-expanded={ariaExpanded}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            aria-busy={ariaBusy || undefined}
            aria-posinset={posInSet}
            aria-setsize={setSize}
            aria-keyshortcuts={keyshortcuts}
            data-row-kind={rowKind}
            data-id={id}
            data-test={dataTest}
        >
            {Array.from({ length: depth }, (_, level) => (
                <span
                    key={level}
                    className={cx('indent', { lit: level === litLevel })}
                    data-level={level}
                    aria-hidden
                    onPointerEnter={() => guideHover.enter(level)}
                    onPointerLeave={guideHover.leave}
                    onClick={
                        onGuideClick &&
                        ((event) => {
                            event.stopPropagation()
                            onGuideClick(level)
                        })
                    }
                />
            ))}
            {children}
            <style jsx>{`
                .row {
                    min-height: 24px;
                    display: flex;
                    align-items: flex-start;
                    border-radius: 3px;
                }
                .focused {
                    box-shadow: inset 0 0 0 2px ${theme.focus};
                }
                .row :global([data-hover-only]) {
                    visibility: hidden;
                }
                .row:hover :global([data-hover-only]),
                .focused :global([data-hover-only]) {
                    visibility: visible;
                }
                .indent {
                    flex-shrink: 0;
                    align-self: stretch;
                    width: 24px;
                    position: relative;
                }
                .indent::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    bottom: 0;
                    inset-inline-start: 11px;
                    width: 1px;
                    background: ${colors.grey400};
                }
                .indent.lit {
                    cursor: pointer;
                }
                .indent.lit::after {
                    background: ${colors.grey500};
                }
            `}</style>
        </div>
    )
}
