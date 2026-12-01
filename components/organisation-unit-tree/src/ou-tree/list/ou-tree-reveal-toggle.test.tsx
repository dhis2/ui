import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { InRow } from '../__fixtures__'
import { OuTreeRevealToggle } from './ou-tree-reveal-toggle'

describe('OuTreeRevealToggle', () => {
    it('is a button named for what a click does', async () => {
        const onToggle = jest.fn()
        const { rerender } = render(
            <InRow>
                <OuTreeRevealToggle
                    revealed={false}
                    onToggle={onToggle}
                    dataTest="t-reveal"
                />
            </InRow>
        )
        const button = screen.getByRole('button', { name: 'Show all children' })

        expect(button).toBe(screen.getByTestId('t-reveal'))
        expect(button).not.toHaveAttribute('data-hover-only')
        expect(button.parentElement).not.toHaveAttribute('tabindex')
        expect(button).toHaveAttribute('tabindex', '-1')
        await userEvent.click(button)
        expect(onToggle).toHaveBeenCalledTimes(1)

        rerender(
            <InRow>
                <OuTreeRevealToggle revealed onToggle={onToggle} dataTest="t" />
            </InRow>
        )
        expect(
            screen.getByRole('button', { name: 'Hide all children' })
        ).toBeInTheDocument()
    })
})
