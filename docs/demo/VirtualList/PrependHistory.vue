<script setup lang="ts">
import { ref } from 'vue'
import VirtualList from '@/components/VirtualList/VirtualList.vue'

type MessageItem = {
  id: number
  title: string
  content: string
}

const lowestId = ref(41)
const hasMoreBefore = ref(true)
const loadingBefore = ref(false)
const items = ref<MessageItem[]>(
  Array.from({ length: 20 }, (_, index) => {
    const id = 41 + index
    return {
      id,
      title: `Message ${id}`,
      content: 'History content '.repeat((index % 5) + 1)
    }
  })
)

const loadMoreBefore = () => {
  if (loadingBefore.value || !hasMoreBefore.value) return
  loadingBefore.value = true

  setTimeout(() => {
    const start = lowestId.value - 10
    const page = Array.from({ length: 10 }, (_, index) => {
      const id = start + index
      return {
        id,
        title: `Message ${id}`,
        content: 'Prepended history content '.repeat(((id + 2) % 4) + 1)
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
  <VirtualList
    :items="items"
    :height="360"
    item-key="id"
    :sizing="{ mode: 'dynamic', estimateSize: 74 }"
    :has-more-before="hasMoreBefore"
    :loading-before="loadingBefore"
    :preload-before="3"
    preserve-scroll-on-prepend
    @load-more-before="loadMoreBefore"
  >
    <template #loading-before>
      <div
        style="height: 56px; display: flex; align-items: center; justify-content: center; color: #909399; border-bottom: 1px solid #ebeef5; background: #fafafa;"
      >
        Loading history...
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
</template>
