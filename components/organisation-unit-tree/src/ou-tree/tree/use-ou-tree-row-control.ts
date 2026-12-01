import type React from 'react'
import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useSyncExternalStore,
} from 'react'
import { useTreeState } from './ou-tree-provider'
import { useOuTreeRowKey } from './ou-tree-row-context'

export interface OuTreeRowControlProps {
    ref: (element: HTMLElement | null) => void
    tabIndex: -1
    onMouseDown: (event: React.MouseEvent) => void
}

export interface OuTreeRowControl {
    /** Spread on the control's element. */
    controlProps: OuTreeRowControlProps
    /** Whether this control is the entered one. */
    isFocused: boolean
}

/**
 * Makes an element one of its row's controls: out of the page's tab
 * order, reached from the row with Shift+Enter and then Tab, acted on
 * with Enter or Space. The element registers with its row as it mounts
 * and focuses itself when the tree enters it; the mouse does not focus
 * it, so a click leaves DOM focus on the tree. The built-in controls use
 * it, and so does a control rendered in a custom label.
 */
export const useOuTreeRowControl = (): OuTreeRowControl => {
    const tree = useTreeState()
    const rowKey = useOuTreeRowKey()
    const idRef = useRef<number>()
    const elementRef = useRef<HTMLElement | null>(null)

    const ref = useCallback(
        (element: HTMLElement | null) => {
            if (idRef.current !== undefined) {
                tree.unregisterRowControl(rowKey, idRef.current)
                idRef.current = undefined
            }
            elementRef.current = element
            if (element) {
                idRef.current = tree.registerRowControl(rowKey, element)
            }
        },
        [tree, rowKey]
    )
    const isFocused = useSyncExternalStore(
        tree.subscribe,
        useCallback(
            () =>
                idRef.current !== undefined &&
                tree.isControlEntered(idRef.current),
            [tree]
        )
    )
    useEffect(() => {
        if (isFocused) {
            elementRef.current?.focus()
        }
    }, [isFocused])

    const controlProps = useMemo<OuTreeRowControlProps>(
        () => ({
            ref,
            tabIndex: -1,
            onMouseDown: (event) => event.preventDefault(),
        }),
        [ref]
    )
    return useMemo(
        () => ({ controlProps, isFocused }),
        [controlProps, isFocused]
    )
}
