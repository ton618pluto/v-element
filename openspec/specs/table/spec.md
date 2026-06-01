# Table 组件规范

## Overview

Table 组件提供通用的数据表格展示能力，支持排序、固定列、多选、自定义单元格渲染等功能。

## Component Name

`VkTable`

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| columns | `Column[]` | `[]` | 列配置数组 |
| data | `Record<string, any>[]` | `[]` | 数据源 |
| stripe | `boolean` | `false` | 斑马纹 |
| border | `boolean` | `false` | 边框 |
| height | `number \| string` | `undefined` | 表格高度 |
| selection | `'single' \| 'multiple' \| undefined` | `undefined` | 选择模式 |

### Column 配置

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| key | `string` | 必填 | 数据字段 |
| title | `string` | 必填 | 列标题 |
| width | `number \| string` | `undefined` | 列宽 |
| minWidth | `number \| string` | `undefined` | 最小列宽 |
| fixed | `'left' \| 'right'` | `undefined` | 固定列 |
| sortable | `boolean` | `false` | 可排序 |
| align | `'left' \| 'center' \| 'right'` | `'left'` | 文本对齐 |

## Emits

| 事件 | 参数 | 说明 |
|------|------|------|
| selection-change | `(rows: Record<string, any>[]) => void` | 选择变化时触发 |
| sort-change | `(key: string, order: 'asc' \| 'desc') => void` | 排序变化时触发 |

## Slots

| 插槽 | 参数 | 说明 |
|------|------|------|
| `#cell-[key]` | `{ row: Record<string, any>, column: Column, $index: number }` | 自定义单元格渲染 |
| `#header-[key]` | `{ column: Column }` | 自定义表头渲染 |

## CSS 变量

组件使用以下 CSS 变量（来自 `vars.css`）：

```css
--vk-border-color           /* 边框颜色 */
--vk-border-radius-base     /* 圆角 */
--vk-font-size-base          /* 字体大小 */
--vk-text-color-regular      /* 文字颜色 */
--vk-fill-color-light        /* 斑马纹颜色 */
--vk-fill-color-lighter      /* 悬停颜色 */
```

## 实现要求

### 基础渲染

1. 表头使用 `<thead>`，表格体使用 `<tbody>`
2. 每列根据 `columns` 配置渲染
3. 单元格内容默认显示 `row[column.key]`

### 斑马纹

当 `stripe` 为 `true` 时，奇数行（从1开始）使用浅色背景 `--vk-fill-color-light`

### 边框

当 `border` 为 `true` 时，所有单元格都有边框

### 高度与滚动

当 `height` 设置时，表格体区域 `overflow-y: auto`，表头和固定列保持可见

### 排序

1. 点击可排序列的表头触发排序
2. 排序状态在组件内部管理：升序 → 降序 → 取消
3. 排序图标使用 FontAwesome：`fa-sort`（默认）、`fa-sort-up`（升序）、`fa-sort-down`（降序）
4. 触发 `sort-change` 事件，由使用者处理数据排序

### 固定列

1. 使用 CSS `position: sticky` 实现
2. 左侧固定列：`left: 0`，带右侧阴影
3. 右侧固定列：`right: 0`，带左侧阴影
4. 固定列 `z-index: 1`

### 多选

1. 当 `selection` 设置时，第一列显示复选框
2. `multiple` 模式显示全选复选框
3. 选择状态在组件内部管理，触发 `selection-change` 事件

## 状态

- 内部状态：`sortState`（排序状态）、`selectedRows`（选中行）
- 外部状态通过 props 传入：`columns`、`data`

## 技术约束

- 不实现虚拟滚动
- 不实现单元格合并
- 不实现远程排序/筛选
- 使用 Vue 3 Composition API + TypeScript