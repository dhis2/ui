import React, { useCallback } from 'react'
import { useOuTreeActions } from '../tree'

/**
 * The container's click: focuses the tree, if focus was elsewhere, and
 * the row the click landed in, found by the virtual row's index. What
 * the click does beyond that is the clicked control's, if any.
 */
export const useOuTreeClick = (): React.MouseEventHandler<HTMLElement> => {
    const { focusRow } = useOuTreeActions()
    return useCallback(
        (event) => {
            const container = event.currentTarget
            if (!container.contains(document.activeElement)) {
                container.focus()
            }
            const positioned = (event.target as Element).closest('[data-index]')
            if (positioned instanceof HTMLElement) {
                focusRow(Number(positioned.dataset.index))
            }
        },
        [focusRow]
    )
}
