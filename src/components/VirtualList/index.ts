import type { App } from 'vue'
import VirtualList from './VirtualList.vue'

VirtualList.install = (app: App) => {
  app.component(VirtualList.name as string, VirtualList)
}

export default VirtualList
export * from './types'
