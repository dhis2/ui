import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { OuTreeRowShell } from './ou-tree-row-shell'

describe('OuTreeRowShell', () => {
    it('renders one indent element per level', () => {
        render(
            <OuTreeRowShell depth={3} dataTest="t">
                x
            </OuTreeRowShell>
        )
        const shell = screen.getByTestId('t')
        const indents = shell.querySelectorAll('.indent')

        expect(indents).toHaveLength(3)
        expect(
            Array.from(indents).map((el) => el.getAttribute('data-level'))
        ).toEqual(['0', '1', '2'])
        expect(indents[0]).toHaveAttribute('aria-hidden', 'true')
        expect(shell).toHaveAttribute('aria-level', '4')
        expect(shell).toHaveAttribute('role', 'treeitem')
        expect(shell).toHaveAttribute('aria-selected', 'false')
    })

    it('reports hover changes through onHoverChange', async () => {
        const onHoverChange = jest.fn()
        render(
            <OuTreeRowShell
                depth={0}
                dataTest="t"
                onHoverChange={onHoverChange}
            >
                x
            </OuTreeRowShell>
        )

        await userEvent.hover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(true)
        await userEvent.unhover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(false)
        expect(onHoverChange).toHaveBeenCalledTimes(2)
    })

    it('renders no indent at depth 0', () => {
        render(
            <OuTreeRowShell depth={0} dataTest="t">
                x
            </OuTreeRowShell>
        )

        expect(
            screen.getByTestId('t').querySelectorAll('.indent')
        ).toHaveLength(0)
    })

    it('is a treeitem with aria-expanded, kind and id when asked', () => {
        render(
            <OuTreeRowShell
                depth={0}
                ariaExpanded={false}
                rowKind="node"
                id="ou-1"
                dataTest="t"
            >
                x
            </OuTreeRowShell>
        )
        const shell = screen.getByRole('treeitem')

        expect(shell).toHaveAttribute('aria-expanded', 'false')
        expect(shell).toHaveAttribute('data-row-kind', 'node')
        expect(shell).toHaveAttribute('data-id', 'ou-1')
    })

    it('renders the element id, the focus ring, the label, busy and the shortcut', () => {
        const { rerender } = render(
            <OuTreeRowShell
                depth={0}
                elementId="outree-1-ou-1"
                focused
                ariaLabel="Loading"
                ariaLabelledBy="name"
                ariaDescribedBy="status"
                ariaBusy
                keyshortcuts="Shift+Enter"
                dataTest="t"
            >
                x
            </OuTreeRowShell>
        )
        const shell = screen.getByTestId('t')

        expect(shell).toHaveAttribute('id', 'outree-1-ou-1')
        expect(shell).toHaveClass('focused')
        expect(shell).toHaveAttribute('aria-label', 'Loading')
        expect(shell).toHaveAttribute('aria-labelledby', 'name')
        expect(shell).toHaveAttribute('aria-describedby', 'status')
        expect(shell).toHaveAttribute('aria-busy', 'true')
        expect(shell).toHaveAttribute('aria-keyshortcuts', 'Shift+Enter')

        rerender(
            <OuTreeRowShell depth={0} dataTest="t">
                x
            </OuTreeRowShell>
        )
        expect(shell).not.toHaveAttribute('id')
        expect(shell).not.toHaveAttribute('aria-labelledby')
        expect(shell).not.toHaveAttribute('aria-describedby')
        expect(shell).not.toHaveClass('focused')
        expect(shell).not.toHaveAttribute('aria-busy')
        expect(shell).not.toHaveAttribute('aria-keyshortcuts')
    })

    it('lights the segment of the lit level, reports guide hover and keeps the guide click from the container', async () => {
        const onGuideHover = jest.fn()
        const onGuideClick = jest.fn()
        const onClick = jest.fn()
        render(
            <div onClick={onClick}>
                <OuTreeRowShell
                    depth={3}
                    litLevel={1}
                    onGuideHover={onGuideHover}
                    onGuideClick={onGuideClick}
                    dataTest="t"
                >
                    x
                </OuTreeRowShell>
            </div>
        )
        const indents = screen.getByTestId('t').querySelectorAll('.indent')

        expect(indents[0]).not.toHaveClass('lit')
        expect(indents[1]).toHaveClass('lit')
        expect(indents[2]).not.toHaveClass('lit')

        await userEvent.hover(indents[2])
        expect(onGuideHover).toHaveBeenLastCalledWith(2)
        await userEvent.unhover(indents[2])
        expect(onGuideHover).toHaveBeenLastCalledWith(undefined)

        await userEvent.click(indents[0])
        expect(onGuideClick).toHaveBeenCalledWith(0)
        expect(onClick).not.toHaveBeenCalled()
    })

    it("says the row's place among its siblings, when it has one", () => {
        const { rerender } = render(
            <OuTreeRowShell depth={2} posInSet={2} setSize={14} dataTest="t">
                x
            </OuTreeRowShell>
        )
        const shell = screen.getByTestId('t')

        expect(shell).toHaveAttribute('aria-posinset', '2')
        expect(shell).toHaveAttribute('aria-setsize', '14')

        rerender(
            <OuTreeRowShell depth={2} dataTest="t">
                x
            </OuTreeRowShell>
        )
        expect(shell).not.toHaveAttribute('aria-posinset')
        expect(shell).not.toHaveAttribute('aria-setsize')
    })

    it('reports the leaves it owes when it unmounts under the pointer', async () => {
        const onHoverChange = jest.fn()
        const onGuideHover = jest.fn()
        const { unmount } = render(
            <OuTreeRowShell
                depth={2}
                onHoverChange={onHoverChange}
                onGuideHover={onGuideHover}
                dataTest="t"
            >
                x
            </OuTreeRowShell>
        )
        const indents = screen.getByTestId('t').querySelectorAll('.indent')
        await userEvent.hover(indents[1])
        expect(onHoverChange).toHaveBeenLastCalledWith(true)
        expect(onGuideHover).toHaveBeenLastCalledWith(1)

        unmount()

        expect(onHoverChange).toHaveBeenLastCalledWith(false)
        expect(onGuideHover).toHaveBeenLastCalledWith(undefined)
    })

    it('owes no leave once the pointer has left', async () => {
        const onHoverChange = jest.fn()
        const { unmount } = render(
            <OuTreeRowShell
                depth={0}
                onHoverChange={onHoverChange}
                dataTest="t"
            >
                x
            </OuTreeRowShell>
        )
        await userEvent.hover(screen.getByTestId('t'))
        await userEvent.unhover(screen.getByTestId('t'))
        onHoverChange.mockClear()

        unmount()

        expect(onHoverChange).not.toHaveBeenCalled()
    })

    it('omits aria-expanded when undefined', () => {
        render(
            <OuTreeRowShell depth={0} dataTest="t">
                x
            </OuTreeRowShell>
        )

        expect(screen.getByTestId('t')).not.toHaveAttribute('aria-expanded')
    })
})
