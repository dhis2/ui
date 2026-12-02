import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { InRow } from '../__fixtures__'
import { OuTreeRetryNode } from './ou-tree-retry-node'

describe('OuTreeRetryNode', () => {
    it('is a button named by what it does, with the label slot inside, that calls onRetry', async () => {
        const onRetry = jest.fn()
        render(
            <InRow>
                <OuTreeRetryNode
                    onRetry={onRetry}
                    id="retry-1"
                    dataTest="t-retry"
                >
                    Rio de Janeiro
                </OuTreeRetryNode>
            </InRow>
        )
        const button = screen.getByRole('button', {
            name: 'Could not load children. Retry',
        })

        expect(button).toBe(screen.getByTestId('t-retry'))
        expect(button).toHaveAttribute('id', 'retry-1')
        expect(button).toHaveTextContent('Rio de Janeiro')
        expect(button.parentElement).not.toHaveAttribute('tabindex')
        expect(button).toHaveAttribute('tabindex', '-1')
        await userEvent.click(button)
        expect(onRetry).toHaveBeenCalledTimes(1)
    })
})
