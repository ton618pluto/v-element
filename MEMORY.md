---
name: v-element-table-component
description: Table 组件规划上下文
type: project
---

## 当前项目

**v-element** — 仿 Element UI 的 Vue 3 组件库

## 技术栈

- Vue 3.5.13 + Composition API + TypeScript
- Vite 6.0.11
- @fortawesome 6.7.2、@popperjs/core 2.11.8、async-validator 4.2.5

## 正在规划

**Table 组件** — 详见 `openspec/specs/table/spec.md`

核心功能：多列展示、排序、固定列、多选、自定义单元格插槽

设计决策：
- 固定列用 `position: sticky` + `box-shadow`
- 排序图标 `fa-sort` / `fa-sort-up` / `fa-sort-down`
- 插槽格式 `#cell-[key]` 和 `#header-[key]`
- 不实现虚拟滚动/远程排序