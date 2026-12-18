<template>
  <div
    ref="viewportRef"
    class="vk-virtual-list"
    :style="viewportStyle"
    @scroll="handleScroll"
  >
    <div v-if="!items.length" class="vk-virtual-list__empty">
      <slot name="empty">No data</slot>
    </div>
    <div
      v-else
      class="vk-virtual-list__inner"
      :style="{ height: `${totalSize}px` }"
    >
      <div
        v-if="showLoadingBefore"
        class="vk-virtual-list__loading vk-virtual-list__loading--before"
        :style="{
          height: `${beforeLoadingSize}px`,
          transform: 'translateY(0px)'
        }"
      >
        <slot name="loading-before" />
      </div>
      <div
        v-for="virtualItem in virtualItems"
        :key="virtualItem.key"
        class="vk-virtual-list__item"
        :class="itemClass"
        :style="getVirtualItemStyle(virtualItem)"
      >
        <slot
          :item="virtualItem.item"
          :index="virtualItem.index"
          :measureRef="virtualItem.measureRef"
          :size="virtualItem.size"
          :isVisible="true"
        >
          {{ virtualItem.item }}
        </slot>
      </div>
      <div
        v-if="showLoadingAfter"
        class="vk-virtual-list__loading vk-virtual-list__loading--after"
        :style="{
          height: `${afterLoadingSize}px`,
          transform: `translateY(${afterLoadingOffset}px)`
        }"
      >
        <slot name="loading-after" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  type Slot,
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  useSlots,
  watch
} from 'vue'
import type {
  VirtualListDynamicSizing,
  VirtualListEmits,
  VirtualListExposed,
  VirtualListKey,
  VirtualListProps,
  VirtualListRangePayload,
  VirtualListScrollPayload,
  VirtualListSizing
} from './types'

defineOptions({
  name: 'VkVirtualList'
})

const props = withDefaults(defineProps<VirtualListProps>(), {
  overscan: 5,
  disabled: false,
  preserveScrollOnPrepend: false,
  hasMoreAfter: false,
  hasMoreBefore: false,
  loadingAfter: false,
  loadingBefore: false,
  preloadAfter: 0,
  preloadBefore: 0,
  loadingAfterSize: 56,
  loadingBeforeSize: 56
})

defineSlots<{
  default?: (props: {
    item: Record<string, any>
    index: number
    measureRef: (element: Element | { $el?: Element } | null) => void
    size: number
    isVisible: boolean
  }) => any
  empty?: () => any
  'loading-before'?: () => any
  'loading-after'?: () => any
}>()

const slots = useSlots() as Record<string, Slot | undefined>
const emit = defineEmits<VirtualListEmits>()

type AnchorSnapshot = {
  key: VirtualListKey
  intraOffset: number
}

type VirtualItem = {
  key: VirtualListKey
  item: Record<string, any>
  index: number
  offset: number
  size: number
  measureRef: (element: Element | { $el?: Element } | null) => void
}

const viewportRef = ref<HTMLDivElement | null>(null)
const scrollOffset = ref(0)
const viewportSize = ref(0)
const isScrolling = ref(false)
const sizeMap = ref(new Map<VirtualListKey, number>())
const elementMap = new Map<VirtualListKey, HTMLElement>()
const resizeObserver = shallowRef<ResizeObserver | null>(null)
const viewportResizeObserver = shallowRef<ResizeObserver | null>(null)
const beforeBoundaryArmed = ref(true)
const afterBoundaryArmed = ref(true)
const previousKeys = ref<VirtualListKey[]>([])
const currentAnchorSnapshot = ref<AnchorSnapshot | null>(null)
let scrollEndTimer: ReturnType<typeof setTimeout> | null = null
let scrollRaf: number | null = null
let latestScrollOffset = 0
let pendingAnchorCorrection = false

const itemIndexByKey = computed(() => {
  const map = new Map<VirtualListKey, number>()
  props.items.forEach((item, index) => {
    map.set(resolveItemKey(item as Record<string, any>, index), index)
  })
  return map
})

const isFixedSizing = computed(() => props.sizing.mode === 'fixed')
const dynamicSizing = computed(() => {
  return props.sizing.mode === 'dynamic' ? props.sizing as VirtualListDynamicSizing : null
})

const showLoadingBefore = computed<boolean>(() => props.loadingBefore && Boolean(slots['loading-before']))
const showLoadingAfter = computed<boolean>(() => props.loadingAfter && Boolean(slots['loading-after']))
const beforeLoadingSize = computed<number>(() => showLoadingBefore.value ? props.loadingBeforeSize : 0)
const afterLoadingSize = computed<number>(() => showLoadingAfter.value ? props.loadingAfterSize : 0)

const viewportStyle = computed(() => ({
  height: normalizeSize(props.height)
}))

const baseSizes = computed(() => props.items.map((item, index) => getSizeAt(index, item as Record<string, any>)))

const baseOffsets = computed(() => {
  const result: number[] = new Array(props.items.length)
  let currentOffset = 0
  for (let index = 0; index < props.items.length; index++) {
    result[index] = currentOffset
    currentOffset += baseSizes.value[index] ?? 0
  }
  return result
})

const itemOffsets = computed(() => baseOffsets.value.map(offset => offset + beforeLoadingSize.value))

const itemsTotalSize = computed(() => {
  if (!props.items.length) return 0
  const lastIndex = props.items.length - 1
  return baseOffsets.value[lastIndex] + baseSizes.value[lastIndex]
})

const totalSize = computed(() => beforeLoadingSize.value + itemsTotalSize.value + afterLoadingSize.value)
const afterLoadingOffset = computed(() => beforeLoadingSize.value + itemsTotalSize.value)

const visibleRange = computed(() => {
  if (!props.items.length) {
    return {
      startIndex: 0,
      endIndex: -1,
      overscannedStartIndex: 0,
      overscannedEndIndex: -1
    }
  }

  const adjustedStart = Math.max(scrollOffset.value - beforeLoadingSize.value, 0)
  const adjustedEnd = Math.max(scrollOffset.value + getViewportSize() - beforeLoadingSize.value, 0)

  const baseStart = findStartIndex(adjustedStart)
  const baseEnd = findEndIndex(adjustedEnd)
  const overscan = Math.max(props.overscan, 0)

  return {
    startIndex: baseStart,
    endIndex: baseEnd,
    overscannedStartIndex: Math.max(0, baseStart - overscan),
    overscannedEndIndex: Math.min(props.items.length - 1, baseEnd + overscan)
  }
})

const virtualItems = computed<VirtualItem[]>(() => {
  const { overscannedStartIndex, overscannedEndIndex } = visibleRange.value
  if (overscannedEndIndex < overscannedStartIndex) return []

  const list: VirtualItem[] = []
  for (let index = overscannedStartIndex; index <= overscannedEndIndex; index++) {
    const item = props.items[index] as Record<string, any>
    const key = resolveItemKey(item, index)
    list.push({
      key,
      item,
      index,
      offset: itemOffsets.value[index] ?? beforeLoadingSize.value,
      size: baseSizes.value[index] ?? 0,
      measureRef: (element) => setMeasuredElement(key, index, element)
    })
  }
  return list
})

const isNearBeforeBoundary = computed(() => {
  if (!props.items.length) return false
  return visibleRange.value.overscannedStartIndex <= Math.max(props.preloadBefore, 0)
})

const isNearAfterBoundary = computed(() => {
  if (!props.items.length) return false
  return visibleRange.value.overscannedEndIndex >= props.items.length - 1 - Math.max(props.preloadAfter, 0)
})

watch(
  () => visibleRange.value,
  (range) => {
    emitRangeChange(range)
    evaluateBoundaryTriggers()
  },
  { immediate: true, deep: true }
)

watch(
  () => props.items,
  (nextItems) => {
    const nextKeys = nextItems.map((item, index) => resolveItemKey(item as Record<string, any>, index))
    const anchor = props.preserveScrollOnPrepend && previousKeys.value.length && isPrepended(previousKeys.value, nextKeys)
      ? currentAnchorSnapshot.value
      : null

    if (anchor) {
      nextTick(() => {
        restoreAnchor(anchor)
      })
    }

    previousKeys.value = nextKeys
    beforeBoundaryArmed.value = true
    afterBoundaryArmed.value = true
  },
  { immediate: true, deep: false }
)

watch(
  () => [props.loadingBefore, props.loadingAfter, props.hasMoreBefore, props.hasMoreAfter],
  ([loadingBefore, loadingAfter]) => {
    if (!loadingBefore) beforeBoundaryArmed.value = true
    if (!loadingAfter) afterBoundaryArmed.value = true
    evaluateBoundaryTriggers()
  }
)

watch(
  () => props.sizing,
  () => {
    if (isFixedSizing.value) {
      disconnectMeasuredElements()
    } else {
      nextTick(() => {
        observeRenderedElements()
      })
    }
  },
  { deep: true, immediate: true }
)

onMounted(() => {
  viewportSize.value = getViewportSize()
  initResizeObservers()
  nextTick(() => {
    observeRenderedElements()
    refreshAnchorSnapshot()
    emitRangeChange(visibleRange.value)
    evaluateBoundaryTriggers()
  })
})

onBeforeUnmount(() => {
  disconnectMeasuredElements()
  resizeObserver.value?.disconnect()
  viewportResizeObserver.value?.disconnect()
  if (scrollEndTimer) {
    clearTimeout(scrollEndTimer)
  }
  if (scrollRaf !== null) {
    cancelAnimationFrame(scrollRaf)
  }
})

function normalizeSize(value: number | string) {
  return typeof value === 'number' ? `${value}px` : value
}

function resolveItemKey(item: Record<string, any>, index: number) {
  if (typeof props.itemKey === 'function') {
    return props.itemKey(item, index)
  }
  return item[props.itemKey]
}

function getEstimateSize(item: Record<string, any>, index: number) {
  const sizing = dynamicSizing.value
  if (!sizing) return 0
  return typeof sizing.estimateSize === 'function'
    ? sizing.estimateSize(item, index)
    : sizing.estimateSize
}

function getSizeAt(index: number, item: Record<string, any>) {
  if (isFixedSizing.value) {
    return (props.sizing as Extract<VirtualListSizing, { mode: 'fixed' }>).itemSize
  }

  const key = resolveItemKey(item, index)
  return sizeMap.value.get(key) ?? getEstimateSize(item, index)
}

function getViewportSize() {
  if (viewportRef.value?.clientHeight) return viewportRef.value.clientHeight
  if (typeof props.height === 'number') return props.height
  const parsed = Number.parseFloat(props.height)
  return Number.isFinite(parsed) ? parsed : 0
}

function clampScrollOffset(offset: number) {
  const maxOffset = Math.max(totalSize.value - getViewportSize(), 0)
  return Math.min(Math.max(offset, 0), maxOffset)
}

function findStartIndex(targetOffset: number) {
  if (!props.items.length) return 0

  if (isFixedSizing.value) {
    const size = (props.sizing as Extract<VirtualListSizing, { mode: 'fixed' }>).itemSize
    return Math.max(0, Math.min(props.items.length - 1, Math.floor(targetOffset / size)))
  }

  return binarySearchOffset(targetOffset)
}

function findEndIndex(targetOffset: number) {
  if (!props.items.length) return -1

  if (isFixedSizing.value) {
    const size = (props.sizing as Extract<VirtualListSizing, { mode: 'fixed' }>).itemSize
    const rawIndex = Math.ceil(targetOffset / size) - 1
    return Math.max(0, Math.min(props.items.length - 1, rawIndex))
  }

  return binarySearchOffset(Math.max(targetOffset - 1, 0))
}

function binarySearchOffset(targetOffset: number) {
  let low = 0
  let high = props.items.length - 1
  let answer = 0

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const start = baseOffsets.value[mid]
    const end = start + baseSizes.value[mid]

    if (targetOffset < start) {
      high = mid - 1
      continue
    }

    if (targetOffset >= end) {
      answer = mid
      low = mid + 1
      continue
    }

    return mid
  }

  return Math.min(answer, props.items.length - 1)
}

function getVirtualItemStyle(virtualItem: VirtualItem) {
  const customStyle = typeof props.itemStyle === 'function'
    ? props.itemStyle(virtualItem.item, virtualItem.index)
    : props.itemStyle

  return [
    {
      transform: `translateY(${virtualItem.offset}px)`
    },
    customStyle
  ]
}

function handleScroll(event: Event) {
  if (props.disabled) return

  const target = event.target as HTMLDivElement
  latestScrollOffset = target.scrollTop
  scheduleScrollEnd()

  if (scrollRaf !== null) return

  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null
    scrollOffset.value = latestScrollOffset
    viewportSize.value = getViewportSize()
    refreshAnchorSnapshot()
    emitScroll(true)
    evaluateBoundaryTriggers()
  })
}

function emitScroll(active: boolean) {
  isScrolling.value = active
  const payload: VirtualListScrollPayload = {
    scrollOffset: scrollOffset.value,
    isScrolling: active
  }
  emit('scroll', payload)
}

function emitRangeChange(range = visibleRange.value) {
  const payload: VirtualListRangePayload = {
    startIndex: range.startIndex,
    endIndex: range.endIndex,
    overscannedStartIndex: range.overscannedStartIndex,
    overscannedEndIndex: range.overscannedEndIndex,
    visibleItems: range.endIndex >= range.startIndex
      ? props.items.slice(range.startIndex, range.endIndex + 1)
      : []
  }
  emit('range-change', payload)
}

function evaluateBoundaryTriggers() {
  if (!props.items.length) return

  if (isNearBeforeBoundary.value) {
    emit('reach-start')
    if (beforeBoundaryArmed.value && props.hasMoreBefore && !props.loadingBefore) {
      beforeBoundaryArmed.value = false
      emit('load-more-before')
    }
  } else {
    beforeBoundaryArmed.value = true
  }

  if (isNearAfterBoundary.value) {
    emit('reach-end')
    if (afterBoundaryArmed.value && props.hasMoreAfter && !props.loadingAfter) {
      afterBoundaryArmed.value = false
      emit('load-more-after')
    }
  } else {
    afterBoundaryArmed.value = true
  }
}

function scheduleScrollEnd() {
  if (scrollEndTimer) {
    clearTimeout(scrollEndTimer)
  }

  scrollEndTimer = setTimeout(() => {
    emitScroll(false)
  }, 120)
}

function scrollTo(offset: number) {
  const viewport = viewportRef.value
  if (!viewport) return

  const nextOffset = clampScrollOffset(offset)
  viewport.scrollTop = nextOffset
  scrollOffset.value = nextOffset
  refreshAnchorSnapshot()
  emitScroll(false)
}

function scrollToIndex(index: number, align: 'start' | 'center' | 'end' | 'auto' = 'auto') {
  if (!props.items.length) return
  const clampedIndex = Math.max(0, Math.min(props.items.length - 1, index))
  const itemOffset = itemOffsets.value[clampedIndex] ?? beforeLoadingSize.value
  const itemSize = baseSizes.value[clampedIndex] ?? 0
  const viewport = getViewportSize()
  const currentStart = scrollOffset.value
  const currentEnd = currentStart + viewport
  const itemEnd = itemOffset + itemSize

  let nextOffset = itemOffset

  if (align === 'center') {
    nextOffset = itemOffset - (viewport - itemSize) / 2
  } else if (align === 'end') {
    nextOffset = itemEnd - viewport
  } else if (align === 'auto') {
    if (itemOffset >= currentStart && itemEnd <= currentEnd) {
      nextOffset = currentStart
    } else if (itemOffset < currentStart) {
      nextOffset = itemOffset
    } else {
      nextOffset = itemEnd - viewport
    }
  }

  scrollTo(nextOffset)
}

function scrollToKey(key: VirtualListKey, align: 'start' | 'center' | 'end' | 'auto' = 'auto') {
  const index = itemIndexByKey.value.get(key)
  if (index == null) return false
  scrollToIndex(index, align)
  return true
}

function getAnchorSnapshot(): AnchorSnapshot | null {
  const startIndex = visibleRange.value.startIndex
  if (startIndex < 0 || startIndex >= props.items.length) return null

  const item = props.items[startIndex] as Record<string, any>
  return {
    key: resolveItemKey(item, startIndex),
    intraOffset: scrollOffset.value - (itemOffsets.value[startIndex] ?? beforeLoadingSize.value)
  }
}

function refreshAnchorSnapshot() {
  currentAnchorSnapshot.value = getAnchorSnapshot()
}

function restoreAnchor(snapshot: AnchorSnapshot) {
  const nextIndex = itemIndexByKey.value.get(snapshot.key)
  if (nextIndex == null) return
  const nextOffset = (itemOffsets.value[nextIndex] ?? beforeLoadingSize.value) + snapshot.intraOffset
  scrollTo(nextOffset)
}

function setMeasuredElement(
  key: VirtualListKey,
  index: number,
  element: Element | { $el?: Element } | null
) {
  if (isFixedSizing.value) return

  const normalizedElement = normalizeElement(element)
  const previousElement = elementMap.get(key)

  if (!normalizedElement) {
    if (previousElement && resizeObserver.value) {
      resizeObserver.value.unobserve(previousElement)
    }
    elementMap.delete(key)
    return
  }

  if (previousElement && previousElement !== normalizedElement && resizeObserver.value) {
    resizeObserver.value.unobserve(previousElement)
  }

  elementMap.set(key, normalizedElement)
  measureElement(key, index, normalizedElement)

  if (dynamicSizing.value?.observeResize !== false && resizeObserver.value) {
    resizeObserver.value.observe(normalizedElement)
  }
}

function normalizeElement(element: Element | { $el?: Element } | null) {
  if (!element) return null
  if (element instanceof HTMLElement) return element
  if ('$el' in element && element.$el instanceof HTMLElement) return element.$el
  return null
}

function measureElement(key: VirtualListKey, index: number, element: HTMLElement) {
  const rect = element.getBoundingClientRect()
  const size = rect.height || element.offsetHeight
  if (!size) return
  updateMeasuredSize(key, index, size)
}

function updateMeasuredSize(key: VirtualListKey, index: number, nextSize: number) {
  const previousSize = sizeMap.value.get(key)
  if (previousSize === nextSize) return

  const anchor = !pendingAnchorCorrection && index < visibleRange.value.startIndex
    ? getAnchorSnapshot()
    : null

  const nextMap = new Map(sizeMap.value)
  nextMap.set(key, nextSize)
  sizeMap.value = nextMap
  emit('item-resize', { key, index, size: nextSize })

  if (anchor) {
    pendingAnchorCorrection = true
    nextTick(() => {
      restoreAnchor(anchor)
      pendingAnchorCorrection = false
    })
  }
}

function observeRenderedElements() {
  if (isFixedSizing.value) return

  elementMap.forEach((element, key) => {
    const index = itemIndexByKey.value.get(key)
    if (index == null) return
    measureElement(key, index, element)
    if (dynamicSizing.value?.observeResize !== false && resizeObserver.value) {
      resizeObserver.value.observe(element)
    }
  })
}

function disconnectMeasuredElements() {
  if (!resizeObserver.value) return
  elementMap.forEach((element) => {
    resizeObserver.value?.unobserve(element)
  })
}

function reset() {
  sizeMap.value = new Map()
  nextTick(() => {
    observeRenderedElements()
  })
}

function resetAfterIndex(index = 0) {
  if (index <= 0) {
    reset()
    return
  }

  const nextMap = new Map(sizeMap.value)
  for (let currentIndex = index; currentIndex < props.items.length; currentIndex++) {
    const key = resolveItemKey(props.items[currentIndex] as Record<string, any>, currentIndex)
    nextMap.delete(key)
  }
  sizeMap.value = nextMap
  nextTick(() => {
    observeRenderedElements()
  })
}

function measure() {
  observeRenderedElements()
}

function initResizeObservers() {
  if (typeof ResizeObserver === 'undefined') return

  resizeObserver.value = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      const keyEntry = [...elementMap.entries()].find(([, element]) => element === entry.target)
      if (!keyEntry) return
      const [key, element] = keyEntry
      const index = itemIndexByKey.value.get(key)
      if (index == null) return
      measureElement(key, index, element)
    })
  })

  viewportResizeObserver.value = new ResizeObserver(() => {
    viewportSize.value = getViewportSize()
    if (!isFixedSizing.value) {
      measure()
    }
  })

  if (viewportRef.value) {
    viewportResizeObserver.value.observe(viewportRef.value)
  }
}

function isPrepended(previous: VirtualListKey[], next: VirtualListKey[]) {
  if (next.length <= previous.length) return false
  const firstPrevKey = previous[0]
  const nextStartIndex = next.indexOf(firstPrevKey)
  if (nextStartIndex <= 0) return false
  return previous.every((key, index) => next[nextStartIndex + index] === key)
}

defineExpose<VirtualListExposed>({
  scrollTo,
  scrollToIndex,
  scrollToKey,
  getScrollOffset: () => scrollOffset.value,
  getVisibleRange: () => ({
    startIndex: visibleRange.value.startIndex,
    endIndex: visibleRange.value.endIndex
  }),
  measure,
  reset,
  resetAfterIndex
})
</script>
