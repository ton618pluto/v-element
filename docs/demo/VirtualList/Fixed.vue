<script setup lang="ts">
import VirtualList from '@/components/VirtualList/VirtualList.vue'

const viewportHeight = 320
const itemSize = 44
const overscan = 4
const items = Array.from({ length: 40 }, (_, index) => ({
  id: index + 1,
  label: `商品列表第 ${index + 1} 项`
}))
</script>

<template>
  <div>
    <div
      style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; font-size: 12px;"
    >
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">视口高度：{{ viewportHeight }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">单项高度：{{ itemSize }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">overscan：{{ overscan }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">数据总量：{{ items.length }}</span>
    </div>
    <VirtualList
      :items="items"
      :height="viewportHeight"
      item-key="id"
      :sizing="{ mode: 'fixed', itemSize }"
      :overscan="overscan"
    >
      <template #default="{ item }">
        <div
          style="height: 44px; display: flex; align-items: center; padding: 0 12px; border-bottom: 1px solid #ebeef5;"
        >
          {{ item.label }}
        </div>
      </template>
    </VirtualList>
  </div>
</template>
