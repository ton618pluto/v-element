<template>
  <div class="vk-table" :class="{ 'vk-table--border': border, 'vk-table--stripe': stripe }">
    <table style="width: 100%; table-layout: fixed;">
      <thead class="vk-table__header">
        <tr>
          <!-- 选择列 -->
          <th v-if="selection" class="vk-table__selection-cell">
            <span v-if="selection === 'multiple'" class="vk-table__checkbox" @click="toggleAllSelection">
              <Icon icon="square" :class="{ 'is-active': isAllSelected }" />
            </span>
          </th>
          <!-- 列 -->
          <th
            v-for="column in columns"
            :key="column.key"
            :style="getColumnStyle(column)"
            :class="getHeaderCellClass(column)"
          >
            <div
              class="vk-table__header-cell"
              :class="{ 'vk-table__header-cell--sortable': column.sortable }"
              @click="handleSort(column)"
            >
              <slot :name="`header-${column.key}`" :column="column">
                {{ column.title }}
              </slot>
              <Icon
                v-if="column.sortable"
                class="vk-table__sort-icon"
                :class="{ 'is-active': sortState?.key === column.key }"
                :icon="getSortIcon(column.key)"
              />
            </div>
          </th>
        </tr>
      </thead>
    </table>
    <!-- 表格体支持滚动 -->
    <div class="vk-table__body-wrapper" :style="getBodyWrapperStyle()">
      <table style="width: 100%; table-layout: fixed;">
        <tbody class="vk-table__body">
          <tr
            v-for="(row, index) in data"
            :key="index"
            class="vk-table__row"
            :class="{ 'is-selected': isSelected(row) }"
          >
            <!-- 选择列 -->
            <td v-if="selection" class="vk-table__selection-cell vk-table__cell">
              <span class="vk-table__checkbox" @click="toggleRowSelection(row)">
                <Icon :icon="isSelected(row) ? 'check-square' : 'square'" :class="{ 'is-active': isSelected(row) }" />
              </span>
            </td>
            <!-- 数据列 -->
            <td
              v-for="column in columns"
              :key="column.key"
              class="vk-table__cell"
              :class="getCellClass(column)"
              :style="getColumnStyle(column)"
            >
              <slot :name="`cell-${column.key}`" :row="row" :column="column" :index="index">
                {{ row[column.key] }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Column, TableProps, TableEmits, SortState } from './types'
import Icon from '../Icon/Icon.vue'

defineOptions({
  name: 'VkTable'
})

const props = withDefaults(defineProps<TableProps>(), {
  columns: () => [],
  data: () => [],
  stripe: false,
  border: false
})

const emits = defineEmits<{
  'selection-change': [rows: Record<string, any>[]]
  'sort-change': [key: string, order: 'asc' | 'desc']
}>()

// 排序状态
const sortState = ref<SortState | null>(null)

// 选择状态
const selectedRows = ref<Record<string, any>[]>([])

// 全选状态
const isAllSelected = computed(() => {
  if (!props.data.length) return false
  return props.data.every(row => selectedRows.value.includes(row))
})

// 获取排序图标
const getSortIcon = (key: string) => {
  if (sortState.value?.key !== key) return 'sort'
  return sortState.value.order === 'asc' ? 'sort-up' : 'sort-down'
}

// 点击表头排序
const handleSort = (column: Column) => {
  if (!column.sortable) return

  if (sortState.value?.key === column.key) {
    // 同一列：切换升序/降序
    sortState.value = {
      key: column.key,
      order: sortState.value.order === 'asc' ? 'desc' : 'asc'
    }
  } else {
    // 新列：默认升序
    sortState.value = { key: column.key, order: 'asc' }
  }

  emits('sort-change', sortState.value.key, sortState.value.order)
}

// 获取列样式
const getColumnStyle = (column: Column) => {
  const style: Record<string, string> = {}
  if (column.width) {
    style.width = typeof column.width === 'number' ? `${column.width}px` : String(column.width)
  }
  if (column.minWidth) {
    style.minWidth = typeof column.minWidth === 'number' ? `${column.minWidth}px` : String(column.minWidth)
  }
  return style
}

// 获取表头单元格样式
const getHeaderCellClass = (column: Column) => {
  return {
    'vk-table__cell--align-center': column.align === 'center',
    'vk-table__cell--align-right': column.align === 'right',
    'vk-table__cell--fixed': column.fixed,
    [`vk-table__cell--fixed--${column.fixed}`]: column.fixed
  }
}

// 获取单元格样式
const getCellClass = (column: Column) => {
  return {
    'vk-table__cell--align-center': column.align === 'center',
    'vk-table__cell--align-right': column.align === 'right',
    'vk-table__cell--fixed': column.fixed,
    [`vk-table__cell--fixed--${column.fixed}`]: column.fixed
  }
}

// 表格体容器样式
const getBodyWrapperStyle = () => {
  if (props.height) {
    return {
      height: typeof props.height === 'number' ? `${props.height}px` : String(props.height),
      overflow: 'auto'
    }
  }
  return {}
}

// 选择行
const toggleRowSelection = (row: Record<string, any>) => {
  const index = selectedRows.value.indexOf(row)
  if (index === -1) {
    selectedRows.value.push(row)
  } else {
    selectedRows.value.splice(index, 1)
  }
  emits('selection-change', [...selectedRows.value])
}

// 全选/取消全选
const toggleAllSelection = () => {
  if (isAllSelected.value) {
    selectedRows.value = []
  } else {
    selectedRows.value = [...props.data]
  }
  emits('selection-change', [...selectedRows.value])
}

// 判断行是否选中
const isSelected = (row: Record<string, any>) => {
  return selectedRows.value.includes(row)
}
</script>