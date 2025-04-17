<template>
    <div
        class="vk-switch"
        :class="{
            'is-disabled':disabled,
            'is-checked':checked,
            [`vk-switch--${size}`]:size
        }"
        @click="switchValue"
    >
        <input
            class="vk-switch__input"
            ref="input"
            type="checkbox"
            role="switch"
            :name="name"
            :disabled="disabled"
            @keydown.enter="switchValue"
        />
        <div class="vk-switch__core">
            <div class="vk-switch__core-inner">
                <span class="vk-switch__core-inner-text" v-if="activeText||inactiveText">
                    {{ checked?activeText:inactiveText }}
                </span>
            </div>
            <div class="vk-switch__core-action"></div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import type { SwitchProps,SwitchEmits } from './types';
defineOptions({
    name:'VkSwitch',
    inheritAttrs:false
})
const props=withDefaults(defineProps<SwitchProps>(),{
    activeValue:true,
    inactiveValue:false,
})
const emits=defineEmits<SwitchEmits>()
const input=ref<HTMLInputElement>()

const innerValue=ref(props.modelValue)  // 可能是number\string\boolean
const checked=computed(()=>innerValue.value===props.activeValue)  // 始终是boolean

// 转换开关的值
const switchValue=()=>{
    if(props.disabled) return
    const newValue=checked.value?props.inactiveValue:props.activeValue
    innerValue.value=newValue
    emits('update:modelValue',newValue)
    emits('change',newValue)
}

// 当checked改变时，input标签的checked也改变
watch(checked,newValue=>{
    input.value!.checked=newValue
})

watch(()=>props.modelValue,newValue=>{
    innerValue.value=newValue
})

onMounted(()=>{
    input.value!.checked=checked.value
})
</script>