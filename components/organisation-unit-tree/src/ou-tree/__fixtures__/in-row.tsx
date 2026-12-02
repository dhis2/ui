import { CustomDataProvider } from '@dhis2/app-runtime'
import React from 'react'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import {
    OuTreeNodeStoreProvider,
    OuTreeProvider,
    OuTreeRowKeyProvider,
} from '../tree'
import { createGistResolver } from './in-memory-gist'
import { createTreeResolver } from './tree-resolver'
import { zambiaOrgUnits } from './zambia-org-units'

const data = {
    [TREE_RESOURCE]: createTreeResolver({ orgUnits: zambiaOrgUnits }),
    [GIST_RESOURCE]: createGistResolver({ orgUnits: zambiaOrgUnits }),
}

export interface InRowProps {
    rowKey?: string
    children: React.ReactNode
}

/** The providers and a row with this key, over the Zambia stand-in, for a control under test. */
export const InRow = ({ rowKey = 'ou-1', children }: InRowProps) => (
    <CustomDataProvider data={data}>
        <OuTreeNodeStoreProvider>
            <OuTreeProvider rootIds={['ou-1']}>
                <OuTreeRowKeyProvider rowKey={rowKey}>
                    {children}
                </OuTreeRowKeyProvider>
            </OuTreeProvider>
        </OuTreeNodeStoreProvider>
    </CustomDataProvider>
)
