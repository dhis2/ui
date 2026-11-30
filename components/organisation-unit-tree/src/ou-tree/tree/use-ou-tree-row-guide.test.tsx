import { CustomDataProvider } from '@dhis2/app-runtime'
import { act, renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import {
    createGistResolver,
    createTreeResolver,
    zambiaOrgUnits,
} from '../__fixtures__'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import { OuTreeNodeStoreProvider } from './ou-tree-node-store-provider'
import { OuTreeProvider, useTreeState } from './ou-tree-provider'
import { useOuTreeRowGuide } from './use-ou-tree-row-guide'

const data = {
    [TREE_RESOURCE]: createTreeResolver({ orgUnits: zambiaOrgUnits }),
    [GIST_RESOURCE]: createGistResolver({ orgUnits: zambiaOrgUnits }),
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
    <CustomDataProvider data={data}>
        <OuTreeNodeStoreProvider>
            <OuTreeProvider rootIds={['ou-1']} initiallyOpen={['ou-1', 'ou-2']}>
                {children}
            </OuTreeProvider>
        </OuTreeNodeStoreProvider>
    </CustomDataProvider>
)

describe('useOuTreeRowGuide', () => {
    it("lights the row's segment from its own hover and closes the branch from its click", async () => {
        const { result } = renderHook(
            () => ({ tree: useTreeState(), guide: useOuTreeRowGuide('ou-3') }),
            { wrapper }
        )
        await waitFor(() =>
            expect(result.current.tree.getRow(2)?.kind).toBe('node')
        )
        const { onGuideHover, onGuideClick } = result.current.guide

        act(() => onGuideHover(1))
        expect(result.current.guide.litLevel).toBe(1)
        act(() => onGuideHover(undefined))
        expect(result.current.guide.litLevel).toBeUndefined()

        // Level 0 on Kabwe District's row is Zambia's branch.
        act(() => onGuideClick(0))
        expect(result.current.tree.isOpen('ou-1')).toBe(false)
        expect(result.current.tree.getFocusedKey()).toBe('ou-1')
        expect(result.current.guide.onGuideHover).toBe(onGuideHover)
    })
})
