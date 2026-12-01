import React, { createContext, useContext } from 'react'

const RowKeyContext = createContext<string | undefined>(undefined)

export interface OuTreeRowKeyProviderProps {
    rowKey: string
    children: React.ReactNode
}

/** Tells the components of a row which row they are in, by its key. */
export const OuTreeRowKeyProvider = ({
    rowKey,
    children,
}: OuTreeRowKeyProviderProps) => (
    <RowKeyContext.Provider value={rowKey}>{children}</RowKeyContext.Provider>
)

/** The key of the row the component sits in; throws outside a row. */
export const useOuTreeRowKey = (): string => {
    const rowKey = useContext(RowKeyContext)
    if (rowKey === undefined) {
        throw new Error(
            'useOuTreeRowControl is for a control inside a tree row'
        )
    }
    return rowKey
}
