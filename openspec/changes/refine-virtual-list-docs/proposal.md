## Why

当前 `VirtualList` 文档页仍保留英文模板式说明，和站点内其他中文组件文档风格不一致；同时示例数据偏长，会分散读者对组件用法本身的注意力。现在需要收敛文档语言和演示规模，让组件库使用者更快理解 `VirtualList` 的使用方式与异步加载场景。

## What Changes

- 将 `docs/components/virtual-list.md` 中面向使用者的章节标题、示例说明、属性说明、事件说明、插槽说明和暴露方法说明统一整理为中文表达。
- 调整 `docs/demo/VirtualList` 下示例的展示文案，使 fixed、dynamic、远程追加、向上加载历史记录等示例的标题和说明与中文文档一致。
- 将 `VirtualList` 文档示例的数据规模收敛到约 40 条，保证仍能体现虚拟滚动效果，同时避免文档页演示过长。
- 保持 `VirtualList` 现有运行时 API 和组件行为不变，本次仅整理文档表达与示例演示规模。

## Capabilities

### New Capabilities

- None

### Modified Capabilities

- `virtual-list`: 补充并收敛组件文档要求，明确公开文档中的使用说明应采用中文表达，且演示示例应使用适中的数据规模以突出组件能力而非冗长数据。

## Impact

- Affected specs: `openspec/specs/virtual-list/spec.md`
- Affected docs: `docs/components/virtual-list.md`
- Affected demos: `docs/demo/VirtualList/Fixed.vue`, `docs/demo/VirtualList/Dynamic.vue`, `docs/demo/VirtualList/RemoteAppend.vue`, `docs/demo/VirtualList/PrependHistory.vue`
- No runtime API, dependency, or component source behavior changes are expected
