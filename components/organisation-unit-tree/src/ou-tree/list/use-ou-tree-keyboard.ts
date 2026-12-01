import React, { useCallback, useEffect, useRef } from 'react'
import {
    type OuTreeActions,
    useOuTree,
    useOuTreeActions,
    useOuTreeRegisterFocusTarget,
    useOuTreeRowElementId,
} from '../tree'

export interface OuTreeKeyboardOptions {
    /** The container: holds DOM focus and receives the keys. */
    scrollRef: React.RefObject<HTMLElement>
    scrollToIndex: (index: number) => void
    /** Where focus lands when the tree is entered without a focused row. */
    firstVisibleIndex: number | undefined
}

export interface OuTreeKeyboard {
    activeDescendantId: string | undefined
    onKeyDown: React.KeyboardEventHandler<HTMLElement>
    onFocus: React.FocusEventHandler<HTMLElement>
    onBlur: React.FocusEventHandler<HTMLElement>
    /** Focus that a pointer brings is not the keyboard's: no ring. */
    onPointerDown: React.PointerEventHandler<HTMLElement>
    onPointerUp: React.PointerEventHandler<HTMLElement>
}

const MOVES = new Set([
    'ArrowDown',
    'ArrowUp',
    'ArrowLeft',
    'ArrowRight',
    'Home',
    'End',
])

type ControlActions = Pick<
    OuTreeActions,
    'focusNextControl' | 'focusPreviousControl' | 'leaveRow'
>

/**
 * A key pressed while a control is entered: Escape leaves the row and
 * focuses the container, Tab moves along the row's controls and then
 * out of the tree, Enter and Space act on the control, a move key leaves
 * the row and is then the tree's. Returns true when the key is done
 * with.
 */
const keyInsideControl = (
    event: React.KeyboardEvent<HTMLElement>,
    control: HTMLElement,
    { focusNextControl, focusPreviousControl, leaveRow }: ControlActions
) => {
    const container = event.currentTarget
    if (event.key === 'Escape') {
        event.preventDefault()
        leaveRow()
        container.focus()
        return true
    }
    if (event.key === 'Tab') {
        const moved = event.shiftKey
            ? focusPreviousControl()
            : focusNextControl()
        if (moved) {
            event.preventDefault()
        } else {
            // Past the ends the row is left; the browser's Tab goes on from
            // the container, out of the tree, as its controls are not in
            // the tab order.
            container.focus()
        }
        return true
    }
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        control.click()
        return true
    }
    if (!MOVES.has(event.key)) {
        return true
    }
    leaveRow()
    container.focus()
    return false
}

/**
 * The treeview keys for the container: the arrows, Home and End move the
 * focused row, Right and Left open, close and step between levels, Enter
 * toggles a node and clicks the first control of any other row,
 * Shift+Enter enters the focused row's first control. Inside a row
 * entered that way, Tab moves along its controls and then out of the
 * tree, Enter and Space act on the control, which keeps focus unless it
 * goes away, Escape leaves the row; a move key leaves the row and moves.
 * Without a focused row, a move key starts at the first visible one. DOM
 * focus follows the state: an entered control focuses itself, a key that
 * leaves the row focuses the container, and the container takes focus
 * back when the entered control went away.
 */
export const useOuTreeKeyboard = ({
    scrollRef,
    scrollToIndex,
    firstVisibleIndex,
}: OuTreeKeyboardOptions): OuTreeKeyboard => {
    const {
        focusedKey,
        focusedIndex,
        enteredControlId,
        hasFocus,
        getRow,
        isOpen,
    } = useOuTree()
    const actions = useOuTreeActions()
    const {
        focusRow,
        focusFirst,
        focusLast,
        focusNext,
        focusPrevious,
        focusParent,
        focusChild,
        open,
        close,
        toggle,
        setHasFocus,
        setFocusVisible,
        getFocusedIndex,
        getEnteredControl,
        getFirstControl,
        enterRow,
        store,
    } = actions
    const registerFocusTarget = useOuTreeRegisterFocusTarget()
    const elementId = useOuTreeRowElementId(focusedKey ?? '')
    const activeDescendantId = focusedKey === undefined ? undefined : elementId

    useEffect(() => {
        registerFocusTarget(scrollRef.current)
        return () => registerFocusTarget(null)
    }, [registerFocusTarget, scrollRef])

    // An entered control that goes away drops focus on the page body
    // without a blur: the tree still has focus and nothing is entered, so
    // the container takes focus back. Focus that is inside the container,
    // on a tabbable retry or a control entered from outside, stays.
    useEffect(() => {
        const container = scrollRef.current
        if (
            hasFocus &&
            enteredControlId === undefined &&
            container &&
            !container.contains(document.activeElement)
        ) {
            container.focus()
        }
    }, [hasFocus, enteredControlId, scrollRef])

    // Whether a pointer is down in the tree: focus arriving then is the
    // pointer's, as a button's :focus-visible would say, and shows no ring.
    const pointerDown = useRef(false)
    const onPointerDown = useCallback<
        React.PointerEventHandler<HTMLElement>
    >(() => {
        pointerDown.current = true
        setFocusVisible(false)
    }, [setFocusVisible])
    const onPointerUp = useCallback<
        React.PointerEventHandler<HTMLElement>
    >(() => {
        pointerDown.current = false
    }, [])

    // Focus on the container itself lands on the focused row, scrolled
    // into view, or on the first visible row. A click focuses its row
    // before the container, so the row is read live.
    const onFocus = useCallback<React.FocusEventHandler<HTMLElement>>(
        (event) => {
            setHasFocus(true)
            if (event.target !== event.currentTarget) {
                return
            }
            setFocusVisible(!pointerDown.current)
            const index = getFocusedIndex()
            if (index === undefined) {
                focusRow(firstVisibleIndex ?? 0)
            } else {
                scrollToIndex(index)
            }
        },
        [
            setHasFocus,
            setFocusVisible,
            getFocusedIndex,
            focusRow,
            firstVisibleIndex,
            scrollToIndex,
        ]
    )

    const onBlur = useCallback<React.FocusEventHandler<HTMLElement>>(
        (event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
                setHasFocus(false)
            }
        },
        [setHasFocus]
    )

    const onKeyDown = useCallback<React.KeyboardEventHandler<HTMLElement>>(
        (event) => {
            setFocusVisible(true)
            const entered = getEnteredControl()
            if (event.target !== event.currentTarget) {
                // A focusable element that is not a row control, the roots'
                // retry, keeps the browser's keys.
                if (
                    !entered ||
                    keyInsideControl(event, entered.element, actions)
                ) {
                    return
                }
            }
            const moved = (index: number | undefined) => {
                event.preventDefault()
                if (index !== undefined) {
                    scrollToIndex(index)
                }
            }
            if (focusedIndex === undefined) {
                if (MOVES.has(event.key)) {
                    moved(focusRow(firstVisibleIndex ?? 0))
                }
                return
            }
            const row = getRow(focusedIndex)
            const node =
                row?.kind === 'node' ? store.getNode(row.id) : undefined
            // Right opens a closed node, else steps into it; Left closes an
            // open node, else steps out to the parent.
            const stepRight = () => {
                if (!node || node.leaf) {
                    return undefined
                }
                if (!isOpen(node.id)) {
                    open(node.id)
                    return undefined
                }
                return focusChild()
            }
            const stepLeft = () => {
                if (node && isOpen(node.id)) {
                    close(node.id)
                    return undefined
                }
                return focusParent()
            }
            // Enter toggles a node; on any other row its control, the retry,
            // is its action. Shift+Enter enters the first control.
            const enter = () => {
                if (event.shiftKey) {
                    enterRow()
                } else if (node) {
                    if (!node.leaf) {
                        toggle(node.id)
                    }
                } else {
                    getFirstControl()?.element.click()
                }
            }
            const moves: Record<string, () => number | undefined> = {
                ArrowDown: focusNext,
                ArrowUp: focusPrevious,
                Home: focusFirst,
                End: focusLast,
                ArrowRight: stepRight,
                ArrowLeft: stepLeft,
            }
            if (event.key in moves) {
                moved(moves[event.key]())
            } else if (event.key === 'Enter') {
                event.preventDefault()
                enter()
            } else if (event.key === ' ') {
                // Reserved for selection; the page must not scroll.
                event.preventDefault()
            }
        },
        [
            actions,
            focusedIndex,
            firstVisibleIndex,
            focusRow,
            getRow,
            store,
            isOpen,
            open,
            close,
            toggle,
            focusFirst,
            focusLast,
            focusNext,
            focusPrevious,
            focusParent,
            focusChild,
            scrollToIndex,
            setFocusVisible,
            getEnteredControl,
            getFirstControl,
            enterRow,
        ]
    )

    return {
        activeDescendantId,
        onKeyDown,
        onFocus,
        onBlur,
        onPointerDown,
        onPointerUp,
    }
}
