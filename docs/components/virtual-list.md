---
title: VirtualList | V-Element
description: VirtualList 组件文档
---

# VirtualList 虚拟列表

用于高效渲染大体量列表数据，只在视口附近渲染少量列表项，支持定高、动态高度以及与后端分页协作的异步加载场景。

## 定高列表

当每一项高度固定且可提前确定时，使用 `sizing.mode = 'fixed'`。这种模式直接通过 `itemSize` 计算可视区范围，不需要运行时测量，接入成本最低。
这个示例额外展示了视口高度、单项高度、缓冲区数量和总数据量，方便直接观察“只渲染视口附近少量项目”的效果。

<preview path="../demo/VirtualList/Fixed.vue" title="定高列表" description="适合行高固定的长列表，示例数据收敛到约 40 条"></preview>

## 动态高度列表

当列表项高度不一致，或者渲染后还可能继续变化时，使用 `sizing.mode = 'dynamic'`。此时需要提供 `estimateSize`，并把 `measureRef` 绑定到真正代表 item 高度的 DOM 元素上。
这个示例会展示估算高度、缓冲区数量和数据总量，便于对照动态测量前后的滚动体验。

<preview path="../demo/VirtualList/Dynamic.vue" title="动态高度列表" description="适合卡片高度不一致的场景，通过 measureRef 在运行时测量高度"></preview>

## 向下追加分页

当数据由后端分页提供，并且需要在接近底部时自动加载下一页，可以配合 `hasMoreAfter`、`loadingAfter`、`preloadAfter` 和 `load-more-after` 使用。组件只负责触发加载时机，真正的请求和数据拼接由父组件处理。
示例中会明确标出视口高度、每页条数、底部预取阈值和 2 秒异步延迟，方便观察 `load-more-after` 触发时机。

<preview path="../demo/VirtualList/RemoteAppend.vue" title="向下追加分页" description="在接近底部时触发下一页加载，演示父组件如何持续追加数据"></preview>

## 向上加载历史记录

当列表需要在顶部继续加载更早的数据时，可以使用 `hasMoreBefore`、`loadingBefore`、`preloadBefore` 和 `preserveScrollOnPrepend`。开启 `preserveScrollOnPrepend` 后，向上插入新数据时会尽量保持当前视口稳定。
示例中会展示估算高度、顶部预取阈值、每次向前加载条数和当前总量，便于观察 prepend 后的视口保持效果。

<preview path="../demo/VirtualList/PrependHistory.vue" title="向上加载历史记录" description="接近顶部时加载更早数据，并尽量保持当前可视内容不跳动"></preview>

## 基础说明

- `VirtualList` 接收的是父组件当前已经持有的 `items`，但不会全量渲染，而是只渲染可视区域和缓冲区附近的少量项目。
- 如果是异步分页场景，组件会通过 `load-more-after` 或 `load-more-before` 发出“可以加载更多”的信号，请求、缓存、拼接或淘汰数据都由父组件决定。
- 文档示例中的数据量控制在约 40 条，目的是突出用法和行为，不是做性能压测。

## VirtualList 属性

| 名称 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 列表数据源 | `any[]` | `[]` |
| height | 滚动容器高度 | `number \| string` | 必填 |
| itemKey | 列表项稳定标识，建议使用业务主键 | `string \| ((item, index) => string \| number)` | 必填 |
| sizing | 虚拟化尺寸策略，支持定高和动态高度两种模式 | `{ mode: 'fixed', itemSize: number } \| { mode: 'dynamic', estimateSize: number \| ((item, index) => number), observeResize?: boolean }` | 必填 |
| overscan | 额外渲染到视口前后两侧的缓冲项数量 | `number` | `5` |
| disabled | 是否禁用滚动驱动的虚拟范围更新 | `boolean` | `false` |
| preserveScrollOnPrepend | 向顶部插入数据时，是否尽量保持当前视口位置稳定 | `boolean` | `false` |
| hasMoreAfter | 当前列表尾部后方是否还有更多数据 | `boolean` | `false` |
| hasMoreBefore | 当前列表头部前方是否还有更多数据 | `boolean` | `false` |
| loadingAfter | 父组件是否正在加载下一页数据 | `boolean` | `false` |
| loadingBefore | 父组件是否正在加载上一页或更早的数据 | `boolean` | `false` |
| preloadAfter | 距离底部还有多少项时，提前触发向后加载机会 | `number` | `0` |
| preloadBefore | 距离顶部还有多少项时，提前触发向前加载机会 | `number` | `0` |
| loadingAfterSize | 底部 loading 插槽预留高度 | `number` | `56` |
| loadingBeforeSize | 顶部 loading 插槽预留高度 | `number` | `56` |

## VirtualList 事件

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| scroll | 滚动状态变化时触发 | `({ scrollOffset, isScrolling }) => void` |
| range-change | 可视区范围或缓冲区范围变化时触发 | `({ startIndex, endIndex, overscannedStartIndex, overscannedEndIndex, visibleItems }) => void` |
| item-resize | 动态高度项完成测量时触发 | `({ key, index, size }) => void` |
| reach-start | 渲染范围接近顶部阈值时触发 | `() => void` |
| reach-end | 渲染范围接近底部阈值时触发 | `() => void` |
| load-more-before | 接近顶部且允许继续加载时触发，用于通知父组件获取更早数据 | `() => void` |
| load-more-after | 接近底部且允许继续加载时触发，用于通知父组件获取下一页数据 | `() => void` |

## VirtualList 插槽

| 名称 | 说明 |
| --- | --- |
| default | 列表项渲染插槽，可获取 `{ item, index, measureRef, size, isVisible }` |
| empty | 空数据状态插槽 |
| loading-before | 顶部异步加载时显示的内容，渲染在虚拟列表内容之前 |
| loading-after | 底部异步加载时显示的内容，渲染在虚拟列表内容之后 |

## Exposes

| 名称 | 说明 |
| --- | --- |
| scrollTo | 滚动到指定偏移量 |
| scrollToIndex | 滚动到指定索引位置 |
| scrollToKey | 按稳定 key 滚动到某个已加载项目 |
| getScrollOffset | 获取当前滚动偏移量 |
| getVisibleRange | 获取当前可视区范围 |
| measure | 重新测量当前可见的动态高度项 |
| reset | 清空动态高度缓存并重新测量 |
| resetAfterIndex | 从指定索引开始清空动态高度缓存 |
