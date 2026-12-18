## Context

当前 `VirtualList` 组件已经具备固定高度、动态高度、向下分页追加、向上加载历史记录等能力，`openspec/specs/virtual-list/spec.md` 也覆盖了这些对外行为要求。但文档页 `docs/components/virtual-list.md` 仍保留较多英文模板式文案，示例标题和描述也没有完全按中文组件站点的阅读习惯组织，导致组件能力虽然齐全，说明层却不够统一。

另外，`docs/demo/VirtualList` 中的示例主要用于帮助使用者快速理解“什么时候该用哪种模式”，并不是性能压测页面。当前示例数据过长会把读者注意力拉向长列表本身，而不是 props、事件、插槽和异步协作方式。因此这次设计聚焦于文档表达和演示规模，不触碰组件源码能力。

## Goals / Non-Goals

**Goals:**

- 将 `VirtualList` 文档页的用户可见说明统一为中文，包括章节标题、示例说明、属性表、事件表、插槽表和暴露方法说明。
- 让 fixed、dynamic、远程追加、向上加载历史记录四类示例的标题和描述与组件能力一一对应，减少模板式英文表述。
- 将各示例的数据规模收敛到约 40 条，保证文档页可滚动、可观察虚拟化效果，但不会因数据过长影响浏览体验。
- 保持文档说明与既有 `virtual-list` capability 一致，不引入未实现或未公开承诺的新 API。

**Non-Goals:**

- 不修改 `VirtualList` 组件源码、滚动行为、分页触发机制或测量逻辑。
- 不重写 `docs/virtual-list-implementation.html` 这类偏原理讲解的长文页面。
- 不顺带统一其他组件文档的中英文风格。
- 不把这次文档优化扩展成新的站点信息架构调整。

## Decisions

### Decision: 以现有 `virtual-list` capability 为边界更新文档要求

这次变更不新建文档专用 capability，而是将文档表现要求纳入现有 `virtual-list` capability 的对外规范。

Rationale:

- 本次改动围绕现有组件能力的公开说明，不涉及新组件或新运行时行为。
- 文档内容需要和现有 capability 的 props、events、slots、exposes 保持一一对应，放在已有 capability 下更容易维护一致性。

Alternatives considered:

- 新建 `virtual-list-docs` capability：会把“组件能力”和“能力说明”拆成两份规范，后续容易漂移。
- 仅改文档不改 spec：短期可行，但无法在 OpenSpec 中留下对文档要求的正式约束。

### Decision: 文档页以“使用说明”为主，不混入大段实现原理

`docs/components/virtual-list.md` 继续承担组件使用文档角色，重点说明适用场景、关键 props 和异步分页协作方式，而不是复制实现长文中的内部算法细节。

Rationale:

- 组件库文档的主要读者首先关心“怎么接入”和“该用哪个模式”。
- 将使用说明和实现原理混写会让页面过长，也会和独立原理页面形成重复。

Alternatives considered:

- 在组件页内补入大量原理分析：信息更全，但会削弱 API 文档的检索效率。
- 只保留 API 表格，不补示例上下文：过于简略，无法帮助使用者理解 fixed、dynamic、async 的选择边界。

### Decision: 示例数据量统一收敛到约 40 条

固定高度、动态高度和异步分页示例使用接近 40 条的数据规模；若是异步分页示例，则以初始数量加分页增量的方式，让最终可见数据规模保持在文档演示友好的范围内。

Rationale:

- 40 条左右足以产生真实滚动和虚拟化效果。
- 文档页中的 demo 需要快速验证行为，而不是展示海量数据。
- 更短的数据源更容易让读者观察分页追加、历史预加载和 loading 插槽。

Alternatives considered:

- 保持上百条示例：虚拟化效果更明显，但文档阅读成本偏高。
- 缩到十几条：不一定能稳定体现滚动、overscan 和分页触发行为。

### Decision: 中文化不仅改正文，也同步改示例标题和描述

文档中文化不只改页面正文，还要同步覆盖 `<preview>` 的 `title` 和 `description`，保证目录块、示例卡片和正文语言一致。

Rationale:

- 如果只改正文，预览卡片仍显示英文，会继续造成风格割裂。
- 组件文档的第一视觉入口通常就是示例标题和描述。

Alternatives considered:

- 只改正文，保留英文 preview 文案：实现最省，但用户感知上仍像未完成的模板页。

## Risks / Trade-offs

- [文档文案与真实行为不一致] → 所有中文说明以 `openspec/specs/virtual-list/spec.md` 和现有源码公开 API 为准，不在文档中新增未实现承诺。
- [示例数据缩短后虚拟化效果不明显] → 保持约 40 条并结合固定高度容器，确保仍需要滚动才能观察行为。
- [异步示例缩短后无法体现分页协作] → 通过控制初始条数、每页增量和 loading 文案，确保仍能触发 `load-more-after` 与 `load-more-before`。
- [中英文混用残留] → 修改时同时检查章节标题、段落说明、表格描述和 preview 元信息，不只改一处正文。
