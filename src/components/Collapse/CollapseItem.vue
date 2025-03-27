<!-- CollapseItem.vue -->
<template>
    <div class="vk-collapse-item" :class="{'is-disabled':disabled}">
        <!-- handleClick为打开或关闭item的事件 -->
        <div class="vk-collapse-item__header" :id="`item-header-${name}`" @click="handleClick" :class="{'is-disabled':disabled,'is-active':isActive}">
            <slot name="title">{{ title }}</slot>
            <Icon icon="angle-right" class="header-angle" />
        </div>
        <Transition name="slide" v-on="transitionEvents">
            <div class="vk-collapse-item__wrapper" v-show="isActive">
                <div class="vk-collapse-item__content" :id="`item-content-${name}`">
                    <slot/>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
// import { inject,computed,onUpdated } from "vue";
import { inject,computed } from "vue";
import { collapseContextKey, type CollapseItemProps } from "./types";
import Icon from "../Icon/Icon.vue";

defineOptions({
    name:'VkCollapseItem'
})
const props=defineProps<CollapseItemProps>()

// 获取父组件传递过来的数据和事件
const collapseContext=inject(collapseContextKey)
const isActive=computed(()=>collapseContext?.activeNames.value.includes(props.name))

// onUpdated(()=>{
//     console.log('CollapseItem:onUpdated:',collapseContext?.activeNames.value);
// })

// onMounted(()=>{
//     console.log('CollapseItem:onMounted:',collapseContext?.activeNames.value);
// })

const handleClick=()=>{
    if(props.disabled) return
    collapseContext?.handleItemClick(props.name)
}

const transitionEvents:Record<string,(el:HTMLElement)=>void>={
    beforeEnter(el){
        el.style.height=`0px`
        el.style.overflow='hidden'
    },
    enter(el){
        el.style.height=`${el.scrollHeight}px`
    },
    afterEnter(el){
        el.style.height=''
        el.style.overflow=''
    },
    beforeLeave(el){
        el.style.height=`${el.scrollHeight}px`
        el.style.overflow='hidden'
    },
    leave(el){
        el.style.height=`0px`
    },
    afterLeave(el){
        el.style.height=''
        el.style.overflow=''
    },
}

</script>

<style>

</style>