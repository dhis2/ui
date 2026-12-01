import { theme } from '@dhis2/ui-constants'
import cx from 'classnames'
import React, { forwardRef } from 'react'

export interface OuTreeContainerProps {
    /** The tree's name, read when it is focused. */
    ariaLabel?: string
    /** The id of the element that names the tree, instead of `ariaLabel`. */
    ariaLabelledBy?: string
    /** The element id of the focused row, while the container has focus. */
    activeDescendantId?: string
    onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>
    onClick?: React.MouseEventHandler<HTMLDivElement>
    onFocus?: React.FocusEventHandler<HTMLDivElement>
    onBlur?: React.FocusEventHandler<HTMLDivElement>
    onPointerDown?: React.PointerEventHandler<HTMLDivElement>
    onPointerUp?: React.PointerEventHandler<HTMLDivElement>
    className?: string
    dataTest?: string
    children?: React.ReactNode
}

/**
 * The tree's scroll element: fills its box, so the box needs a height. The
 * ref is the virtualiser's scroll element. It is also the element that
 * holds DOM focus for the tree, the one tab stop, naming the focused row,
 * and takes the keys and the clicks; the rows themselves are not focusable.
 */
export const OuTreeContainer = forwardRef<HTMLDivElement, OuTreeContainerProps>(
    function OuTreeContainer(
        {
            ariaLabel,
            ariaLabelledBy,
            activeDescendantId,
            onKeyDown,
            onClick,
            onFocus,
            onBlur,
            onPointerDown,
            onPointerUp,
            className,
            dataTest,
            children,
        },
        ref
    ) {
        return (
            <div
                ref={ref}
                role="tree"
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                tabIndex={0}
                aria-activedescendant={activeDescendantId}
                onKeyDown={onKeyDown}
                onClick={onClick}
                onFocus={onFocus}
                onBlur={onBlur}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                data-test={dataTest}
                className={cx('container', className)}
            >
                {children}
                <style jsx>{`
                    .container {
                        height: 100%;
                        width: 100%;
                        overflow: auto;
                        position: relative;
                    }
                    .container:focus {
                        outline: none;
                    }
                    /* The focused row shows the ring; without one, the box does. */
                    .container:focus-visible:not([aria-activedescendant]) {
                        box-shadow: inset 0 0 0 2px ${theme.focus};
                    }
                `}</style>
            </div>
        )
    }
)
