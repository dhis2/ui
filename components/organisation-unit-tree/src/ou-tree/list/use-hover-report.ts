import { useEffect, useMemo, useRef } from 'react'

export interface HoverReport<T> {
    /** The pointer entered: reports the value. */
    enter: (value: T) => void
    /** The pointer left: reports undefined. */
    leave: () => void
}

/**
 * Pointer enter and leave over an element, as a report of what is under
 * the pointer, with the leave an unmount owes: an element removed under
 * the pointer, like the arrow behind the loader or a row scrolled out,
 * fires no pointerleave, so the cleanup reports it. The report function
 * is read live, so it need not be stable.
 */
export const useHoverReport = <T>(
    report: ((value: T | undefined) => void) | undefined
): HoverReport<T> => {
    const over = useRef<T | undefined>(undefined)
    const latest = useRef(report)
    useEffect(() => {
        latest.current = report
    })
    useEffect(
        () => () => {
            if (over.current !== undefined) {
                latest.current?.(undefined)
            }
        },
        []
    )
    return useMemo(
        () => ({
            enter: (value: T) => {
                over.current = value
                latest.current?.(value)
            },
            leave: () => {
                over.current = undefined
                latest.current?.(undefined)
            },
        }),
        []
    )
}
