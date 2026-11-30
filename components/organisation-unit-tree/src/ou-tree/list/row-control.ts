import type React from 'react'

/**
 * For a row's controls: the mouse does not focus them, so a click leaves
 * DOM focus on the tree. The keyboard reaches them with Shift+Enter.
 */
export const keepTreeFocus = (event: React.MouseEvent) => event.preventDefault()

/**
 * Marks an element as one of its row's controls: out of the page's tab
 * order, reached from the row with Shift+Enter and then Tab, acted on with
 * Enter or Space, which return focus to the tree. The built-in controls
 * spread it, and so does a control rendered in a custom label.
 */
export const rowControlProps = {
    'data-ou-tree-control': true,
    tabIndex: -1,
    onMouseDown: keepTreeFocus,
} as const

/** The row's controls that can take focus, in DOM order. */
export const ROW_CONTROL = '[data-ou-tree-control]:not(:disabled)'
