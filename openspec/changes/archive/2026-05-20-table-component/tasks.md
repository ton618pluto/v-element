# Table 组件开发任务

## Phase 1: 基础搭建

- [x] 创建 `src/components/Table/` 目录结构
- [x] 创建 `src/components/Table/types.ts` — 定义 Column、TableProps、TableEmits 类型
- [x] 创建 `src/components/Table/style.css` — 基础表格样式（参照 vars.css 变量）
- [x] 创建 `src/components/Table/index.ts` — 组件入口，导出 Table，安装函数

## Phase 2: 核心功能

- [x] 实现 `Table.vue` — 基础渲染：表头 + 表格体
- [x] 实现斑马纹效果（stripe prop）
- [x] 实现边框效果（border prop）
- [x] 实现高度限制 + 内部滚动（height prop）

## Phase 3: 排序功能

- [x] 实现排序状态管理（sortState）
- [x] 实现点击表头排序（handleSort）
- [x] 实现排序图标切换（Icon 组件）
- [x] 触发 sort-change 事件

## Phase 4: 固定列

- [x] 实现固定列样式（position: sticky）
- [x] 实现固定列阴影效果
- [x] 处理左右固定列的 z-index 层叠

## Phase 5: 多选功能

- [x] 实现单选/多选模式（selection prop）
- [x] 实现全选复选框
- [x] 实现行选择复选框
- [x] 触发 selection-change 事件

## Phase 6: 自定义单元格

- [x] 实现 `#cell-[key]` 插槽支持
- [x] 实现 `#header-[key]` 插槽支持
- [x] 实现默认插槽备用

## Phase 7: 集成

- [x] 在 `src/index.ts` 中注册 Table 组件
- [x] 添加文档 `docs/components/table.md`
- [x] 编写单元测试

## 预估时间

- Phase 1-2: 2h（基础搭建 + 核心渲染）
- Phase 3: 1h（排序）
- Phase 4: 1h（固定列）
- Phase 5: 1h（多选）
- Phase 6: 1h（插槽）
- Phase 7: 1h（集成 + 文档）
- **总计: ~7h**