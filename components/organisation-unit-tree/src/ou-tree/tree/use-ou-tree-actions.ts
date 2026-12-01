import { useMemo } from 'react'
import { useTreeState } from './ou-tree-provider'
import type { TreeState } from './tree-state'

export type OuTreeActions = Pick<
    TreeState,
    | 'open'
    | 'close'
    | 'toggle'
    | 'ensureChildrenLoaded'
    | 'retryRoots'
    | 'toggleRevealed'
    | 'retryResultsPage'
    | 'search'
    | 'clearSearch'
    | 'setHasFocus'
    | 'setFocusVisible'
    | 'getFocusedIndex'
    | 'focusRow'
    | 'focusFirst'
    | 'focusLast'
    | 'focusNext'
    | 'focusPrevious'
    | 'focusParent'
    | 'focusChild'
    | 'enterRow'
    | 'focusNextControl'
    | 'focusPreviousControl'
    | 'leaveRow'
    | 'getEnteredControl'
    | 'isControlEntered'
    | 'getFirstControl'
    | 'setHoveredGuide'
    | 'closeGuideBranch'
    | 'store'
>

/**
 * The tree's methods and store from the nearest OuTreeProvider, without
 * subscribing: for components that act on the tree but need not re-render
 * when it changes. `getFocusedIndex` reads the focused row as it is now,
 * for a handler that runs before the render after a change.
 */
export const useOuTreeActions = (): OuTreeActions => {
    const tree = useTreeState()
    return useMemo(
        () => ({
            open: tree.open,
            close: tree.close,
            toggle: tree.toggle,
            ensureChildrenLoaded: tree.ensureChildrenLoaded,
            retryRoots: tree.retryRoots,
            toggleRevealed: tree.toggleRevealed,
            retryResultsPage: tree.retryResultsPage,
            search: tree.search,
            clearSearch: tree.clearSearch,
            setHasFocus: tree.setHasFocus,
            setFocusVisible: tree.setFocusVisible,
            getFocusedIndex: tree.getFocusedIndex,
            focusRow: tree.focusRow,
            focusFirst: tree.focusFirst,
            focusLast: tree.focusLast,
            focusNext: tree.focusNext,
            focusPrevious: tree.focusPrevious,
            focusParent: tree.focusParent,
            focusChild: tree.focusChild,
            enterRow: tree.enterRow,
            focusNextControl: tree.focusNextControl,
            focusPreviousControl: tree.focusPreviousControl,
            leaveRow: tree.leaveRow,
            getEnteredControl: tree.getEnteredControl,
            isControlEntered: tree.isControlEntered,
            getFirstControl: tree.getFirstControl,
            setHoveredGuide: tree.setHoveredGuide,
            closeGuideBranch: tree.closeGuideBranch,
            store: tree.store,
        }),
        [tree]
    )
}
