export interface Column {
  key: string
  title: string
  width?: number | string
  minWidth?: number | string
  fixed?: 'left' | 'right'
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}

export interface TableProps {
  columns: Column[]
  data: Record<string, any>[]
  stripe?: boolean
  border?: boolean
  height?: number | string
  selection?: 'single' | 'multiple'
}

export interface TableEmits {
  'selection-change': (rows: Record<string, any>[]) => void
  'sort-change': (key: string, order: 'asc' | 'desc') => void
}

export interface SortState {
  key: string
  order: 'asc' | 'desc'
}