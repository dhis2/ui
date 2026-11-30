import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { OuTreeToggle } from './ou-tree-toggle'

describe('OuTreeToggle', () => {
    it('has the open class only when open', () => {
        const { rerender } = render(
            <OuTreeToggle open={false} onToggle={() => {}} dataTest="t" />
        )
        expect(screen.getByTestId('t')).not.toHaveClass('open')

        rerender(<OuTreeToggle open onToggle={() => {}} dataTest="t" />)
        expect(screen.getByTestId('t')).toHaveClass('open')
    })

    it('is a button out of the tab order, named by what it does, that toggles on click without taking focus', async () => {
        const onToggle = jest.fn()
        const { rerender } = render(
            <OuTreeToggle open={false} onToggle={onToggle} dataTest="t" />
        )
        const button = screen.getByRole('button', { name: 'Expand' })

        expect(button).toHaveAttribute('tabindex', '-1')
        await userEvent.click(button)
        expect(onToggle).toHaveBeenCalledTimes(1)
        expect(document.activeElement).not.toBe(button)

        rerender(<OuTreeToggle open onToggle={onToggle} dataTest="t" />)
        expect(screen.getByRole('button', { name: 'Collapse' })).toBe(button)
    })

    it('has the lit class when lit, and reports hover', async () => {
        const onHoverChange = jest.fn()
        render(
            <OuTreeToggle
                open
                lit
                onToggle={() => {}}
                onHoverChange={onHoverChange}
                dataTest="t"
            />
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
            <OuTreeToggle
                open
                onToggle={() => {}}
                onHoverChange={onHoverChange}
                dataTest="t"
            />
        )
        await userEvent.hover(screen.getByTestId('t'))
        expect(onHoverChange).toHaveBeenLastCalledWith(true)

        unmount()

        expect(onHoverChange).toHaveBeenLastCalledWith(false)
        expect(onHoverChange).toHaveBeenCalledTimes(2)
    })

    it('is empty space, hidden from assistive technology, for a leaf', () => {
        render(<OuTreeToggle leaf dataTest="t" />)
        const space = screen.getByTestId('t')

        expect(space).toHaveAttribute('aria-hidden', 'true')
        expect(space.querySelector('svg')).toBeNull()
    })
})
