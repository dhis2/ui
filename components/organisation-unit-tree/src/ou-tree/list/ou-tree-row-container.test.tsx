import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { OuTreeRowContainer } from './ou-tree-row-container'

describe('OuTreeRowContainer', () => {
    it('renders one indent element per level', () => {
        render(
            <OuTreeRowContainer depth={3} dataTest="t">
                x
            </OuTreeRowContainer>
        )
        const row = screen.getByTestId('t')
        const indents = row.querySelectorAll('.indent')

        expect(indents).toHaveLength(3)
        expect(
            Array.from(indents).map((el) => el.getAttribute('data-level'))
        ).toEqual(['0', '1', '2'])
        expect(indents[0]).toHaveAttribute('aria-hidden', 'true')
        expect(row).toHaveAttribute('aria-level', '4')
        expect(row).toHaveAttribute('role', 'treeitem')
        expect(row).toHaveAttribute('aria-selected', 'false')
    })

    it('reports hover changes through onHoverChange', async () => {
        const onHoverChange = jest.fn()
        render(
            <OuTreeRowContainer
                depth={0}
                dataTest="t"
                onHoverChange={onHoverChange}
            >
                x
            </OuTreeRowContainer>
        )

        await userEvent.hover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(true)
        await userEvent.unhover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(false)
        expect(onHoverChange).toHaveBeenCalledTimes(2)
    })

    it('renders no indent at depth 0', () => {
        render(
            <OuTreeRowContainer depth={0} dataTest="t">
                x
            </OuTreeRowContainer>
        )

        expect(
            screen.getByTestId('t').querySelectorAll('.indent')
        ).toHaveLength(0)
    })

    it('is a treeitem with aria-expanded, kind and id when asked', () => {
        render(
            <OuTreeRowContainer
                depth={0}
                ariaExpanded={false}
                rowKind="node"
                id="ou-1"
                dataTest="t"
            >
                x
            </OuTreeRowContainer>
        )
        const row = screen.getByRole('treeitem')

        expect(row).toHaveAttribute('aria-expanded', 'false')
        expect(row).toHaveAttribute('data-row-kind', 'node')
        expect(row).toHaveAttribute('data-id', 'ou-1')
    })

    it('renders the element id, the focus ring, the label, busy and the shortcut', () => {
        const { rerender } = render(
            <OuTreeRowContainer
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
            </OuTreeRowContainer>
        )
        const row = screen.getByTestId('t')

        expect(row).toHaveAttribute('id', 'outree-1-ou-1')
        expect(row).toHaveClass('focused')
        expect(row).toHaveAttribute('aria-label', 'Loading')
        expect(row).toHaveAttribute('aria-labelledby', 'name')
        expect(row).toHaveAttribute('aria-describedby', 'status')
        expect(row).toHaveAttribute('aria-busy', 'true')
        expect(row).toHaveAttribute('aria-keyshortcuts', 'Shift+Enter')

        rerender(
            <OuTreeRowContainer depth={0} dataTest="t">
                x
            </OuTreeRowContainer>
        )
        expect(row).not.toHaveAttribute('id')
        expect(row).not.toHaveAttribute('aria-labelledby')
        expect(row).not.toHaveAttribute('aria-describedby')
        expect(row).not.toHaveClass('focused')
        expect(row).not.toHaveAttribute('aria-busy')
        expect(row).not.toHaveAttribute('aria-keyshortcuts')
    })

    it('lights the segment of the lit level, reports guide hover and keeps the guide click from the container', async () => {
        const onGuideHover = jest.fn()
        const onGuideClick = jest.fn()
        const onClick = jest.fn()
        render(
            <div onClick={onClick}>
                <OuTreeRowContainer
                    depth={3}
                    litLevel={1}
                    onGuideHover={onGuideHover}
                    onGuideClick={onGuideClick}
                    dataTest="t"
                >
                    x
                </OuTreeRowContainer>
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
            <OuTreeRowContainer
                depth={2}
                posInSet={2}
                setSize={14}
                dataTest="t"
            >
                x
            </OuTreeRowContainer>
        )
        const row = screen.getByTestId('t')

        expect(row).toHaveAttribute('aria-posinset', '2')
        expect(row).toHaveAttribute('aria-setsize', '14')

        rerender(
            <OuTreeRowContainer depth={2} dataTest="t">
                x
            </OuTreeRowContainer>
        )
        expect(row).not.toHaveAttribute('aria-posinset')
        expect(row).not.toHaveAttribute('aria-setsize')
    })

    it('reports the leaves it owes when it unmounts under the pointer', async () => {
        const onHoverChange = jest.fn()
        const onGuideHover = jest.fn()
        const { unmount } = render(
            <OuTreeRowContainer
                depth={2}
                onHoverChange={onHoverChange}
                onGuideHover={onGuideHover}
                dataTest="t"
            >
                x
            </OuTreeRowContainer>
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
            <OuTreeRowContainer
                depth={0}
                onHoverChange={onHoverChange}
                dataTest="t"
            >
                x
            </OuTreeRowContainer>
        )
        await userEvent.hover(screen.getByTestId('t'))
        await userEvent.unhover(screen.getByTestId('t'))
        onHoverChange.mockClear()

        unmount()

        expect(onHoverChange).not.toHaveBeenCalled()
    })

    it('omits aria-expanded when undefined', () => {
        render(
            <OuTreeRowContainer depth={0} dataTest="t">
                x
            </OuTreeRowContainer>
        )

        expect(screen.getByTestId('t')).not.toHaveAttribute('aria-expanded')
    })
})
