import type { CSSProperties, VNode } from 'vue'

export type VirtualListKey = string | number

export type VirtualListItemKey<T = Record<string, any>> =
  | keyof T
  | ((item: T, index: number) => VirtualListKey)

export interface VirtualListFixedSizing {
  mode: 'fixed'
  itemSize: number
}

export interface VirtualListDynamicSizing<T = Record<string, any>> {
  mode: 'dynamic'
  estimateSize: number | ((item: T, index: number) => number)
  observeResize?: boolean
}

export type VirtualListSizing<T = Record<string, any>> =
  | VirtualListFixedSizing
  | VirtualListDynamicSizing<T>

export interface VirtualListProps<T = Record<string, any>> {
  items: T[]
  height: number | string
  itemKey: VirtualListItemKey<T>
  sizing: VirtualListSizing<T>
  overscan?: number
  disabled?: boolean
  preserveScrollOnPrepend?: boolean
  hasMoreAfter?: boolean
  hasMoreBefore?: boolean
  loadingAfter?: boolean
  loadingBefore?: boolean
  preloadAfter?: number
  preloadBefore?: number
  loadingAfterSize?: number
  loadingBeforeSize?: number
  itemClass?: string
  itemStyle?: CSSProperties | ((item: T, index: number) => CSSProperties | undefined)
}

export interface VirtualListScrollPayload {
  scrollOffset: number
  isScrolling: boolean
}

export interface VirtualListRangePayload<T = Record<string, any>> {
  startIndex: number
  endIndex: number
  overscannedStartIndex: number
  overscannedEndIndex: number
  visibleItems: T[]
}

export interface VirtualListItemResizePayload {
  key: VirtualListKey
  index: number
  size: number
}

export interface VirtualListEmits<T = Record<string, any>> {
  (e: 'scroll', payload: VirtualListScrollPayload): void
  (e: 'range-change', payload: VirtualListRangePayload<T>): void
  (e: 'item-resize', payload: VirtualListItemResizePayload): void
  (e: 'reach-start'): void
  (e: 'reach-end'): void
  (e: 'load-more-before'): void
  (e: 'load-more-after'): void
}

export type VirtualListMeasureRef = (element: Element | { $el?: Element } | null) => void

export interface VirtualListSlotProps<T = Record<string, any>> {
  item: T
  index: number
  measureRef: VirtualListMeasureRef
  size: number
  isVisible: boolean
}

export interface VirtualListExposed {
  scrollTo(offset: number): void
  scrollToIndex(index: number, align?: 'start' | 'center' | 'end' | 'auto'): void
  scrollToKey(key: VirtualListKey, align?: 'start' | 'center' | 'end' | 'auto'): boolean
  getScrollOffset(): number
  getVisibleRange(): {
    startIndex: number
    endIndex: number
  }
  measure(): void
  reset(): void
  resetAfterIndex(index?: number): void
}

export interface VirtualListSlots<T = Record<string, any>> {
  default?: (props: VirtualListSlotProps<T>) => VNode[]
  empty?: () => VNode[]
  'loading-before'?: () => VNode[]
  'loading-after'?: () => VNode[]
}
