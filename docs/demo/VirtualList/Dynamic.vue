<script setup lang="ts">
import VirtualList from '@/components/VirtualList/VirtualList.vue'

const viewportHeight = 360
const estimateSize = 72
const overscan = 5
const items = Array.from({ length: 40 }, (_, index) => ({
  id: index + 1,
  title: `动态卡片 ${index + 1}`,
  content: '这一项的内容长度不固定，用来演示运行时测量高度。'.repeat((index % 4) + 1)
}))
</script>

<template>
  <div>
    <div
      style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; font-size: 12px;"
    >
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">视口高度：{{ viewportHeight }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">估算高度：{{ estimateSize }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">overscan：{{ overscan }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">数据总量：{{ items.length }}</span>
    </div>
    <VirtualList
      :items="items"
      :height="viewportHeight"
      item-key="id"
      :sizing="{ mode: 'dynamic', estimateSize }"
      :overscan="overscan"
    >
      <template #default="{ item, measureRef }">
        <div
          :ref="measureRef"
          style="padding: 12px; border-bottom: 1px solid #ebeef5; background: #fff;"
        >
          <strong>{{ item.title }}</strong>
          <p style="margin: 8px 0 0; line-height: 1.6;">{{ item.content }}</p>
        </div>
      </template>
    </VirtualList>
  </div>
</template>
