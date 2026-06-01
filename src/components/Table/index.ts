import type { App } from 'vue'
import Table from './Table.vue'

Table.install = (app: App) => {
  app.component(Table.name as string, Table)
}

export default Table
export * from './types'