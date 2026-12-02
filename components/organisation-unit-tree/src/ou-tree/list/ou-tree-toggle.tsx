import i18n from '@dhis2/d2-i18n'
import { colors, theme } from '@dhis2/ui-constants'
import cx from 'classnames'
import React from 'react'
import { useOuTreeRowControl } from '../tree'
import { useHoverReport } from './use-hover-report'

interface ToggleOptions {
    /** The toggle's line, the node's own guide, is lit. */
    lit?: boolean
    /** The pointer entered or left the toggle. */
    onHoverChange?: (hovered: boolean) => void
    dataTest?: string
}

export type OuTreeToggleProps =
    | ({ leaf: true; open?: never; onToggle?: never } & ToggleOptions)
    | ({ leaf?: false; open: boolean; onToggle: () => void } & ToggleOptions)

interface ToggleButtonProps {
    open: boolean
    onToggle?: () => void
}

/** The arrow, one of the row's controls. */
const ToggleButton = ({ open, onToggle }: ToggleButtonProps) => {
    const { controlProps } = useOuTreeRowControl()
    return (
        <button
            type="button"
            {...controlProps}
            className={cx({ open })}
            aria-label={open ? i18n.t('Collapse') : i18n.t('Expand')}
            onClick={onToggle}
        >
            <svg
                className="arrow"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
            >
                <path d="M15.7041 10.3329L12.1495 14.3318C12.0699 14.4213 11.9301 14.4213 11.8505 14.3318L8.29589 10.3329C8.18124 10.2039 8.2728 10 8.44537 10H15.5546C15.7272 10 15.8188 10.2039 15.7041 10.3329Z" />
            </svg>
            <style jsx>{`
                button {
                    display: block;
                    position: relative;
                    z-index: 2;
                    width: 24px;
                    height: 24px;
                    margin: 0;
                    padding: 0;
                    border: none;
                    border-radius: 3px;
                    background: none;
                    fill: ${colors.grey900};
                    cursor: pointer;
                }
                button:hover {
                    background: ${colors.grey100};
                }
                /* An entered control: a ring of its own inside the row's. */
                button:focus-visible {
                    outline: none;
                    background: ${colors.blue100};
                    box-shadow: inset 0 0 0 2px ${theme.focus};
                }
                .arrow {
                    display: block;
                    fill: inherit;
                    height: 24px;
                    width: 24px;
                    pointer-events: none;
                    transform: rotate(-90deg);
                    transition: transform 0.1s ease-out;
                }
                .arrow:dir(rtl) {
                    transform: rotate(90deg);
                }
                .open .arrow,
                .open .arrow:dir(rtl) {
                    transform: rotate(0);
                }
            `}</style>
        </button>
    )
}

// Ported from components/node/src/toggle.js for the flat list. A leaf has
// no toggle and gets the toggle's space, so labels line up. The arrow is a
// button out of the tab order, one of the row's controls. The hover is
// reported left when the toggle unmounts under the pointer, as it does
// behind the loader.
export const OuTreeToggle = ({
    leaf = false,
    open = false,
    onToggle,
    lit = false,
    onHoverChange,
    dataTest,
}: OuTreeToggleProps) => {
    const hover = useHoverReport<true>(
        onHoverChange && ((over) => onHoverChange(over ?? false))
    )
    return (
        <div
            className={cx('toggle', { open, lit })}
            data-test={dataTest}
            aria-hidden={leaf || undefined}
            onPointerEnter={() => hover.enter(true)}
            onPointerLeave={hover.leave}
        >
            {leaf ? null : <ToggleButton open={open} onToggle={onToggle} />}
            <style jsx>{`
                .toggle {
                    width: 24px;
                    position: relative;
                    flex-shrink: 0;
                    align-self: stretch;
                }
                .toggle::after {
                    background: ${colors.grey400};
                    bottom: 0;
                    inset-inline-start: 11px;
                    position: absolute;
                    top: 15px;
                    width: 1px;
                    z-index: 1;
                }
                .open::after {
                    content: '';
                }
                .lit::after {
                    background: ${colors.grey500};
                }
            `}</style>
        </div>
    )
}
