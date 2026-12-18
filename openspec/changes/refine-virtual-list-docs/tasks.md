## 1. 整理 VirtualList 文档页

- [x] 1.1 将 `docs/components/virtual-list.md` 的标题、分节说明和示例引导语统一改为中文
- [x] 1.2 将 `docs/components/virtual-list.md` 中的 Attributes、Events、Slots、Exposes 表格说明统一改为中文，并与现有公开 API 保持一致
- [x] 1.3 检查 `docs/components/virtual-list.md` 是否仍包含模板式英文占位文案，并清理残留

## 2. 收敛 VirtualList 文档示例

- [x] 2.1 调整 `docs/demo/VirtualList/Fixed.vue` 和 `docs/demo/VirtualList/Dynamic.vue` 的示例数据规模到约 40 条，同时保留可观察的虚拟滚动效果
- [x] 2.2 调整 `docs/demo/VirtualList/RemoteAppend.vue` 和 `docs/demo/VirtualList/PrependHistory.vue` 的初始数据量与分页增量，使异步加载演示总规模保持在约 40 条
- [x] 2.3 统一 `docs/components/virtual-list.md` 中各个 `<preview>` 的中文标题和中文描述，使其与示例实际展示内容对应

## 3. 验证文档一致性

- [x] 3.1 对照 `openspec/specs/virtual-list/spec.md` 复核文档中的 props、events、slots、exposes 说明，避免写入未实现能力
- [ ] 3.2 本地检查 VirtualList 文档页和示例展示效果，确认中文文案、滚动行为和异步加载演示都可正常阅读
