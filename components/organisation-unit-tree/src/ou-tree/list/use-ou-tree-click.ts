import React, { useCallback } from 'react'
import { useOuTreeActions } from '../tree'

/**
 * The container's click: focuses the row the click landed in, found by the
 * virtual row's index, and the tree itself, if DOM focus was anywhere else,
 * another row's entered control included. What the click does beyond that
 * is the clicked control's, if any.
 */
export const useOuTreeClick = (): React.MouseEventHandler<HTMLElement> => {
    const { focusRow } = useOuTreeActions()
    return useCallback(
        (event) => {
            const positioned = (event.target as Element).closest('[data-index]')
            if (positioned instanceof HTMLElement) {
                focusRow(Number(positioned.dataset.index))
            }
            const container = event.currentTarget
            if (document.activeElement !== container) {
                container.focus()
            }
        },
        [focusRow]
    )
}
