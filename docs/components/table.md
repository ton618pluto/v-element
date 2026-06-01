---
title: Table | V-Element
description: Table 组件的文档
---

# Table 表格

用于展示多条结构相似的数据。

## 基础用法

<preview path="../demo/Table/basic.vue" title="基础用法" description="Table组件的基础用法"></preview>

## 带边框

使用 `border` 属性显示边框。

<preview path="../demo/Table/border.vue" title="带边框" description="带边框的Table"></preview>

## 斑马纹

使用 `stripe` 属性显示斑马纹。

<preview path="../demo/Table/stripe.vue" title="斑马纹" description="带斑马纹的Table"></preview>

## 排序

使用 `sortable` 属性开启列排序。

<preview path="../demo/Table/sortable.vue" title="排序" description="可排序列的Table"></preview>

## 多选

使用 `selection` 属性开启多选。

<preview path="../demo/Table/selection.vue" title="多选" description="带多选的Table"></preview>

## 自定义列

使用 `#cell-{key}` 和 `#header-{key}` 插槽自定义列内容。

<preview path="../demo/Table/custom.vue" title="自定义列" description="自定义列的Table"></preview>

## Table Attributes

| Name       | Description        | Type                                         | Default |
| ---------- | ------------------ | -------------------------------------------- | ------- |
| columns    | 列配置数组         | `Column[]`                                   | `[]`    |
| data       | 数据源             | `Record<string, any>[]`                      | `[]`    |
| stripe     | 斑马纹             | `boolean`                                    | false   |
| border     | 边框               | `boolean`                                    | false   |
| height     | 表格高度           | `number \| string`                           | —       |
| selection  | 选择模式           | `'single' \| 'multiple' \| undefined`       | —       |

## Column Attributes

| Name     | Description | Type                           | Default |
| -------- | ----------- | ------------------------------ | ------- |
| key      | 数据字段    | `string`                       | 必填    |
| title    | 列标题      | `string`                       | 必填    |
| width    | 列宽        | `number \| string`             | —       |
| minWidth | 最小列宽    | `number \| string`             | —       |
| fixed    | 固定列      | `'left' \| 'right'`            | —       |
| sortable | 可排序      | `boolean`                      | false   |
| align    | 文本对齐    | `'left' \| 'center' \| 'right'` | `'left'` |

## Table Events

| Name            | Description           | Parameters |
| --------------- | --------------------- | ---------- |
| selection-change | 选择变化时触发        | `(rows: Record<string, any>[]) => void` |
| sort-change     | 排序变化时触发        | `(key: string, order: 'asc' \| 'desc') => void` |

## Table Slots

| Name           | Description |
| -------------- | ----------- |
| `#cell-{key}`  | 自定义单元格渲染，参数：`{ row, column, $index }` |
| `#header-{key}` | 自定义表头渲染，参数：`{ column }` |