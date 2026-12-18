<script setup lang="ts">
import { ref } from 'vue'
import VirtualList from '@/components/VirtualList/VirtualList.vue'

type MessageItem = {
  id: number
  title: string
  content: string
}

const viewportHeight = 360
const estimateSize = 74
const overscan = 4
const preloadBefore = 3
const pageSize = 8
const lowestId = ref(25)
const hasMoreBefore = ref(true)
const loadingBefore = ref(false)
const items = ref<MessageItem[]>(
  Array.from({ length: 16 }, (_, index) => {
    const id = 25 + index
    return {
      id,
      title: `历史消息 ${id}`,
      content: '这是一段可变高度的历史内容，用来演示顶部追加后的视口保持。'.repeat((index % 5) + 1)
    }
  })
)

const loadMoreBefore = () => {
  if (loadingBefore.value || !hasMoreBefore.value) return
  loadingBefore.value = true

  setTimeout(() => {
    const start = lowestId.value - 8
    const page = Array.from({ length: pageSize }, (_, index) => {
      const id = start + index
      return {
        id,
        title: `历史消息 ${id}`,
        content: '这是更早的一页历史消息，插入到顶部后应尽量保持当前可见区域稳定。'.repeat(((id + 2) % 4) + 1)
      }
    })

    items.value = [...page, ...items.value]
    lowestId.value = start
    loadingBefore.value = false

    if (lowestId.value <= 1) {
      hasMoreBefore.value = false
    }
  }, 600)
}
</script>

<template>
  <div>
    <div
      style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; font-size: 12px;"
    >
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">视口高度：{{ viewportHeight }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">估算高度：{{ estimateSize }}px</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">overscan：{{ overscan }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">preloadBefore：{{ preloadBefore }}</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">每次加载：{{ pageSize }} 条</span>
      <span style="padding: 4px 10px; border-radius: 999px; background: #eef6ff; color: #245bdb;">当前总量：{{ items.length }}</span>
    </div>
    <VirtualList
      :items="items"
      :height="viewportHeight"
      item-key="id"
      :sizing="{ mode: 'dynamic', estimateSize }"
      :overscan="overscan"
      :has-more-before="hasMoreBefore"
      :loading-before="loadingBefore"
      :preload-before="preloadBefore"
      preserve-scroll-on-prepend
      @load-more-before="loadMoreBefore"
    >
      <template #loading-before>
        <div
          style="height: 56px; display: flex; align-items: center; justify-content: center; color: #909399; border-bottom: 1px solid #ebeef5; background: #fafafa;"
        >
          正在加载更早的历史记录...
        </div>
      </template>
      <template #default="{ item, measureRef }">
        <div
          :ref="measureRef"
          style="padding: 12px; border-bottom: 1px solid #ebeef5; background: #fff;"
        >
          <strong>{{ item.title }}</strong>
          <p style="margin: 8px 0 0; line-height: 1.7;">{{ item.content }}</p>
        </div>
      </template>
    </VirtualList>
  </div>
</template>
