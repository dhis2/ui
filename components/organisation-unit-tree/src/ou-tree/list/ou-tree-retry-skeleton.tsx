import i18n from '@dhis2/d2-i18n'
import { colors, theme } from '@dhis2/ui-constants'
import { IconSync16 } from '@dhis2/ui-icons'
import { Tooltip } from '@dhis2-ui/tooltip'
import React from 'react'
import { useOuTreeRowControl } from '../tree'

export interface OuTreeRetrySkeletonProps {
    onRetry: () => void
    /** In the tab order; otherwise the row's inner focus reaches it. */
    tabbable?: boolean
    dataTest?: string
}

/**
 * A retry control that is itself the error bar, standing for a node that
 * did not load, with the sync icon shown on hover and focus. Clicking
 * reloads.
 */
interface RetryButtonProps {
    buttonProps: {
        ref?: (element: HTMLElement | null) => void
        tabIndex: 0 | -1
        onMouseDown: (event: React.MouseEvent) => void
    }
    onRetry: () => void
    dataTest?: string
}

const RetryButton = ({ buttonProps, onRetry, dataTest }: RetryButtonProps) => (
    <Tooltip
        content={i18n.t('Could not load. Click to retry')}
        placement="right"
    >
        {/* The button itself is the tooltip's reference. */}
        {({ ref, ...tooltip }) => (
            <button
                {...tooltip}
                {...buttonProps}
                ref={(element) => {
                    ref.current = element as HTMLElement
                    buttonProps.ref?.(element)
                }}
                type="button"
                aria-label={i18n.t('Retry')}
                data-test={dataTest}
                onClick={onRetry}
            >
                <span className="icon" aria-hidden>
                    <IconSync16 color={theme.error} />
                </span>
                <style jsx>{`
                    button {
                        display: flex;
                        align-items: center;
                        justify-content: flex-end;
                        box-sizing: border-box;
                        width: 120px;
                        height: 20px;
                        margin: 2px 0;
                        padding: 0 4px;
                        border: 1px solid ${colors.red300};
                        border-radius: 3px;
                        background: ${colors.red100};
                        cursor: pointer;
                    }
                    button:hover {
                        background: ${colors.red200};
                        border-color: ${colors.red400};
                    }
                    button:focus-visible {
                        outline: none;
                        background: ${colors.red200};
                        border-color: ${theme.focus};
                        box-shadow: inset 0 0 0 1px ${theme.focus};
                    }
                    .icon {
                        display: flex;
                        visibility: hidden;
                    }
                    .icon > :global(svg) {
                        width: 12px;
                        height: 12px;
                    }
                    button:hover > .icon,
                    button:focus-visible > .icon {
                        visibility: visible;
                    }
                `}</style>
            </button>
        )}
    </Tooltip>
)

/** The retry as one of the row's controls, reached from the row. */
const RowRetryButton = (props: Omit<RetryButtonProps, 'buttonProps'>) => {
    const { controlProps } = useOuTreeRowControl()
    return <RetryButton {...props} buttonProps={controlProps} />
}

const tabbableProps = {
    tabIndex: 0 as const,
    onMouseDown: (event: React.MouseEvent) => event.preventDefault(),
}

export const OuTreeRetrySkeleton = ({
    onRetry,
    tabbable = false,
    dataTest,
}: OuTreeRetrySkeletonProps) =>
    tabbable ? (
        <RetryButton
            buttonProps={tabbableProps}
            onRetry={onRetry}
            dataTest={dataTest}
        />
    ) : (
        <RowRetryButton onRetry={onRetry} dataTest={dataTest} />
    )
