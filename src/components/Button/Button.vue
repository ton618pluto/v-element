<template>
    <button
        ref="_ref"
        class="vk-button"
        :class="{
            [`vk-button--${type}`]:type,  /* 动态绑定class */
            [`vk-button--${size}`]:size,
            'is-plain':plain,
            'is-round':round,
            'is-circle':circle,
            'is-disabled':disabled,
            'is-loading':loading,
        }"
        :disabled="disabled || loading"
        :autofocus="autofocus"
        :type="nativeType"
    >
        <Icon spin icon="spinner" v-if="loading"></Icon>
        <Icon :icon="icon" v-if="icon"></Icon>
        <!-- 若插槽没内容，则不要span，以免使[class*=vk-icon] + span选择器影响布局 -->
        <span v-if="$slots.default">
            <slot />
        </span>
    </button>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import type {ButtonProps} from './types'
import Icon from '../Icon/Icon.vue';
defineOptions({
    name:'VkButton'
})
withDefaults(defineProps<ButtonProps>(),{
    nativeType:'button'
})
const _ref=ref<HTMLButtonElement>()
defineExpose({
    ref:_ref
})
</script>

<style scoped>
/* .vk-button{
    --main-bg-color:wheat; 
    background-color: var(--main-bg-color);
} */
</style>