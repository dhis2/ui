import { colors } from '@dhis2/ui-constants'
import cx from 'classnames'
import React from 'react'

export interface OuTreeNodeLabelProps {
    /** Paints the result background. */
    result?: boolean
    dataTest?: string
    children: React.ReactNode
}

export const OuTreeNodeLabel = ({
    result,
    dataTest,
    children,
}: OuTreeNodeLabelProps) => (
    <span className={cx('label', { result })} data-test={dataTest}>
        {children}
        <style jsx>{`
            .label {
                font-size: 14px;
                line-height: 20px;
                margin: 2px 0;
                padding: 0 5px;
                color: ${colors.grey900};
                user-select: none;
                border-radius: 3px;
                min-width: 0;
                overflow-wrap: anywhere;
            }
            .result {
                background: ${colors.yellow100};
            }
        `}</style>
    </span>
)
