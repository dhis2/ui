import { CustomDataProvider } from '@dhis2/app-runtime'
import { act, renderHook, waitFor } from '@testing-library/react'
import React from 'react'
import {
    createGistResolver,
    createTreeResolver,
    zambiaOrgUnits,
} from '../__fixtures__'
import * as virtualizerMock from '../__fixtures__/virtualizer-mock'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import { OuTreeNodeStoreProvider, OuTreeProvider } from '../tree'
import { useTreeState } from '../tree/ou-tree-provider'
import { useOuTreeVirtualRows } from './use-ou-tree-virtual-rows'

jest.mock('@tanstack/react-virtual', () =>
    jest.requireActual('../__fixtures__/virtualizer-mock')
)

const data = {
    [TREE_RESOURCE]: createTreeResolver({ orgUnits: zambiaOrgUnits }),
    [GIST_RESOURCE]: createGistResolver({ orgUnits: zambiaOrgUnits }),
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
    <CustomDataProvider data={data}>
        <OuTreeNodeStoreProvider>
            <OuTreeProvider rootIds={['ou-1']}>{children}</OuTreeProvider>
        </OuTreeNodeStoreProvider>
    </CustomDataProvider>
)

const useProbe = () => {
    const tree = useTreeState()
    const rows = useOuTreeVirtualRows({ scrollRef: { current: null } })
    return { tree, rows }
}

type Range = {
    startIndex: number
    endIndex: number
    overscan: number
    count: number
}
const lastOptions = () =>
    virtualizerMock.useVirtualizer.mock.calls.at(-1)?.[0] as unknown as {
        rangeExtractor: (range: Range) => number[]
    }

describe('useOuTreeVirtualRows', () => {
    beforeEach(() => {
        virtualizerMock.useVirtualizer.mockClear()
        virtualizerMock.visibleRange.current = undefined
    })

    it('keeps the focused row in the rendered range, wherever it is', async () => {
        const { result } = renderHook(useProbe, { wrapper })
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )
        act(() => result.current.tree.open('ou-1'))
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(3)
        )
        const viewport = { startIndex: 0, endIndex: 0, overscan: 0, count: 3 }
        expect(lastOptions().rangeExtractor(viewport)).toEqual([0])

        act(() => result.current.tree.focusRow(2))

        expect(lastOptions().rangeExtractor(viewport)).toEqual([0, 2])
        expect(
            lastOptions().rangeExtractor({ ...viewport, endIndex: 2 })
        ).toEqual([0, 1, 2])
    })

    it('asks for the pages of the viewport and its overscan, not of the pinned focused row', async () => {
        virtualizerMock.visibleRange.current = { startIndex: 0, endIndex: 0 }
        const { result } = renderHook(
            () => {
                const tree = useTreeState()
                const rows = useOuTreeVirtualRows({
                    scrollRef: { current: null },
                    overscan: 1,
                })
                return { tree, rows }
            },
            { wrapper }
        )
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )
        const spy = jest.spyOn(result.current.tree, 'ensureChildrenLoaded')
        act(() => result.current.tree.open('ou-1'))
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(3)
        )
        spy.mockClear()

        act(() => result.current.tree.focusRow(2))

        expect(spy).not.toHaveBeenCalledWith(0, 2)
        expect(spy.mock.calls.every(([, last]) => last === 1)).toBe(true)
    })

    it('returns one item per row, keyed by row identity, and the measure callback', async () => {
        const { result } = renderHook(useProbe, { wrapper })
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )

        expect(result.current.rows.virtualItems[0]).toEqual({
            index: 0,
            start: 0,
            key: 'ou-1',
        })
        expect(result.current.rows.totalSize).toBe(24)
        expect(result.current.rows.measureElement).toBe(
            virtualizerMock.measureElement
        )
    })

    it('gives the virtualiser the same getItemKey across renders that do not change the tree', async () => {
        const { result, rerender } = renderHook(useProbe, { wrapper })
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )
        const calls = virtualizerMock.useVirtualizer.mock.calls
        const before = calls[calls.length - 1][0].getItemKey

        rerender()

        expect(calls[calls.length - 1][0].getItemKey).toBe(before)
        act(() => result.current.tree.open('ou-1'))
        expect(calls[calls.length - 1][0].getItemKey).not.toBe(before)
    })

    it('asks for the children pages of the virtual range whenever the tree changes', async () => {
        const { result } = renderHook(useProbe, { wrapper })
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )
        const spy = jest.spyOn(result.current.tree, 'ensureChildrenLoaded')

        act(() => result.current.tree.open('ou-1'))
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(3)
        )

        expect(spy).toHaveBeenLastCalledWith(0, 2)
    })

    it('does not ask for pages while there are no rows', async () => {
        const { result } = renderHook(useProbe, { wrapper })
        const spy = jest.spyOn(result.current.tree, 'ensureChildrenLoaded')

        expect(result.current.rows.virtualItems).toHaveLength(0)
        expect(spy).not.toHaveBeenCalled()
        await waitFor(() =>
            expect(result.current.rows.virtualItems).toHaveLength(1)
        )
    })

    it('passes overscan, the scroll element and the 24px estimate to the virtualiser', async () => {
        const scrollRef = { current: document.createElement('div') }
        const { result } = renderHook(
            () => useOuTreeVirtualRows({ scrollRef, overscan: 3 }),
            {
                wrapper,
            }
        )

        const options = virtualizerMock.useVirtualizer.mock
            .calls[0][0] as unknown as {
            overscan: number
            getScrollElement: () => HTMLElement | null
            estimateSize: (index: number) => number
        }
        expect(options.overscan).toBe(3)
        expect(options.getScrollElement()).toBe(scrollRef.current)
        expect(options.estimateSize(0)).toBe(24)
        await waitFor(() => expect(result.current.virtualItems).toHaveLength(1))
    })
})
