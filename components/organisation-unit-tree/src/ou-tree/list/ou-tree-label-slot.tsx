import React from 'react'

export interface OuTreeLabelSlotProps {
    /** The element id the row's `aria-labelledby` names. */
    id: string
    children: React.ReactNode
}

/**
 * The label slot of a node row: the element that names the row, so the
 * row's controls, the arrow and the eye, stay out of its name. No box of
 * its own, so the label lays out as before.
 */
export const OuTreeLabelSlot = ({ id, children }: OuTreeLabelSlotProps) => (
    <span id={id} className="slot">
        {children}
        <style jsx>{`
            .slot {
                display: contents;
            }
        `}</style>
    </span>
)
