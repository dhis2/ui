/** One of a row's controls: a focusable element, named by its id. */
export interface RowControl {
    id: number
    element: HTMLElement
}

/**
 * The controls of every row and the entered one: the control that holds
 * DOM focus inside its row. Controls register as they mount, in whatever
 * order; a row's controls are read in DOM order, as the pointer and the
 * Tab key see them, with disabled ones left out.
 */
export interface RowControls {
    /** Adds a control to a row; the id names it from now on. */
    register(rowKey: string, element: HTMLElement): number
    /** Removes it; true when it was the entered control, which is then none. */
    unregister(rowKey: string, id: number): boolean
    /** The row's controls in DOM order, disabled ones left out. */
    controlsOf(rowKey: string): RowControl[]
    getEntered(): RowControl | undefined
    isEntered(id: number): boolean
    /** Enters the row's first control; false, and nothing entered, when it has none. */
    enter(rowKey: string): boolean
    /** Enters this control; true when that changed something. */
    enterControl(rowKey: string, id: number): boolean
    /** The next control of the entered one's row; false, and nothing entered, past the end. */
    next(): boolean
    /** The previous control of the entered one's row; false, and nothing entered, before the start. */
    previous(): boolean
    leave(): void
}

const byDocumentPosition = (a: RowControl, b: RowControl): number =>
    a.element.compareDocumentPosition(b.element) &
    Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1

export const createRowControls = (): RowControls => {
    const rows = new Map<string, Map<number, HTMLElement>>()
    let entered: { rowKey: string; id: number } | undefined
    let nextId = 1

    const controlsOf = (rowKey: string): RowControl[] =>
        Array.from(rows.get(rowKey) ?? [])
            .map(([id, element]) => ({ id, element }))
            .filter(({ element }) => !element.matches(':disabled'))
            .sort(byDocumentPosition)

    const getEntered = () => {
        if (!entered) {
            return undefined
        }
        const element = rows.get(entered.rowKey)?.get(entered.id)
        return element && { id: entered.id, element }
    }

    const step = (offset: number): boolean => {
        if (!entered) {
            return false
        }
        const controls = controlsOf(entered.rowKey)
        const current = entered.id
        const at = controls.findIndex(({ id }) => id === current)
        const control = at === -1 ? undefined : controls[at + offset]
        entered = control && { rowKey: entered.rowKey, id: control.id }
        return control !== undefined
    }

    return {
        register: (rowKey, element) => {
            const id = nextId
            nextId += 1
            const controls = rows.get(rowKey) ?? new Map()
            controls.set(id, element)
            rows.set(rowKey, controls)
            return id
        },
        unregister: (rowKey, id) => {
            const controls = rows.get(rowKey)
            controls?.delete(id)
            if (controls?.size === 0) {
                rows.delete(rowKey)
            }
            if (entered?.rowKey === rowKey && entered.id === id) {
                entered = undefined
                return true
            }
            return false
        },
        controlsOf,
        getEntered,
        isEntered: (id) => entered?.id === id,
        enter: (rowKey) => {
            const [first] = controlsOf(rowKey)
            entered = first && { rowKey, id: first.id }
            return first !== undefined
        },
        enterControl: (rowKey, id) => {
            if (!rows.get(rowKey)?.has(id) || entered?.id === id) {
                return false
            }
            entered = { rowKey, id }
            return true
        },
        next: () => step(1),
        previous: () => step(-1),
        leave: () => {
            entered = undefined
        },
    }
}
