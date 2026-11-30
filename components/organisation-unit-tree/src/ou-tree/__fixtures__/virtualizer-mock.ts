export const { defaultRangeExtractor } = jest.requireActual(
    '@tanstack/react-virtual'
)
export const measureElement = jest.fn()
export const scrollToIndex = jest.fn()
/** The visible range the mock reports, instead of every row. */
export const visibleRange: {
    current?: { startIndex: number; endIndex: number }
} = {}
export const useVirtualizer = jest.fn(
    (options: {
        count: number
        getItemKey?: (index: number) => string | number
    }) => ({
        getVirtualItems: () =>
            Array.from({ length: options.count }, (_, index) => ({
                index,
                start: index * 24,
                size: 24,
                key: options.getItemKey ? options.getItemKey(index) : index,
            })),
        getTotalSize: () => options.count * 24,
        range:
            options.count > 0
                ? (visibleRange.current ?? {
                      startIndex: 0,
                      endIndex: options.count - 1,
                  })
                : null,
        measureElement,
        scrollToIndex,
    })
)
