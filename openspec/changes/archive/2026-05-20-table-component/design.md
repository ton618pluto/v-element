# Table 组件设计

## 1. 组件结构

```
Table/
├── Table.vue           # 表格容器，处理列配置和数据
├── TableColumn.vue     # 列定义组件（可选的 declarative API）
├── types.ts            # 类型定义
├── style.css           # 样式
└── index.ts            # 入口
```

### 双层表头支持

```vue
<Table :columns="columns">
  <template #header-actions>操作</template>
  <template #cell-name="{ row }">{{ row.name }}</template>
</Table>
```

## 2. TypeScript 类型设计

```typescript
// 列配置
interface Column {
  key: string
  title: string
  width?: number | string
  minWidth?: number | string
  fixed?: 'left' | 'right'
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}

// Props
interface TableProps {
  columns: Column[]
  data: Record<string, any>[]
  stripe?: boolean
  border?: boolean
  height?: number | string
  selection?: 'single' | 'multiple'
}

// Events
interface TableEmits {
  'selection-change': (rows: Record<string, any>[]) => void
  'sort-change': (key: string, order: 'asc' | 'desc') => void
}
```

## 3. CSS 样式结构

```css
.vk-table {
  /* 表格容器 */
  &--border {
    border: var(--vk-border);
  }
  &--stripe {
    .vk-table__row:nth-child(odd) {
      background: var(--vk-fill-color-light);
    }
  }
}

.vk-table__header {
  /* 表头 */
  th {
    background: var(--vk-fill-color-light);
  }
}

.vk-table__body {
  /* 表格体，支持滚动 */
  overflow-y: auto;
}

.vk-table__row {
  &:hover {
    background: var(--vk-fill-color-lighter);
  }
}

.vk-table__cell--fixed {
  /* 固定列 */
  position: sticky;
  &--left { left: 0; }
  &--right { right: 0; }
}
```

## 4. 固定列实现方案

使用 CSS `position: sticky` 实现固定列：

```css
.vk-table__cell--fixed--left {
  position: sticky;
  left: 0;
  z-index: 1;
  box-shadow: 2px 0 4px rgba(0,0,0,0.1);
}

.vk-table__cell--fixed--right {
  position: sticky;
  right: 0;
  z-index: 1;
  box-shadow: -2px 0 4px rgba(0,0,0,0.1);
}
```

## 5. 排序实现

```typescript
const handleSort = (key: string) => {
  const column = props.columns.find(c => c.key === key)
  if (!column?.sortable) return

  // 切换排序状态
  if (sortState.value.key === key) {
    sortState.value.order = sortState.value.order === 'asc' ? 'desc' : 'asc'
  } else {
    sortState.value = { key, order: 'asc' }
  }

  emits('sort-change', sortState.value.key, sortState.value.order)
}
```

排序图标：
- 默认：`fa-sort`
- 升序：`fa-sort-up`
- 降序：`fa-sort-down`

## 6. 多选实现

```typescript
const selectedRows = ref<Record<string, any>[]>([])

const toggleSelection = (row: Record<string, any>) => {
  const index = selectedRows.value.indexOf(row)
  if (index === -1) {
    selectedRows.value.push(row)
  } else {
    selectedRows.value.splice(index, 1)
  }
  emits('selection-change', [...selectedRows.value])
}
```

## 7. 滚动与固定列兼容性

当表格设置 `height` 时，`<tbody>` 使用 `overflow-y: auto`，此时 `position: sticky` 在部分浏览器可能失效。

**解决方案**：表头和表格体分离渲染，表头使用独立滚动，固定列通过 `z-index` 控制层叠。

```
┌─────────────────────────────────────┐
│ 固定列阴影效果                        │
├─────────────────────────────────────┤
│ 表头 (sticky + box-shadow)           │
├─────────────────────────────────────┤
│ 表格体 (overflow-y: auto)            │
└─────────────────────────────────────┘
```

## 8. 与其他组件的关系

- **Icon** — 用于排序图标
- **Checkbox** (未实现) — 用于多选，建议 Table 独立实现选择逻辑