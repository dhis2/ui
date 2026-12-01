import React, { useCallback } from 'react'
import { useOuTreeActions } from '../tree'

/**
 * The container's click: focuses the row the click landed in, found by the
 * virtual row's index, and the tree itself, if DOM focus was anywhere else,
 * another row's entered control included. A click inside the entered
 * control, Enter's own click among them, keeps it entered. What the click
 * does beyond that is the clicked control's, if any.
 */
export const useOuTreeClick = (): React.MouseEventHandler<HTMLElement> => {
    const { focusRow, getEnteredControl } = useOuTreeActions()
    return useCallback(
        (event) => {
            const target = event.target as Element
            if (getEnteredControl()?.element.contains(target)) {
                return
            }
            const positioned = target.closest('[data-index]')
            if (positioned instanceof HTMLElement) {
                focusRow(Number(positioned.dataset.index))
            }
            const container = event.currentTarget
            if (document.activeElement !== container) {
                container.focus()
            }
        },
        [focusRow, getEnteredControl]
    )
}
