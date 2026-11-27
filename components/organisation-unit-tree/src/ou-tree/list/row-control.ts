import type React from 'react'

/**
 * For a row's controls: the mouse does not focus them, so a click leaves
 * DOM focus on the tree. The keyboard reaches them with Shift+Enter.
 */
export const keepTreeFocus = (event: React.MouseEvent) => event.preventDefault()
