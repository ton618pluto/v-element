<script setup lang="ts">
import VirtualList from '@/components/VirtualList/VirtualList.vue'

const items = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  title: `Card ${index + 1}`,
  content: 'Variable height content '.repeat((index % 4) + 1)
}))
</script>

<template>
  <VirtualList
    :items="items"
    :height="360"
    item-key="id"
    :sizing="{ mode: 'dynamic', estimateSize: 72 }"
    :overscan="5"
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
</template>
