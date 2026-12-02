import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { useTreeState } from './ou-tree-provider'

export interface OuTreeRowGuide {
    /** The indent level lit on this row, if it is in the lit branch. */
    litLevel: number | undefined
    /** Whether this node is the lit branch's ancestor: its toggle line is lit. */
    isGuideAncestor: boolean
    /** The pointer entered the row's guide segment at a level, or left it. */
    onGuideHover: (level: number | undefined) => void
    /** A click on the row's guide segment at a level closes that branch. */
    onGuideClick: (level: number) => void
}

/**
 * What of the lit guide line a row shows, and the row's segments' part in
 * lighting and closing a branch, as the row container reports them.
 */
export const useOuTreeRowGuide = (key: string): OuTreeRowGuide => {
    const tree = useTreeState()
    const litLevel = useSyncExternalStore(
        tree.subscribe,
        useCallback(() => tree.litLevel(key), [tree, key])
    )
    const isGuideAncestor = useSyncExternalStore(
        tree.subscribe,
        useCallback(() => tree.isGuideAncestor(key), [tree, key])
    )
    const onGuideHover = useCallback(
        (level: number | undefined) =>
            tree.setHoveredGuide(
                level === undefined ? undefined : { key, level }
            ),
        [tree, key]
    )
    const onGuideClick = useCallback(
        (level: number) => tree.closeGuideBranch({ key, level }),
        [tree, key]
    )
    return useMemo(
        () => ({ litLevel, isGuideAncestor, onGuideHover, onGuideClick }),
        [litLevel, isGuideAncestor, onGuideHover, onGuideClick]
    )
}
