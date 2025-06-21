---
title: Collapse | V-Element
description: Collapse 组件的文档
---

# Collapse 折叠面板

通过折叠面板收纳内容区域。

## 基础用法

可同时展开多个面板，面板之间互不影响。

<preview path="../demo/Collapse/Basic.vue" title="基础用法" description="Collapse组件的基础用法"></preview>

## 手风琴模式

只能同时展开一个面板

<preview path="../demo/Collapse/Accordion.vue" title="手风琴模式" description="手风琴模式"></preview>

## 自定义面板标题

除了可以通过 `title` 属性以外，还可以通过具名 `slot` 来实现自定义面板的标题内容。

<preview path="../demo/Collapse/AustomedTitle.vue" title="自定义面板标题" description="自定义面板标题"></preview>

## Collapse Attributes

| Name       | Description                                   | Type      | Default |
| ---------- | --------------------------------------------- | --------- | ------- |
| modelValue | 当前活动面板                                  | `array`   | —       |
| accordion  | 是否开启手风琴模式，true 为开启，false 为关闭 | `boolean` | false   |

## CollapseItem Attributes

| Name     | Description | Type      | Default |
| -------- | ----------- | --------- | ------- |
| title    | 面板的标题  | `string`  | —       |
| name     | 面板的名称  | `string`  | —       |
| disabled | 是否禁用    | `boolean` | false   |
