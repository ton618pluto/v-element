<script setup lang="ts">
import { ref } from 'vue'
import VirtualList from '@/components/VirtualList/VirtualList.vue'

type RowItem = {
  id: number
  label: string
}

const viewportHeight = 320
const itemSize = 44
const overscan = 4
const pageSize = 8
const preloadAfter = 4
const asyncDelay = 2000
const nextId = ref(17)
const hasMoreAfter = ref(true)
const loadingAfter = ref(false)
const items = ref<RowItem[]>(
  Array.from({ length: 16 }, (_, index) => ({
    id: index + 1,
    label: `商品列表第 ${index + 1} 项`
  }))
)

const loadMoreAfter = () => {
  if (loadingAfter.value || !hasMoreAfter.value) return
  loadingAfter.value = true

  setTimeout(() => {
    const page = Array.from({ length: pageSize }, (_, index) => ({
      id: nextId.value + index,
      label: `商品列表第 ${nextId.value + index} 项`
    }))

    items.value = [...items.value, ...page]
    nextId.value += pageSize
    loadingAfter.value = false

    if (items.value.length >= 40) {
      hasMoreAfter.value = false
    }
  }, asyncDelay)
}
</script>

<template>
  <div>
    <div
      style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; font-size: 12px;"
    >
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">视口高度：{{ viewportHeight }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">单项高度：{{ itemSize }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">overscan：{{ overscan }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">preloadAfter：{{ preloadAfter }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">每页：{{ pageSize }} 条</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">异步延迟：{{ asyncDelay / 1000 }}s</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">当前总量：{{ items.length }}</span>
    </div>
    <VirtualList
      :items="items"
      :height="viewportHeight"
      item-key="id"
      :sizing="{ mode: 'fixed', itemSize }"
      :overscan="overscan"
      :has-more-after="hasMoreAfter"
      :loading-after="loadingAfter"
      :preload-after="preloadAfter"
      @load-more-after="loadMoreAfter"
    >
      <template #default="{ item }">
        <div
          style="height: 44px; display: flex; align-items: center; padding: 0 12px; border-bottom: 1px solid #ebeef5; background: #fff;"
        >
          {{ item.label }}
        </div>
      </template>
      <template #loading-after>
        <div
          style="height: 56px; display: flex; align-items: center; justify-content: center; color: #909399; border-top: 1px solid #ebeef5; background: #fafafa;"
        >
          正在加载下一页数据...
        </div>
      </template>
    </VirtualList>
  </div>
</template>
