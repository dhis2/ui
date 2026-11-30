import { CustomDataProvider } from '@dhis2/app-runtime'
import '@testing-library/jest-dom'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import {
    createGistResolver,
    createTreeResolver,
    zambiaOrgUnits,
} from '../__fixtures__'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import {
    OuTreeNodeStoreProvider,
    OuTreeProvider,
    useOuTree,
    useOuTreeNode,
} from '../tree'
import { useTreeState } from '../tree/ou-tree-provider'
import type { TreeState } from '../tree/tree-state'
import { OuTreeNodeRow, type RenderLabel } from './ou-tree-node-row'

const realChildren = createTreeResolver({ orgUnits: zambiaOrgUnits })
const gist = createGistResolver({ orgUnits: zambiaOrgUnits })

type ChildrenResolver = typeof realChildren

const never: ChildrenResolver = (type, query) =>
    query.id === 'ou-1/children'
        ? new Promise(() => undefined)
        : realChildren(type, query)
const failing: ChildrenResolver = (type, query) =>
    query.id === 'ou-1/children'
        ? Promise.reject(new Error('Simulated failure'))
        : realChildren(type, query)

const setup = ({
    id = 'ou-1',
    children = realChildren as ChildrenResolver,
    renderLabel,
}: {
    id?: string
    children?: ChildrenResolver
    renderLabel?: RenderLabel
} = {}) => {
    const ref: { tree?: TreeState } = {}
    const Probe = () => {
        const tree = useTreeState()
        if (!ref.tree) {
            ref.tree = tree
            jest.spyOn(tree, 'toggle')
            jest.spyOn(tree, 'open')
            jest.spyOn(tree, 'setFocused')
            jest.spyOn(tree, 'setHoveredGuide')
            jest.spyOn(tree.store, 'retryChildrenPage')
        }
        // A row exists only once its node is stored, as in the list.
        const { node } = useOuTreeNode(id)
        if (!node) {
            return null
        }
        return (
            <OuTreeNodeRow
                row={{
                    kind: 'node',
                    id,
                    depth: 0,
                    view: 'full',
                    posInSet: 2,
                    setSize: 14,
                }}
                renderLabel={renderLabel}
                dataTest="t"
            />
        )
    }
    render(
        <CustomDataProvider
            data={{
                [TREE_RESOURCE]: children,
                [GIST_RESOURCE]: gist,
            }}
        >
            <OuTreeNodeStoreProvider>
                <OuTreeProvider rootIds={[id]}>
                    <Probe />
                </OuTreeProvider>
            </OuTreeNodeStoreProvider>
        </CustomDataProvider>
    )
    return ref as { tree: TreeState }
}

const ready = () => screen.findByTestId('t-row')

/** Renders the node's row as the tree builds it, after a search. */
const setupSearch = ({
    id,
    term,
    children = realChildren as ChildrenResolver,
}: {
    id: string
    term: string
    children?: ChildrenResolver
}) => {
    const ref: { tree?: TreeState } = {}
    const Probe = () => {
        const tree = useTreeState()
        if (!ref.tree) {
            ref.tree = tree
            jest.spyOn(tree, 'toggle')
            jest.spyOn(tree, 'open')
            jest.spyOn(tree, 'setFocused')
            jest.spyOn(tree.store, 'retryChildrenPage')
        }
        const { getRow, getRowIndex } = useOuTree()
        const index = getRowIndex(id)
        const row = index === undefined ? undefined : getRow(index)
        if (row?.kind !== 'node') {
            return null
        }
        return <OuTreeNodeRow row={row} dataTest="t" />
    }
    render(
        <CustomDataProvider
            data={{
                [TREE_RESOURCE]: children,
                [GIST_RESOURCE]: gist,
            }}
        >
            <OuTreeNodeStoreProvider>
                <OuTreeProvider rootIds={['ou-1']}>
                    <Probe />
                </OuTreeProvider>
            </OuTreeNodeStoreProvider>
        </CustomDataProvider>
    )
    act(() => ref.tree?.search(term))
    return ref as { tree: TreeState }
}

/** The arrow, the toggle's button. */
const arrow = () => within(screen.getByTestId('t-toggle')).getByRole('button')

describe('OuTreeNodeRow', () => {
    it('renders the name, a toggle for a parent and aria-expanded', async () => {
        setup()
        const row = await ready()

        expect(row).toHaveAttribute('data-row-kind', 'node')
        expect(row).toHaveAttribute('data-id', 'ou-1')
        expect(row).toHaveAttribute('role', 'treeitem')
        expect(row).toHaveAttribute('aria-expanded', 'false')
        expect(screen.getByTestId('t-label')).toHaveTextContent('Zambia')
        expect(screen.getByTestId('t-toggle')).toBeInTheDocument()
    })

    it('says its place among its siblings', async () => {
        setup()
        const row = await ready()

        expect(row).toHaveAttribute('aria-posinset', '2')
        expect(row).toHaveAttribute('aria-setsize', '14')
    })

    it('is named by its label slot alone, which holds no control', async () => {
        setup()
        const row = await ready()
        const slot = document.getElementById(
            row.getAttribute('aria-labelledby') ?? ''
        )

        expect(slot).toHaveTextContent('Zambia')
        expect(slot).toContainElement(screen.getByTestId('t-label'))
        expect(slot).not.toContainElement(arrow())
        expect(row).not.toHaveAttribute('aria-describedby')
    })

    it('has only the toggle space and no aria-expanded for a leaf', async () => {
        setup({ id: 'ou-4' })
        const row = await ready()

        expect(row).not.toHaveAttribute('aria-expanded')
        expect(screen.queryByTestId('t-toggle')).toBeNull()
        expect(screen.getByTestId('t-toggle-space')).toHaveAttribute(
            'aria-hidden',
            'true'
        )
        expect(screen.getByTestId('t-label')).toHaveTextContent(
            'Kabwe Health Centre'
        )
    })

    it('toggles from a click on the arrow, and from nowhere else on the row', async () => {
        const ref = setup()
        const row = await ready()

        await userEvent.click(screen.getByTestId('t-label'))
        await userEvent.click(row)
        expect(ref.tree.toggle).not.toHaveBeenCalled()

        await userEvent.click(arrow())

        expect(ref.tree.toggle).toHaveBeenCalledTimes(1)
        expect(ref.tree.toggle).toHaveBeenCalledWith('ou-1')
        expect(row).toHaveAttribute('aria-expanded', 'true')
    })

    it('says how to reach its arrow, a control, while it has one', async () => {
        setup()
        const row = await ready()

        expect(row).toHaveAttribute('aria-keyshortcuts', 'Shift+Enter')
    })

    it("hovering the toggle names the node's own guide", async () => {
        const ref = setup()
        await ready()

        await userEvent.hover(screen.getByTestId('t-toggle'))
        expect(ref.tree.setHoveredGuide).toHaveBeenLastCalledWith({
            key: 'ou-1',
            level: 0,
        })
        await userEvent.unhover(screen.getByTestId('t-toggle'))
        expect(ref.tree.setHoveredGuide).toHaveBeenLastCalledWith(undefined)
    })

    it("clears the node's guide when its hovered arrow goes behind the loader", async () => {
        const ref = setup({ children: never })
        await ready()
        await userEvent.hover(screen.getByTestId('t-toggle'))
        expect(ref.tree.setHoveredGuide).toHaveBeenLastCalledWith({
            key: 'ou-1',
            level: 0,
        })

        await userEvent.click(arrow())

        expect(screen.getByTestId('t-loader')).toBeInTheDocument()
        expect(ref.tree.setHoveredGuide).toHaveBeenLastCalledWith(undefined)
    })

    it('has its element id, and no shortcut while it has no control, as a leaf', async () => {
        setup({ id: 'ou-4' })
        const row = await ready()

        expect(row).toHaveAttribute(
            'id',
            expect.stringMatching(/^outree-\d+-ou-4$/)
        )
        expect(row).not.toHaveAttribute('aria-keyshortcuts')
    })

    it('shows the loader instead of the toggle while page one loads', async () => {
        const ref = setup({ children: never })
        await ready()

        act(() => ref.tree.open('ou-1'))

        expect(await screen.findByTestId('t-loader')).toBeInTheDocument()
        expect(screen.queryByTestId('t-toggle')).toBeNull()
    })

    it('is a retry button around the label, not open, when page one failed', async () => {
        const ref = setup({ children: failing })
        await ready()

        act(() => ref.tree.open('ou-1'))
        const retry = await screen.findByTestId('t-retry')
        const row = screen.getByTestId('t-row')

        expect(retry).toBe(
            screen.getByRole('button', {
                name: 'Could not load children. Retry',
            })
        )
        expect(retry).toContainElement(screen.getByTestId('t-label'))
        expect(screen.queryByTestId('t-toggle')).toBeNull()
        expect(row).toHaveAttribute('aria-expanded', 'false')
        // Named by its label still, and described by the failure.
        expect(
            document.getElementById(row.getAttribute('aria-labelledby') ?? '')
        ).toHaveTextContent('Zambia')
        expect(row).toHaveAttribute('aria-describedby', retry.id)
        expect(retry.id).not.toBe('')
    })

    it('does not toggle from the retry button, and announces the shortcut to reach it', async () => {
        const ref = setup({ children: failing })
        const row = await ready()
        act(() => ref.tree.open('ou-1'))
        await screen.findByTestId('t-retry')
        ;(ref.tree.open as jest.Mock).mockClear()

        expect(row).toHaveAttribute('aria-keyshortcuts', 'Shift+Enter')
        await userEvent.click(screen.getByTestId('t-retry'))

        expect(ref.tree.toggle).not.toHaveBeenCalled()
        expect(ref.tree.open).toHaveBeenCalledWith('ou-1')
    })

    it('opens the node again, requesting page one again, when the retry button is clicked', async () => {
        const ref = setup({ children: failing })
        await ready()
        act(() => ref.tree.open('ou-1'))
        await screen.findByTestId('t-retry')

        await userEvent.click(screen.getByTestId('t-retry'))

        expect(ref.tree.open).toHaveBeenCalledTimes(2)
        expect(ref.tree.store.retryChildrenPage).toHaveBeenCalledWith('ou-1', 1)
    })

    it('renders renderLabel in the label slot with the toggle still present', async () => {
        const renderLabel: RenderLabel = ({ node, depth, toggle }) => (
            <button onClick={toggle}>
                {node.displayName}/{depth}
            </button>
        )
        const ref = setup({ renderLabel })
        await ready()

        await userEvent.click(screen.getByText('Zambia/0'))

        expect(ref.tree.toggle).toHaveBeenCalledWith('ou-1')
        expect(screen.getByTestId('t-toggle')).toBeInTheDocument()
        expect(screen.queryByTestId('t-label')).toBeNull()
        expect(
            document.getElementById(
                screen.getByTestId('t-row').getAttribute('aria-labelledby') ??
                    ''
            )
        ).toHaveTextContent('Zambia/0')
        await waitFor(() =>
            expect(screen.getByTestId('t-row')).toHaveAttribute(
                'aria-expanded',
                'true'
            )
        )
    })
})

describe('OuTreeNodeRow in search mode', () => {
    it('shows an open pruned result with its arrow, the match, the result background and, hovered, the eye', async () => {
        // Kabwe District: a result with a matching child, the health centre.
        setupSearch({ id: 'ou-3', term: 'Kabwe' })
        const row = await ready()
        expect(screen.queryByTestId('t-reveal')).toBeNull()
        await userEvent.hover(row)

        expect(row).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getByTestId('t-toggle')).toBeInTheDocument()
        expect(screen.queryByTestId('t-toggle-space')).toBeNull()
        expect(screen.getByTestId('t-label')).toHaveClass('result')
        expect(screen.getByTestId('t-label')).toHaveTextContent(
            'Kabwe District'
        )
        expect(screen.getByTestId('t-match')).toHaveTextContent(/^Kabwe$/)
        expect(screen.getByTestId('t-reveal')).toBe(
            screen.getByRole('button', { name: 'Show all children' })
        )
        await userEvent.unhover(row)
        expect(screen.queryByTestId('t-reveal')).toBeNull()
    })

    it('shows a pruned ancestor plain and open, with the eye when hovered', async () => {
        setupSearch({ id: 'ou-2', term: 'Kabwe' })
        const row = await ready()
        await userEvent.hover(row)

        expect(row).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getByTestId('t-label')).not.toHaveClass('result')
        expect(screen.queryByTestId('t-match')).toBeNull()
        expect(screen.getByTestId('t-reveal')).toBeInTheDocument()
    })

    it('does not toggle from the eye', async () => {
        const ref = setupSearch({ id: 'ou-2', term: 'Kabwe' })
        const row = await ready()
        await userEvent.hover(row)

        await userEvent.click(screen.getByTestId('t-reveal'))

        expect(ref.tree.toggle).not.toHaveBeenCalled()
        expect(ref.tree.isRevealed('ou-2')).toBe(true)
    })

    it('shows the eye while the row is focused, without hover', async () => {
        const ref = setupSearch({ id: 'ou-2', term: 'Kabwe' })
        const row = await ready()
        expect(screen.queryByTestId('t-reveal')).toBeNull()

        act(() => {
            ref.tree.setFocused('ou-2')
            ref.tree.setHasFocus(true)
        })
        expect(screen.getByTestId('t-reveal')).toBeInTheDocument()

        act(() => ref.tree.setHasFocus(false))
        expect(screen.queryByTestId('t-reveal')).toBeNull()
        expect(row).toHaveAttribute('aria-expanded', 'true')
    })

    it('hides the eye while the node is closed', async () => {
        setupSearch({ id: 'ou-2', term: 'Kabwe' })
        const row = await ready()
        await userEvent.hover(row)

        await userEvent.click(arrow())
        expect(row).toHaveAttribute('aria-expanded', 'false')
        expect(screen.queryByTestId('t-reveal')).toBeNull()

        await userEvent.click(arrow())
        expect(row).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getByTestId('t-reveal')).toBeInTheDocument()
    })

    it('shows a result without matching children closed, with no eye, and opens it as a reveal', async () => {
        // Kabwe District is a bottom result for "District".
        const ref = setupSearch({ id: 'ou-3', term: 'District' })
        const row = await ready()
        await userEvent.hover(row)
        expect(row).toHaveAttribute('aria-expanded', 'false')
        expect(screen.getByTestId('t-toggle')).toBeInTheDocument()
        expect(screen.queryByTestId('t-reveal')).toBeNull()

        await userEvent.click(arrow())

        expect(ref.tree.isRevealed('ou-3')).toBe(true)
        await waitFor(() =>
            expect(row).toHaveAttribute('aria-expanded', 'true')
        )
        expect(screen.queryByTestId('t-reveal')).toBeNull()
    })

    it('shows the toggle space and no eye on a leaf result', async () => {
        setupSearch({ id: 'ou-4', term: 'Kabwe' })
        await userEvent.hover(await ready())

        expect(screen.getByTestId('t-match')).toBeInTheDocument()
        expect(screen.getByTestId('t-toggle-space')).toBeInTheDocument()
        expect(screen.queryByTestId('t-reveal')).toBeNull()
    })

    it('reveals from the eye: the loader while page one loads, then the crossed eye', async () => {
        const ref = setupSearch({
            id: 'ou-1',
            term: 'Kabwe',
            children: never,
        })
        await userEvent.hover(await ready())

        await userEvent.click(screen.getByTestId('t-reveal'))

        expect(ref.tree.isRevealed('ou-1')).toBe(true)
        expect(await screen.findByTestId('t-loader')).toBeInTheDocument()
        expect(screen.queryByTestId('t-toggle')).toBeNull()
        expect(
            screen.getByRole('button', { name: 'Hide all children' })
        ).toBeInTheDocument()
    })

    it('is a retry button around the label, still open with the crossed eye, when a reveal failed', async () => {
        const ref = setupSearch({
            id: 'ou-1',
            term: 'Kabwe',
            children: failing,
        })
        const row = await ready()
        await userEvent.hover(row)

        await userEvent.click(screen.getByTestId('t-reveal'))
        const retry = await screen.findByTestId('t-retry')

        expect(retry).toContainElement(screen.getByTestId('t-label'))
        expect(row).toHaveAttribute('aria-expanded', 'true')
        expect(
            screen.getByRole('button', { name: 'Hide all children' })
        ).toBeInTheDocument()
        await userEvent.click(retry)
        expect(ref.tree.open).toHaveBeenCalledWith('ou-1')
        expect(ref.tree.store.retryChildrenPage).toHaveBeenCalledWith('ou-1', 1)
    })

    it('keeps a result as it was under a revealed ancestor', async () => {
        const ref = setupSearch({ id: 'ou-3', term: 'Kabwe' })
        const row = await ready()
        await userEvent.hover(row)
        act(() => ref.tree.toggleRevealed('ou-2'))

        await waitFor(() =>
            expect(ref.tree.store.getChildren('ou-2').status).toBe('loaded')
        )
        expect(row).toHaveAttribute('aria-expanded', 'true')
        expect(screen.getByTestId('t-label')).toHaveClass('result')
        expect(screen.getByTestId('t-match')).toHaveTextContent(/^Kabwe$/)
        expect(screen.getByTestId('t-reveal')).toBeInTheDocument()
    })

    it('gives renderLabel the result, the term and the match splitter', async () => {
        const renderLabel = jest.fn<React.ReactNode, Parameters<RenderLabel>>(
            ({ node }) => <i>{node.displayName}</i>
        )
        const Probe = () => {
            const { getRow, getRowIndex } = useOuTree()
            const index = getRowIndex('ou-3')
            const row = index === undefined ? undefined : getRow(index)
            return row?.kind === 'node' ? (
                <OuTreeNodeRow
                    row={row}
                    renderLabel={renderLabel}
                    dataTest="t"
                />
            ) : null
        }
        const ref: { tree?: TreeState } = {}
        const Grab = () => {
            ref.tree = useTreeState()
            return null
        }
        render(
            <CustomDataProvider
                data={{ [TREE_RESOURCE]: realChildren, [GIST_RESOURCE]: gist }}
            >
                <OuTreeNodeStoreProvider>
                    <OuTreeProvider rootIds={['ou-1']}>
                        <Grab />
                        <Probe />
                    </OuTreeProvider>
                </OuTreeNodeStoreProvider>
            </CustomDataProvider>
        )
        act(() => ref.tree?.search('Kabwe'))
        await ready()

        expect(renderLabel).toHaveBeenLastCalledWith(
            expect.objectContaining({
                isResult: true,
                searchTerm: 'Kabwe',
                splitMatches: expect.any(Function),
            })
        )
        const { splitMatches } = renderLabel.mock.lastCall?.[0] ?? {}
        expect(splitMatches?.('Kabwe District')).toEqual([
            { text: 'Kabwe', matched: true },
            { text: ' District', matched: false },
        ])
    })
})
