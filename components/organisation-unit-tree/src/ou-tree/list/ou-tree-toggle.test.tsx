import '@testing-library/jest-dom'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { InRow } from '../__fixtures__'
import { useTreeState } from '../tree/ou-tree-provider'
import type { TreeState } from '../tree/tree-state'
import { OuTreeToggle } from './ou-tree-toggle'

const inRow = (ui: React.ReactElement) => <InRow>{ui}</InRow>

describe('OuTreeToggle', () => {
    it('has the open class only when open', () => {
        const { rerender } = render(
            inRow(
                <OuTreeToggle open={false} onToggle={() => {}} dataTest="t" />
            )
        )
        expect(screen.getByTestId('t')).not.toHaveClass('open')

        rerender(inRow(<OuTreeToggle open onToggle={() => {}} dataTest="t" />))
        expect(screen.getByTestId('t')).toHaveClass('open')
    })

    it('is a button out of the tab order, named by what it does, that toggles on click without taking focus', async () => {
        const onToggle = jest.fn()
        const { rerender } = render(
            inRow(
                <OuTreeToggle open={false} onToggle={onToggle} dataTest="t" />
            )
        )
        const button = screen.getByRole('button', { name: 'Expand' })

        expect(button).toHaveAttribute('tabindex', '-1')
        await userEvent.click(button)
        expect(onToggle).toHaveBeenCalledTimes(1)
        expect(document.activeElement).not.toBe(button)

        rerender(inRow(<OuTreeToggle open onToggle={onToggle} dataTest="t" />))
        expect(screen.getByRole('button', { name: 'Collapse' })).toBe(button)
    })

    it('has the lit class when lit, and reports hover', async () => {
        const onHoverChange = jest.fn()
        render(
            inRow(
                <OuTreeToggle
                    open
                    lit
                    onToggle={() => {}}
                    onHoverChange={onHoverChange}
                    dataTest="t"
                />
            )
        )

        expect(screen.getByTestId('t')).toHaveClass('lit')
        await userEvent.hover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(true)
        await userEvent.unhover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(false)
    })

    it('reports a leave when it unmounts under the pointer', async () => {
        const onHoverChange = jest.fn()
        const { unmount } = render(
            inRow(
                <OuTreeToggle
                    open
                    onToggle={() => {}}
                    onHoverChange={onHoverChange}
                    dataTest="t"
                />
            )
        )
        await userEvent.hover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(true)

        unmount()

        expect(onHoverChange).toHaveBeenLastCalledWith(false)
        expect(onHoverChange).toHaveBeenCalledTimes(2)
    })

    it('is entered by the tree, which focuses it', async () => {
        const ref: { tree?: TreeState } = {}
        const Probe = () => {
            ref.tree = useTreeState()
            return null
        }
        render(
            inRow(
                <>
                    <Probe />
                    <OuTreeToggle
                        open={false}
                        onToggle={() => {}}
                        dataTest="t"
                    />
                </>
            )
        )
        await act(() => new Promise((resolve) => setTimeout(resolve, 0)))
        const tree = ref.tree as TreeState

        act(() => {
            tree.focusRow(0)
            tree.enterRow()
        })
        expect(document.activeElement).toBe(
            screen.getByRole('button', { name: 'Expand' })
        )
    })

    it('is empty space, hidden from assistive technology, for a leaf', () => {
        render(inRow(<OuTreeToggle leaf dataTest="t" />))
        const space = screen.getByTestId('t')

        expect(space).toHaveAttribute('aria-hidden', 'true')
        expect(space.querySelector('svg')).toBeNull()
    })
})
