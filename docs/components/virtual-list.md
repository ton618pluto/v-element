---
title: VirtualList | V-Element
description: VirtualList component documentation
---

# VirtualList

Render large collections efficiently with fixed-size and dynamic-size virtualization.

## Fixed Size

Use `sizing.mode = 'fixed'` when every item shares the same height.

<preview path="../demo/VirtualList/Fixed.vue" title="Fixed Size" description="Render long lists with predictable row height"></preview>

## Dynamic Size

Use `sizing.mode = 'dynamic'` together with an estimated size and bind `measureRef` to the element that represents the item height.

<preview path="../demo/VirtualList/Dynamic.vue" title="Dynamic Size" description="Measure items at runtime when row heights vary"></preview>

## Remote Append

Use `hasMoreAfter`, `loadingAfter`, `preloadAfter`, and `load-more-after` to cooperate with backend-driven infinite loading.

<preview path="../demo/VirtualList/RemoteAppend.vue" title="Remote Append" description="Load the next page before the user hits the hard bottom"></preview>

## Prepend History

Use `hasMoreBefore`, `loadingBefore`, `preloadBefore`, and `preserveScrollOnPrepend` to load older records above the current viewport.

<preview path="../demo/VirtualList/PrependHistory.vue" title="Prepend History" description="Load previous pages while preserving the current viewport"></preview>

## VirtualList Attributes

| Name | Description | Type | Default |
| --- | --- | --- | --- |
| items | Data source | `any[]` | `[]` |
| height | Viewport height | `number \| string` | required |
| itemKey | Stable item identity | `string \| ((item, index) => string \| number)` | required |
| sizing | Sizing strategy | `{ mode: 'fixed', itemSize: number } \| { mode: 'dynamic', estimateSize: number \| ((item, index) => number), observeResize?: boolean }` | required |
| overscan | Extra rendered items before and after the visible range | `number` | `5` |
| disabled | Disable scroll-driven range updates | `boolean` | `false` |
| preserveScrollOnPrepend | Preserve viewport position when items are inserted above the current range | `boolean` | `false` |
| hasMoreAfter | Whether more data exists after the current range | `boolean` | `false` |
| hasMoreBefore | Whether more data exists before the current range | `boolean` | `false` |
| loadingAfter | Whether the parent is currently loading the next page | `boolean` | `false` |
| loadingBefore | Whether the parent is currently loading the previous page | `boolean` | `false` |
| preloadAfter | How many items away from the end to trigger a forward load opportunity | `number` | `0` |
| preloadBefore | How many items away from the start to trigger a backward load opportunity | `number` | `0` |
| loadingAfterSize | Reserved layout height for the forward loading slot | `number` | `56` |
| loadingBeforeSize | Reserved layout height for the backward loading slot | `number` | `56` |

## VirtualList Events

| Name | Description | Parameters |
| --- | --- | --- |
| scroll | Fires when scroll state changes | `({ scrollOffset, isScrolling }) => void` |
| range-change | Fires when the visible or overscanned range changes | `({ startIndex, endIndex, overscannedStartIndex, overscannedEndIndex, visibleItems }) => void` |
| item-resize | Fires when a dynamic item is measured | `({ key, index, size }) => void` |
| reach-start | Fires when the overscanned range approaches the configured start threshold | `() => void` |
| reach-end | Fires when the overscanned range approaches the configured end threshold | `() => void` |
| load-more-before | Fires when the list reaches the configured before-boundary threshold and loading is allowed | `() => void` |
| load-more-after | Fires when the list reaches the configured after-boundary threshold and loading is allowed | `() => void` |

## VirtualList Slots

| Name | Description |
| --- | --- |
| default | Item renderer. Receives `{ item, index, measureRef, size, isVisible }` |
| empty | Empty state renderer |
| loading-before | Content rendered inside the list before the virtualized items while previous-page loading is active |
| loading-after | Content rendered inside the list after the virtualized items while next-page loading is active |

## Exposes

| Name | Description |
| --- | --- |
| scrollTo | Scroll to a specific offset |
| scrollToIndex | Scroll to a specific item index |
| scrollToKey | Scroll to a specific loaded item by key |
| getScrollOffset | Read the current scroll offset |
| getVisibleRange | Read the current visible range |
| measure | Re-measure visible dynamic items |
| reset | Clear all dynamic size cache |
| resetAfterIndex | Clear dynamic size cache from a given index onward |
