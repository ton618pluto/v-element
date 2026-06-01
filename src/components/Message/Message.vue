<!-- Message.vue -->
<template>
    <Transition @after-leave="destroyComponent" :name="transitionName">
    <!-- <Transition @enter="updateHeight" @after-leave="destroyComponent" :name="transitionName"> -->
        <div class="vk-message" v-show="visible" :class="{
            [`vk-message--${type}`]: type,
            'is-close': showClose
        }" role="alert" ref="messageRef" :style="cssStyle" @mouseenter="clearTimer" @mouseleave="startTimer">
            <div class="vk-message__content">
                <slot>
                    <!-- {{ offset }}-{{ topOffset }}-{{height }}-{{ bottomOffset }} -->
                    <RenderVnode :-v-node="message" v-if="message"></RenderVnode>
                </slot>
            </div>
            <div class="vk-message__close" v-if="showClose">
                <!-- <Icon icon="xmark" @click.stop="$event => visible = false"></Icon> -->
                <Icon icon="xmark" @click.stop="() => visible = false"></Icon>
            </div>
        </div>
    </Transition>
</template>

<script lang="ts" setup>
import type { MessageProps } from './types';
import RenderVnode from '../Common/RenderVnode';
import Icon from '../Icon/Icon.vue';
import { computed, onMounted, ref,nextTick,watch} from 'vue';
import { getLastBottomOffset } from './method';
import useEventListener from '@/hooks/useEventListener';

defineOptions({
    name:'VkMessage'
})
// 引入props
const props = withDefaults(defineProps<MessageProps>(), {
    duration: 3000,
    type: 'info',
    offset: 20,
    transitionName: 'fade-up',
})
const visible = ref(false)
// watch(visible, (newValue) => {
//     if (!newValue) {
//         // 销毁组件
//         props.onDestroy()
//     }
// })
// const prevInstance=getLastInstance()
// console.log('prev',prevInstance);
/* 进行位置计算的相关操作 start */
const messageRef = ref<HTMLDivElement>()
const height = ref(0)   // 这个message的高度
// 上一个message最下边到页面上边界的高度
const lastOffset = computed(() => getLastBottomOffset(props.id))

// 当前message组件应该偏移的高度
const topOffset = computed(() => lastOffset.value + props.offset)

// 给下一个message预留的offset，也就是当前message最下边到页面上边界的高度
const bottomOffset = computed(() => topOffset.value + height.value)
const cssStyle = computed(() => ({
    top: topOffset.value + 'px',
    zIndex: props.zIndex
}))
/* 进行位置计算的相关操作 end */

// 关闭Message
let timer: any = null
function startTimer() {
    if (props.duration == 0) return  // duration为0则不关闭组件
    timer = setTimeout(() => {
        visible.value = false
    }, props.duration)
}

function clearTimer() {
    clearTimeout(timer)
}

// 组件挂载完毕时显示并在duration后关闭组件
onMounted(() => {
    visible.value = true
    // message组件挂载后更新height的值，这里不能直接取，因为visible变为true后DOM还没更新
    nextTick(() => {
        // !非空类型断言，用问号还是会报错，因为不能将undefined赋值给类型为number的height.value
        height.value = messageRef.value!.getBoundingClientRect().height
    })

    startTimer()  // 关闭组件的定时器
})

// 动画完成过程中，更新height
function updateHeight(){
    height.value = messageRef.value!.getBoundingClientRect().height
}

// 动画完成后再销毁组件
function destroyComponent(){
    props.onDestroy()
}

// 添加键盘事件，当按下esc时，message消失
const keyDown = (e: Event) => {
    const event = e as KeyboardEvent

    if (event.code == 'Escape') {
        visible.value = false
    }
}
useEventListener(document, 'keydown', keyDown)

// 将bottomOffset暴露出去
defineExpose({
    bottomOffset,
    visible
})

</script>

<!-- <style>
.vk-message{
    width: max-content;
    position: fixed;
    left: 50%;
    top: 20px;
    transform: translateX(-50%);
    border: 1px solid skyblue;
}
</style> -->
