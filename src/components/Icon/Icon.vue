<template>
    <i class="vk-icon" :class="{[`vk-icon--${type}`]:type}" :style="customStyles" v-bind="$attrs">
        <font-awesome-icon v-bind="filteredProps"/>
    </i>
</template>

<script setup lang="ts">
import type {IconProps} from './types'
import { omit } from 'lodash-es';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { computed } from 'vue';

defineOptions({
    name:'VkIcon',
    inheritAttrs:false,
})
const props=defineProps<IconProps>()
const filteredProps=computed(()=>omit(props,['type','color'])) // 这里必须要用computed包裹起来，防止props改变时filteredProps不变
const customStyles=computed(()=>{
    return props.color?{color:props.color}:{}
})

</script>