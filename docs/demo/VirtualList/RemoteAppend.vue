<script setup lang="ts">
import { ref } from 'vue'
import VirtualList from '@/components/VirtualList/VirtualList.vue'

type RowItem = {
  id: number
  label: string
}

const pageSize = 20
const nextId = ref(21)
const hasMoreAfter = ref(true)
const loadingAfter = ref(false)
const items = ref<RowItem[]>(
  Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    label: `Remote row ${index + 1}`
  }))
)

const loadMoreAfter = () => {
  if (loadingAfter.value || !hasMoreAfter.value) return
  loadingAfter.value = true

  setTimeout(() => {
    const page = Array.from({ length: pageSize }, (_, index) => ({
      id: nextId.value + index,
      label: `Remote row ${nextId.value + index}`
    }))

    items.value = [...items.value, ...page]
    nextId.value += pageSize
    loadingAfter.value = false

    if (items.value.length >= 80) {
      hasMoreAfter.value = false
    }
  }, 600)
}
</script>

<template>
  <VirtualList
    :items="items"
    :height="320"
    item-key="id"
    :sizing="{ mode: 'fixed', itemSize: 44 }"
    :has-more-after="hasMoreAfter"
    :loading-after="loadingAfter"
    :preload-after="4"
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
        Loading next page...
      </div>
    </template>
  </VirtualList>
</template>
