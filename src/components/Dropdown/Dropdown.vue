<!-- Dropdown.vue -->
<template>
  <div class="vk-dropdown">
    <Tooltip
        :trigger="trigger"
        :placement="placement"
        :popper-options="popperOptions"
        :open-delay="openDelay"
        :close-delay="closeDelay"
        @visible-change="visibleChange"
        ref="tooltipRef"
    >
        <!-- 接收触发区内容的插槽 -->
        <slot/>  
        <!-- 将菜单传入展示区 -->
        <template #content>
            <ul class="vk-dropdown__menu">
                <template v-for="item in menuOptions" :key="item.key">
                    <li v-if="item.divided" role="separator" class="divided-placeholder"></li>
                    <li
                        class="vk-dropdown__item"
                        :class="{'is-disabled':item.disabled,'is-divided':item.divided}" 
                        :id="`dropdown-item-${item.key}`"
                        @click="$event=>itemClick(item)"
                    >
                        <!-- {{ item.label }} -->
                        <!-- 渲染vnode -->
                        <RenderVnode :VNode="item.label"/>
                    </li>
                </template>
            </ul>
        </template>
    </Tooltip>
  </div>
</template>

<script setup lang="ts">
import type {DropdownProps,DropDownEmits,DropdownInstance, MenuOption} from './types'
import Tooltip from '../Tooltip/Tooltip.vue';
import RenderVnode from '../Common/RenderVnode';
import { onMounted, ref } from 'vue';
import type { TooltipInstance } from '../Tooltip';
defineOptions({
    name:'VkDropdown'
})
const props=withDefaults(defineProps<DropdownProps>(),{
    hideAfterClick:true
})
console.log(props);

const emits=defineEmits<DropDownEmits>()
const tooltipRef=ref<TooltipInstance|null>(null)
// const tooltipRef=ref() as Ref<TooltipInstance>
const visibleChange=(value:boolean)=>{
    emits('visible-change',value)
}

// 下拉菜单的某一项被点击
const itemClick=(e:MenuOption)=>{
    if(e.disabled){
        return
    }
    console.log(e);
    if(props.hideAfterClick){
        tooltipRef.value?.hide()
    }
    emits('select',e)
}

// 暴露事件，这里必须写成闭包函数的形式,不能直接赋值，因为一开始setup执行的时候tooltipRef.value为null
// 闭包函数运行时可以让tooltipRef.value是最新的值，这样就能正确获取Tooltip实例，打开页面测试一下
// defineExpose<DropdownInstance>({
//     show:tooltipRef.value?.show,
//     hide:tooltipRef.value?.hide
// })

console.log('tooltipRef',tooltipRef.value);  // null

onMounted(()=>{
    console.log('tooltipRef在onMounted',tooltipRef.value)
})

defineExpose<DropdownInstance>({
    'show':()=>tooltipRef.value?.show(),
    'hide':()=>tooltipRef.value?.hide()
})
</script>