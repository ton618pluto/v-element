<script setup lang="ts">
import VirtualList from '@/components/VirtualList/VirtualList.vue'

const items = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  label: `Row ${index + 1}`
}))
</script>

<template>
  <VirtualList
    :items="items"
    :height="320"
    item-key="id"
    :sizing="{ mode: 'fixed', itemSize: 44 }"
    :overscan="4"
  >
    <template #default="{ item }">
      <div
        style="height: 44px; display: flex; align-items: center; padding: 0 12px; border-bottom: 1px solid #ebeef5;"
      >
        {{ item.label }}
      </div>
    </template>
  </VirtualList>
</template>
