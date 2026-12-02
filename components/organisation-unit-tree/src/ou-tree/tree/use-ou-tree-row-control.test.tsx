import { CustomDataProvider } from '@dhis2/app-runtime'
import '@testing-library/jest-dom'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import {
    createGistResolver,
    createTreeResolver,
    InRow,
    zambiaOrgUnits,
} from '../__fixtures__'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import { OuTreeNodeStoreProvider } from './ou-tree-node-store-provider'
import { OuTreeProvider, useTreeState } from './ou-tree-provider'
import type { TreeState } from './tree-state'
import { useOuTreeRowControl } from './use-ou-tree-row-control'

const Control = ({ onTree }: { onTree?: (tree: TreeState) => void }) => {
    const tree = useTreeState()
    onTree?.(tree)
    const { controlProps, isFocused } = useOuTreeRowControl()
    return (
        <button {...controlProps} data-focused={isFocused}>
            act
        </button>
    )
}

const setup = async () => {
    const ref: { tree?: TreeState } = {}
    const view = render(
        <InRow>
            <Control
                onTree={(tree) => {
                    ref.tree = tree
                }}
            />
        </InRow>
    )
    await act(() => new Promise((resolve) => setTimeout(resolve, 0)))
    return { ...view, tree: ref.tree as TreeState }
}
const button = () => screen.getByRole('button', { name: 'act' })

describe('useOuTreeRowControl', () => {
    it('registers its element with its row and unregisters on unmount', async () => {
        const { tree, unmount } = await setup()
        act(() => {
            tree.focusRow(0)
        })

        expect(tree.getFirstControl()?.element).toBe(button())
        expect(button()).toHaveAttribute('tabindex', '-1')

        unmount()
        expect(tree.getFirstControl()).toBeUndefined()
    })

    it('focuses its element and reports isFocused when the tree enters it', async () => {
        const { tree } = await setup()
        expect(button()).toHaveAttribute('data-focused', 'false')

        act(() => {
            tree.focusRow(0)
            tree.enterRow()
        })
        expect(document.activeElement).toBe(button())
        expect(button()).toHaveAttribute('data-focused', 'true')

        act(() => {
            tree.leaveRow()
        })
        expect(button()).toHaveAttribute('data-focused', 'false')
    })

    it('keeps the mouse from focusing it', async () => {
        await setup()

        await userEvent.click(button())
        expect(document.activeElement).not.toBe(button())
    })

    it('throws outside a row', () => {
        const error = jest.spyOn(console, 'error').mockImplementation(() => {})
        const data = {
            [TREE_RESOURCE]: createTreeResolver({ orgUnits: zambiaOrgUnits }),
            [GIST_RESOURCE]: createGistResolver({ orgUnits: zambiaOrgUnits }),
        }

        expect(() =>
            render(
                <CustomDataProvider data={data}>
                    <OuTreeNodeStoreProvider>
                        <OuTreeProvider rootIds={['ou-1']}>
                            <Control />
                        </OuTreeProvider>
                    </OuTreeNodeStoreProvider>
                </CustomDataProvider>
            )
        ).toThrow('inside a tree row')
        error.mockRestore()
    })
})
