import { CustomDataProvider } from '@dhis2/app-runtime'
import '@testing-library/jest-dom'
import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React, { useEffect, useState } from 'react'
import {
    createGistResolver,
    createTreeResolver,
    zambiaOrgUnits,
} from '../__fixtures__'
import * as virtualizerMock from '../__fixtures__/virtualizer-mock'
import { GIST_RESOURCE, TREE_RESOURCE } from '../data'
import {
    OuTreeNodeStoreProvider,
    OuTreeProvider,
    useOuTreeActions,
    useOuTreeRowControl,
} from '../tree'
import { OuTreeList } from './ou-tree-list'
import type { RenderLabel } from './ou-tree-node-row'

jest.mock('@tanstack/react-virtual', () =>
    jest.requireActual('../__fixtures__/virtualizer-mock')
)

const realGist = createGistResolver({ orgUnits: zambiaOrgUnits })
const children = createTreeResolver({ orgUnits: zambiaOrgUnits })

const captured: { actions?: ReturnType<typeof useOuTreeActions> } = {}
const Capture = () => {
    const actions = useOuTreeActions()
    useEffect(() => {
        captured.actions = actions
    }, [actions])
    return null
}

const renderList = ({
    rootIds,
    initiallyOpen,
    gist = realGist,
    childrenPages = children,
    renderLabel,
}: {
    rootIds: string[]
    initiallyOpen?: string[]
    gist?: typeof realGist
    childrenPages?: typeof children
    renderLabel?: RenderLabel
}) =>
    render(
        <CustomDataProvider
            data={{ [TREE_RESOURCE]: childrenPages, [GIST_RESOURCE]: gist }}
        >
            <OuTreeNodeStoreProvider>
                <OuTreeProvider rootIds={rootIds} initiallyOpen={initiallyOpen}>
                    <Capture />
                    <OuTreeList dataTest="t" renderLabel={renderLabel} />
                </OuTreeProvider>
            </OuTreeNodeStoreProvider>
        </CustomDataProvider>
    )

const rowsOfKind = (kind: string) =>
    screen
        .queryAllByTestId('t-row')
        .filter((row) => row.getAttribute('data-row-kind') === kind)
const labels = () =>
    screen.queryAllByTestId('t-label').map((el) => el.firstChild?.textContent)
/** The arrows, the toggles' buttons, in row order. */
const arrows = () =>
    screen
        .queryAllByTestId('t-toggle')
        .map((toggle) => within(toggle).getByRole('button'))

describe('OuTreeList', () => {
    beforeEach(() => virtualizerMock.measureElement.mockClear())

    it('shows one skeleton row per requested root, then one row per tree row', async () => {
        renderList({ rootIds: ['ou-2', 'ou-13'] })

        expect(screen.getByRole('tree')).toBe(screen.getByTestId('t'))
        expect(rowsOfKind('roots')).toHaveLength(2)
        expect(screen.getAllByTestId('t-skeleton')).toHaveLength(2)
        expect(screen.getAllByRole('treeitem', { busy: true })).toHaveLength(2)
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(2))

        expect(rowsOfKind('roots')).toHaveLength(0)
        expect(labels()).toEqual(['Central Province', 'Lusaka Province'])
    })

    it('shows retry skeleton rows when the roots fail', async () => {
        const gist = jest
            .fn()
            .mockRejectedValueOnce(new Error('x'))
            .mockImplementation(realGist) as unknown as typeof realGist
        renderList({ rootIds: ['ou-2', 'ou-13'], gist })

        await waitFor(() =>
            expect(screen.getAllByTestId('t-retry')).toHaveLength(2)
        )
        expect(screen.getAllByRole('button', { name: 'Retry' })).toHaveLength(2)
        await userEvent.click(screen.getAllByTestId('t-retry')[0])

        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(2))
    })

    it('renders an empty container for an empty roots list', async () => {
        renderList({ rootIds: [] })
        await act(() => new Promise((resolve) => setTimeout(resolve, 0)))

        expect(screen.queryAllByTestId('t-row')).toHaveLength(0)
        expect(screen.queryAllByTestId('t-skeleton')).toHaveLength(0)
        expect(screen.getByTestId('t')).toBeInTheDocument()
    })

    it('positions, indexes and measures every row element', async () => {
        renderList({
            rootIds: ['ou-1'],
            initiallyOpen: ['ou-1'],
        })
        await waitFor(() =>
            expect(screen.getAllByTestId('t-row')).toHaveLength(3)
        )
        const rows = screen.getAllByTestId('t-row')

        rows.forEach((row, index) => {
            const positioned = row.parentElement as HTMLElement
            expect(positioned).toHaveAttribute('data-index', String(index))
            expect(positioned.style.transform).toBe(
                `translateY(${index * 24}px)`
            )
            expect(virtualizerMock.measureElement).toHaveBeenCalledWith(
                positioned
            )
        })
        expect(
            (rows[0].parentElement?.parentElement as HTMLElement).style.height
        ).toBe('72px')
    })

    it('passes renderLabel to node rows', async () => {
        const renderLabel: RenderLabel = ({ node }) => (
            <i data-test="custom">{node.displayName}!</i>
        )
        renderList({ rootIds: ['ou-1'], renderLabel })

        expect(await screen.findByText('Zambia!')).toBeInTheDocument()
        expect(screen.queryByTestId('t-label')).toBeNull()
    })

    it('does not re-render a node row when another node opens', async () => {
        const renders = new Map<string, number>()
        const renderLabel: RenderLabel = ({ node }) => {
            renders.set(node.id, (renders.get(node.id) ?? 0) + 1)
            return <span>{node.displayName}</span>
        }
        renderList({ rootIds: ['ou-2', 'ou-13'], renderLabel })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(2))
        const before = renders.get('ou-13')

        act(() => captured.actions?.open('ou-2'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(4))

        expect(renders.get('ou-13')).toBe(before)
    })

    it('keeps the DOM node of a row below a node that opens', async () => {
        renderList({ rootIds: ['ou-2', 'ou-13'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(2))
        const before = rowsOfKind('node')[1]
        expect(before).toHaveAttribute('data-id', 'ou-13')

        act(() => captured.actions?.open('ou-2'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(4))

        expect(rowsOfKind('node')[3]).toBe(before)
    })
})

describe('OuTreeList in search mode', () => {
    // The label's text nodes, skipping its style element.
    const names = () =>
        screen.queryAllByTestId('t-label').map((el) =>
            Array.from(el.childNodes)
                .filter((child) => child.nodeName !== 'STYLE')
                .map((child) => child.textContent)
                .join('')
        )

    it('says no results found for a search without results', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))

        act(() => captured.actions?.search('zzz'))

        expect(await screen.findByTestId('t-no-results')).toHaveTextContent(
            'No results found'
        )
        expect(screen.queryAllByTestId('t-row')).toHaveLength(0)
    })

    it('shows the search rows while the roots are still loading', async () => {
        const gist = (() => new Promise(() => undefined)) as typeof realGist
        renderList({ rootIds: ['ou-1'], gist })
        expect(rowsOfKind('roots')).toHaveLength(1)

        act(() => captured.actions?.search('Clinic'))

        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(11))
        expect(rowsOfKind('roots')).toHaveLength(0)
    })

    it('reveals a node from its eye into all its children, which open', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        act(() => captured.actions?.search('Kabwe'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(4))
        expect(screen.queryAllByTestId('t-toggle')).toHaveLength(3)

        // Central Province's eye: both districts, Kabwe's still as the
        // matching branch.
        await userEvent.click(
            within(screen.getAllByTestId('t-row')[1]).getByTestId('t-reveal')
        )
        await waitFor(() =>
            expect(screen.getAllByTestId('t-toggle')).toHaveLength(4)
        )
        expect(names()).toEqual([
            'Zambia',
            'Central Province',
            'Kabwe District',
            'Kabwe Health Centre',
            'Serenje District',
        ])

        // Kabwe District's eye: both its children.
        const kabwe = screen.getAllByTestId('t-row')[2]
        await userEvent.click(within(kabwe).getByTestId('t-reveal'))
        await waitFor(() => expect(names()).toHaveLength(6))
        expect(names().slice(2, 5)).toEqual([
            'Kabwe District',
            'Chisembe Clinic',
            'Kabwe Health Centre',
        ])
    })

    it('collapses a matching ancestor from its arrow and opens it again', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        act(() => captured.actions?.search('Kabwe'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(4))

        await userEvent.click(arrows()[1])
        expect(names()).toEqual(['Zambia', 'Central Province'])

        await userEvent.click(arrows()[1])
        expect(names()).toHaveLength(4)
    })
})

describe('OuTreeList keyboard', () => {
    const tree = () => screen.getByRole('tree')
    const active = () =>
        document.getElementById(
            tree().getAttribute('aria-activedescendant') ?? ''
        )
    const press = (key: string, options: { shiftKey?: boolean } = {}) =>
        fireEvent.keyDown(document.activeElement ?? tree(), {
            key,
            ...options,
        })
    const focusTree = () => act(() => tree().focus())

    beforeEach(() => virtualizerMock.scrollToIndex.mockClear())

    it('is one tab stop whose focus lands on the first visible row', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))

        expect(tree()).toHaveAttribute('tabindex', '0')
        expect(tree()).not.toHaveAttribute('aria-activedescendant')
        focusTree()

        expect(active()).toBe(rowsOfKind('node')[0])
        expect(active()).toHaveClass('focused')
        act(() => tree().blur())
        expect(rowsOfKind('node')[0]).not.toHaveClass('focused')
    })

    it('scrolls the focused row into view when the tree is focused again', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('ArrowDown')
        act(() => tree().blur())
        virtualizerMock.scrollToIndex.mockClear()

        focusTree()

        expect(active()).toBe(rowsOfKind('node')[1])
        expect(virtualizerMock.scrollToIndex).toHaveBeenCalledWith(1, {
            align: 'auto',
        })
    })

    it('moves the active row with the arrow keys, Home and End, and stays at the ends', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        const rows = rowsOfKind('node')

        expect(press('ArrowDown')).toBe(false)
        expect(active()).toBe(rows[1])
        press('End')
        expect(active()).toBe(rows[2])
        press('ArrowDown')
        expect(active()).toBe(rows[2])
        press('Home')
        expect(active()).toBe(rows[0])
        press('ArrowUp')
        expect(active()).toBe(rows[0])
        expect(virtualizerMock.scrollToIndex).toHaveBeenCalledWith(1, {
            align: 'auto',
        })
    })

    it('Right opens a closed node and then moves into it; Left closes an open node and then moves to the parent', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        focusTree()

        press('ArrowRight')
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        expect(active()).toBe(rowsOfKind('node')[0])
        press('ArrowRight')
        expect(active()).toBe(rowsOfKind('node')[1])
        press('ArrowRight')
        await waitFor(() =>
            expect(rowsOfKind('node').length).toBeGreaterThan(3)
        )
        expect(active()).toBe(rowsOfKind('node')[1])

        press('ArrowLeft')
        expect(rowsOfKind('node')).toHaveLength(3)
        expect(active()).toBe(rowsOfKind('node')[1])
        press('ArrowLeft')
        expect(active()).toBe(rowsOfKind('node')[0])
        press('ArrowLeft')
        expect(rowsOfKind('node')).toHaveLength(1)
        press('ArrowLeft')
        expect(active()).toBe(rowsOfKind('node')[0])
    })

    it('Enter toggles the active node and Space does nothing but stay put', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()

        press('Enter')
        expect(rowsOfKind('node')).toHaveLength(1)
        press('Enter')
        expect(rowsOfKind('node')).toHaveLength(3)
        expect(press(' ')).toBe(false)
        expect(rowsOfKind('node')).toHaveLength(3)
    })

    it("Shift+Enter focuses the row's first control, Tab moves to the next and then out of the tree, Escape returns to the tree", async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        act(() => captured.actions?.search('Clinic'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(11))
        const after = document.createElement('button')
        document.body.append(after)
        focusTree()
        press('ArrowDown')
        expect(active()).toBe(rowsOfKind('node')[1])
        const arrow = arrows()[1]
        const eye = within(rowsOfKind('node')[1]).getByTestId('t-reveal')

        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrow)
        await userEvent.tab()
        expect(document.activeElement).toBe(eye)
        await userEvent.tab({ shift: true })
        expect(document.activeElement).toBe(arrow)
        press('Escape')
        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[1])

        // Past the last control, Tab leaves the tree.
        press('Enter', { shiftKey: true })
        await userEvent.tab()
        expect(document.activeElement).toBe(eye)
        await userEvent.tab()
        expect(document.activeElement).toBe(after)
        expect(rowsOfKind('node')[1]).not.toHaveClass('focused')
        after.remove()
    })

    it('Shift+Tab before the first control leaves the tree backwards, from the container', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[0])

        // The browser then navigates backwards from the container, which
        // user-event cannot show: it navigates from the control.
        expect(press('Tab', { shiftKey: true })).toBe(true)
        expect(document.activeElement).toBe(tree())
    })

    it('Enter on an entered control acts on it and keeps focus on it while it stays', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('Enter', { shiftKey: true })
        const arrow = arrows()[0]
        expect(document.activeElement).toBe(arrow)

        // Collapsing keeps the arrow, so focus stays on it.
        expect(press('Enter')).toBe(false)
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        expect(document.activeElement).toBe(arrow)
        expect(active()).toBe(rowsOfKind('node')[0])
    })

    it('returns focus to the tree when the entered control goes', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('ArrowDown')
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[1])

        // Opening puts the loader where the arrow was.
        expect(press('Enter')).toBe(false)

        await waitFor(() => expect(document.activeElement).toBe(tree()))
        expect(active()).toBe(rowsOfKind('node')[1])
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(5))
    })

    it("reaches a custom label's controls in DOM order, late ones included, disabled ones skipped", async () => {
        const onAct = jest.fn()
        const Control = ({
            name,
            disabled,
            onClick,
        }: {
            name: string
            disabled?: boolean
            onClick?: () => void
        }) => {
            const { controlProps } = useOuTreeRowControl()
            return (
                <button {...controlProps} disabled={disabled} onClick={onClick}>
                    {name}
                </button>
            )
        }
        // Mounts a render later, first in the DOM.
        const Late = () => {
            const [shown, setShown] = useState(false)
            useEffect(() => setShown(true), [])
            return shown ? <Control name="late" /> : null
        }
        const renderLabel: RenderLabel = ({ node }) => (
            <span>
                <Late />
                {node.displayName}
                <Control name="off" disabled />
                <Control name="act" onClick={onAct} />
            </span>
        )
        renderList({ rootIds: ['ou-1'], renderLabel })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        await screen.findByRole('button', { name: 'late' })
        const after = document.createElement('button')
        document.body.append(after)
        focusTree()
        const late = screen.getByRole('button', { name: 'late' })
        const act = screen.getByRole('button', { name: 'act' })

        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[0])
        await userEvent.tab()
        expect(document.activeElement).toBe(late)
        await userEvent.tab()
        expect(document.activeElement).toBe(act)
        expect(press('Enter')).toBe(false)
        expect(onAct).toHaveBeenCalledTimes(1)
        expect(document.activeElement).toBe(act)

        await userEvent.tab()
        expect(document.activeElement).toBe(after)
        after.remove()
    })

    it('a click on another row while a control is entered focuses that row and the tree', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[0])

        await userEvent.click(screen.getAllByTestId('t-label')[1])

        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[1])
    })

    it('a click inside the entered control keeps it entered', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('Enter', { shiftKey: true })
        const arrow = arrows()[0]
        expect(document.activeElement).toBe(arrow)

        await userEvent.click(arrow)

        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        expect(document.activeElement).toBe(arrow)
    })

    it('an arrow pressed inside a row returns to the tree and moves', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        act(() => captured.actions?.search('Clinic'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(11))
        focusTree()
        press('ArrowDown')
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[1])

        press('ArrowDown')

        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[2])
    })

    it('clicking a row makes it the active row and nothing more', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))

        await userEvent.click(screen.getAllByTestId('t-label')[2])

        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[2])
        // The pointer's focus shows no ring.
        expect(rowsOfKind('node')[2]).not.toHaveClass('focused')
        expect(rowsOfKind('node')).toHaveLength(3)
    })

    it("clicking a control while focus is in another row's control returns focus to the tree", async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        focusTree()
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[0])

        await userEvent.click(arrows()[2])

        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[2])
    })

    it('clicking the arrow of a row makes it the active row and toggles it', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))

        await userEvent.click(arrows()[1])

        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[1])
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(5))
    })

    it('Left and Right pressed inside a row return to the tree and act', async () => {
        renderList({ rootIds: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(1))
        act(() => captured.actions?.search('Clinic'))
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(11))
        focusTree()
        press('ArrowDown')
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrows()[1])

        expect(press('ArrowLeft')).toBe(false)

        expect(document.activeElement).toBe(tree())
        expect(active()).toHaveAttribute('aria-expanded', 'false')
    })

    it('shows the focus ring after a key, not after a click, as a button does', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))

        await userEvent.click(screen.getAllByTestId('t-label')[1])
        expect(document.activeElement).toBe(tree())
        expect(active()).toBe(rowsOfKind('node')[1])
        expect(rowsOfKind('node')[1]).not.toHaveClass('focused')

        press('ArrowDown')
        expect(rowsOfKind('node')[2]).toHaveClass('focused')

        await userEvent.click(arrows()[0])
        expect(rowsOfKind('node')[0]).not.toHaveClass('focused')

        // Focus arriving without a pointer, as by Tab, shows the ring.
        act(() => tree().blur())
        focusTree()
        expect(rowsOfKind('node')[0]).toHaveClass('focused')
    })

    it('does not trap Tab on a control that is in the tab order, such as the roots retry', async () => {
        const gist = jest
            .fn()
            .mockRejectedValueOnce(new Error('x'))
            .mockImplementation(realGist) as unknown as typeof realGist
        renderList({ rootIds: ['ou-1'], gist })
        const retry = await screen.findByTestId('t-retry')
        act(() => retry.focus())

        // Focus arrived from outside the tree and stays where it landed.
        expect(document.activeElement).toBe(retry)
        expect(fireEvent.keyDown(retry, { key: 'Tab' })).toBe(true)
        expect(fireEvent.keyDown(retry, { key: 'Tab', shiftKey: true })).toBe(
            true
        )
    })

    it('leaves the row when the tree loses focus, so Shift+Enter enters it again on return', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        const outside = document.createElement('button')
        document.body.append(outside)
        focusTree()
        press('Enter', { shiftKey: true })
        const arrow = arrows()[0]
        expect(document.activeElement).toBe(arrow)

        act(() => outside.focus())
        expect(captured.actions?.getEnteredControl()).toBeUndefined()

        focusTree()
        expect(document.activeElement).toBe(tree())
        press('Enter', { shiftKey: true })
        expect(document.activeElement).toBe(arrow)
        outside.remove()
    })

    it('focus arriving on a control from outside the keys enters it', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))
        const arrow = arrows()[1]

        act(() => arrow.focus())

        expect(document.activeElement).toBe(arrow)
        expect(active()).toBe(rowsOfKind('node')[1])
        expect(captured.actions?.getEnteredControl()?.element).toBe(arrow)
        press('Escape')
        expect(document.activeElement).toBe(tree())
    })

    it('Down with the tree focused but no active row starts at the first visible row', async () => {
        const gist = jest
            .fn()
            .mockImplementation(
                (...args: Parameters<typeof realGist>) =>
                    new Promise((resolve) =>
                        setTimeout(() => resolve(realGist(...args)), 20)
                    )
            ) as unknown as typeof realGist
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1'], gist })
        focusTree()
        expect(tree()).not.toHaveAttribute('aria-activedescendant')
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(3))

        press('ArrowDown')

        expect(active()).toBe(rowsOfKind('node')[0])
    })

    it('Enter on an error row retries its page', async () => {
        // Pages of two (the store takes the page size from the pager), the
        // second page of Serenje failing.
        const failingPageTwo: typeof children = (type, query) => {
            const params: Record<string, unknown> = {
                ...(query.params as Record<string, unknown>),
                pageSize: 2,
            }
            return query.id === 'ou-6/children' && Number(params.page) === 2
                ? Promise.reject(new Error('x'))
                : children(type, { ...query, params })
        }
        renderList({
            rootIds: ['ou-6'],
            initiallyOpen: ['ou-6'],
            childrenPages: failingPageTwo,
        })
        await waitFor(() =>
            expect(rowsOfKind('children-error').length).toBeGreaterThan(0)
        )
        const retry = jest.spyOn(captured.actions!.store, 'retryChildrenPage')
        focusTree()
        const errorRow = rowsOfKind('children-error')[0]
        const index = Number(
            errorRow.closest('[data-index]')?.getAttribute('data-index')
        )
        act(() => captured.actions?.focusRow(index))
        expect(active()).toBe(errorRow)

        press('Enter')

        expect(retry).toHaveBeenCalledWith('ou-6', 2)
    })

    it('a click on a guide segment closes that branch and focuses its ancestor', async () => {
        renderList({ rootIds: ['ou-1'], initiallyOpen: ['ou-1', 'ou-2'] })
        await waitFor(() => expect(rowsOfKind('node')).toHaveLength(5))
        const deepRow = rowsOfKind('node')[2]
        const guide = deepRow.querySelector('.indent[data-level="0"]')!

        await userEvent.hover(guide)
        expect(
            rowsOfKind('node')[4].querySelector('.indent[data-level="0"]')
        ).toHaveClass('lit')
        await userEvent.click(guide)

        expect(rowsOfKind('node')).toHaveLength(1)
        expect(active()).toBe(rowsOfKind('node')[0])
    })
})
