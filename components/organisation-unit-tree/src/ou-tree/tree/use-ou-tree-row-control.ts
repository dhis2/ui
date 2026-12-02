import type React from 'react'
import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
} from 'react'
import { useTreeState } from './ou-tree-provider'
import { useOuTreeRowKey } from './ou-tree-row-context'

export interface OuTreeRowControlProps {
    ref: (element: HTMLElement | null) => void
    tabIndex: -1
    onMouseDown: (event: React.MouseEvent) => void
    onFocus: () => void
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
 * and focuses itself when the tree enters it, and enters itself when
 * focus arrives on it some other way; the mouse does not focus it, so a
 * click leaves DOM focus on the tree. The built-in controls use
 * it, and so does a control rendered in a custom label.
 */
export const useOuTreeRowControl = (): OuTreeRowControl => {
    const tree = useTreeState()
    const rowKey = useOuTreeRowKey()
    // The element as state, so a ref callback re-attached by a re-render
    // with the same element changes nothing; registration follows the
    // element, and only the element.
    const [element, setElement] = useState<HTMLElement | null>(null)
    const idRef = useRef<number>()

    useLayoutEffect(() => {
        if (!element) {
            return undefined
        }
        const id = tree.registerRowControl(rowKey, element)
        idRef.current = id
        return () => {
            tree.unregisterRowControl(rowKey, id)
            idRef.current = undefined
        }
    }, [tree, rowKey, element])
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
            element?.focus()
        }
    }, [isFocused, element])

    // Focus that arrives from outside the keys, restored by the browser or
    // given by a script, enters the control; the control's own focus
    // effect arrives here already entered.
    const onFocus = useCallback(() => {
        if (idRef.current !== undefined) {
            tree.enterControl(rowKey, idRef.current)
        }
    }, [tree, rowKey])
    const controlProps = useMemo<OuTreeRowControlProps>(
        () => ({
            ref: setElement,
            tabIndex: -1,
            onMouseDown: (event) => event.preventDefault(),
            onFocus,
        }),
        [onFocus]
    )
    return useMemo(
        () => ({ controlProps, isFocused }),
        [controlProps, isFocused]
    )
}
