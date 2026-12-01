import { useMemo, useSyncExternalStore } from 'react'
import type { RootsStatus } from '../node-store'
import { useTreeState } from './ou-tree-provider'
import type { SearchStatus, TreeMode, TreeState } from './tree-state'

export type OuTreeHandle = {
    rowCount: number
    rootsStatus: RootsStatus
    rootIds: string[]
    mode: TreeMode
    searchStatus: SearchStatus
    /** The focused row's index, or undefined. */
    focusedIndex: number | undefined
    /** The focused row's key, or undefined. */
    focusedKey: string | undefined
    /** The entered control's id, while a control of the focused row holds focus. */
    enteredControlId: number | undefined
    /** Whether the tree's container has DOM focus. */
    hasFocus: boolean
    /** Changes whenever the tree does; a key for memoisation downstream. */
    version: number
} & Pick<
    TreeState,
    | 'getRow'
    | 'getRowIndex'
    | 'open'
    | 'close'
    | 'toggle'
    | 'isOpen'
    | 'ensureChildrenLoaded'
    | 'retryRoots'
    | 'store'
>

/** The tree from the nearest OuTreeProvider, re-rendering on every change. */
export const useOuTree = (): OuTreeHandle => {
    const tree = useTreeState()
    const version = useSyncExternalStore(tree.subscribe, tree.getVersion)
    // One object per tree change, so consumers can use it in dependencies.
    return useMemo(
        () => ({
            version,
            rowCount: tree.getRowCount(),
            rootsStatus: tree.getRootsStatus(),
            rootIds: tree.rootIds,
            mode: tree.getMode(),
            searchStatus: tree.getSearchStatus(),
            focusedIndex: tree.getFocusedIndex(),
            focusedKey: tree.getFocusedKey(),
            enteredControlId: tree.getEnteredControl()?.id,
            hasFocus: tree.hasFocus(),
            getRow: tree.getRow,
            getRowIndex: tree.getRowIndex,
            open: tree.open,
            close: tree.close,
            toggle: tree.toggle,
            isOpen: tree.isOpen,
            ensureChildrenLoaded: tree.ensureChildrenLoaded,
            retryRoots: tree.retryRoots,
            store: tree.store,
        }),
        [tree, version]
    )
}
