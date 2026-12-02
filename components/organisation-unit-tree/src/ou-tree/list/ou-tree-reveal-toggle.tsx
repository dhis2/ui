import i18n from '@dhis2/d2-i18n'
import { colors, theme } from '@dhis2/ui-constants'
import { IconView16, IconViewOff16 } from '@dhis2/ui-icons'
import { Tooltip } from '@dhis2-ui/tooltip'
import React from 'react'
import { useOuTreeRowControl } from '../tree'

export interface OuTreeRevealToggleProps {
    revealed: boolean
    onToggle: () => void
    dataTest?: string
}

/**
 * The eye after a pruned node's label: shows all the node's children, or
 * hides them again. Out of the tab order: the row's inner focus reaches
 * it. Marked hover-only, so its row shows it while hovered or focused.
 */
export const OuTreeRevealToggle = ({
    revealed,
    onToggle,
    dataTest,
}: OuTreeRevealToggleProps) => {
    const name = revealed
        ? i18n.t('Hide all children')
        : i18n.t('Show all children')
    const { controlProps } = useOuTreeRowControl()
    return (
        <Tooltip content={name} placement="right">
            {/* The button itself is the tooltip's reference. */}
            {({ ref, ...tooltip }) => (
                <button
                    {...tooltip}
                    {...controlProps}
                    ref={(element) => {
                        ref.current = element as HTMLElement
                        controlProps.ref(element)
                    }}
                    type="button"
                    aria-label={name}
                    data-hover-only
                    data-test={dataTest}
                    onClick={onToggle}
                >
                    {revealed ? (
                        <IconViewOff16 color={colors.grey600} />
                    ) : (
                        <IconView16 color={colors.grey600} />
                    )}
                    <style jsx>{`
                        button {
                            width: 24px;
                            height: 24px;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            flex-shrink: 0;
                            margin: 0;
                            padding: 0;
                            border: none;
                            border-radius: 3px;
                            background: none;
                            cursor: pointer;
                        }
                        button:hover {
                            background: ${colors.grey200};
                        }
                        button:focus-visible {
                            outline: none;
                            background: ${colors.blue100};
                            box-shadow: inset 0 0 0 2px ${theme.focus};
                        }
                    `}</style>
                </button>
            )}
        </Tooltip>
    )
}
