// Tooltip.vue
<template>
  <div class="vk-tooltip" v-on="outerEvents" ref="containerElement">
    <!-- 触发区 start -->
    <div class="vk-tooltip__trigger" ref="triggerNode" v-on="events">
      <slot />
    </div>
    <!-- 触发区 end -->
    <!-- 显示区 start -->
    <Transition :name="transition">
      <div class="vk-tooltip__popper" ref="popperNode" v-if="isOpen">
        <slot name="content">{{ content }}</slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </Transition>
    <!-- 显示区 end -->
  </div>
</template>
<script setup lang="ts">
import { ref, watch, reactive, onUnmounted, computed, useSlots } from 'vue'
import { createPopper } from '@popperjs/core'
import type { Instance } from '@popperjs/core'
import type { TooltipProps, TooltipEmits, TooltipInstance } from './types'
import useClickOutside from '../../hooks/useClickOutside'
import {debounce} from 'lodash-es'

defineOptions({
  name:'VkTooltip'
})

console.log('slots',useSlots());

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'bottom',
  trigger: 'hover',
  transition: 'fade',
  openDelay:0,
  closeDelay:0
})
const emits = defineEmits<TooltipEmits>()
const isOpen = ref(false)
const popperNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
const containerElement = ref<HTMLElement>()
let popperInstance: null | Instance = null
let events: Record<string, any> = reactive({})
let outerEvents: Record<string, any> = reactive({})
let openCounts=0
let closeCounts=0

// 其他配置项
const popperOptions = computed(() => {
  return {
    placement: props.placement,
    modifiers:[
      {
        name:'offset',
        options:{
          offset:[0,9]
        }
      }
    ],
    ...props.popperOptions   // 这里有可能是undefined
  }
})

// 显示popperNode的提示文字
// const open = () => {
//   openCounts++
//   console.log('open counts:',openCounts);
//   setTimeout(()=>{
//     isOpen.value = true
//     emits('visible-change', true)
//   },props.openDelay*1000)
// }

// // 关闭popperNode的提示文字
// const close = () => {
//   closeCounts++
//   console.log('close counts:',closeCounts);
//   setTimeout(()=>{
//     isOpen.value = false
//     emits('visible-change', false)
//   },props.closeDelay*1000)
// }

// 显示popperNode的提示文字
const open = () => {
  openCounts++
  console.log('open counts:',openCounts);
  isOpen.value = true
  emits('visible-change', true)
}

// 关闭popperNode的提示文字
const close = () => {
  closeCounts++
  console.log('close counts:',closeCounts);
  isOpen.value = false
  emits('visible-change', false)
}

// 防抖
const openDebounce=debounce(open,props.openDelay*1000)
const closeDebounce=debounce(close,props.closeDelay*1000)
const openFinal=()=>{
  // 当open时，应该把上一次的close取消掉
  closeDebounce.cancel()
  openDebounce()
}

// const openFinal=open

const closeFinal=()=>{
  // 当close时，应该把上一次的open取消掉
  openDebounce.cancel()
  closeDebounce()
}
// const closeFinal=close

// 点击事件的触发
const togglePopper = () => {
  isOpen.value = !isOpen.value
  // emits('visible-change', isOpen.value)
  // 由于点击事件的开启和关闭可能会有延时，因此要修改写法
  if(isOpen.value){
    openFinal()
  }else{
    closeFinal()
  }
}


useClickOutside(containerElement, () => {
  if (containerElement.value) {
    if (props.trigger == 'click' && isOpen.value && !props.manual) {
      // manual为true的话就不用关闭了
      closeFinal()
    }
    if(isOpen.value){
      emits('click-outside',false)
    }
  }
})

// 为事件对象添加事件
const attachEvents = () => {
  if (props.trigger == 'click') {
    
    events['click'] = togglePopper

  } else if (props.trigger == 'hover') {
    events['mouseenter'] = openFinal
    outerEvents['mouseleave'] = closeFinal
  }

}
if (!props.manual) {
  attachEvents()
}

// 侦听manual的改变
watch(() => props.manual, (isManual) => {
  if (isManual) {
    events = reactive({})
    outerEvents = reactive({})
  } else {
    attachEvents()
  }
})

// 针对trigger的改变
watch(() => props.trigger, (newTrigger, oldTrigger) => {
  if (newTrigger !== oldTrigger) {
    // clear the events
    events = reactive({})
    outerEvents = reactive({})
    attachEvents()
  }
})

// 控制popper内容的显示
watch(isOpen, (newValue) => {
  if (newValue) {
    if (triggerNode.value && popperNode.value) {
      popperInstance = createPopper(triggerNode.value, popperNode.value, popperOptions.value)
    } else {
      popperInstance?.destroy()
    }
  }
}, { flush: 'post' })

onUnmounted(() => {
  popperInstance?.destroy()
})
defineExpose<TooltipInstance>({
  'show': openFinal,
  'hide': closeFinal
})
</script>