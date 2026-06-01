<!-- 模块说明 -->
<template>
  <div
    class="vk-input"
    :class="{
        [`vk-input--${type}`]:type,
        [`vk-input--${size}`]:size,
        'is-disabled':disabled,
        'is-prepend':$slots.prepend,
        'is-append':$slots.prefix,
        'is-suffix':$slots.suffix,
        'is-focus':isFcous
    }"
  >
    <!-- input -->
     <template v-if="type!=='textarea'">
        <!-- prepend slot -->
        <div v-if="$slots.prepend" class="vk-input__prepend">
            <slot name="prepend"></slot>
        </div>
        <div class="vk-input__wrapper">
            <!-- prefix slot -->
            <span v-if="$slots.prefix" class="vk-input__prefix">
                <slot name="prefix"></slot>
            </span>
            <!-- v-bind="attrs"接收透传过来的属性 -->
            <input 
                ref="inputRef"
                v-bind="attrs"
                :type="showPassword?(passwordVisible?'text':'password'):type"
                class="vk-input__inner"
                :disabled="disabled"
                :placeholder="placeholder"
                :readonly="readonly"
                :autofocus="autofocus"
                :autocomplete="autocomplete"
                :form="form"
                v-model="innerValue"
                @input="handlerInput"
                @change="handlerChange"
                @focus="handleFocus"
                @blur="handleBlur"
            />
            <!-- suffix slot -->
            <span v-if="$slots.suffix || showClear || passwordIconVisible" class="vk-input__suffix" @click="keepFocus">
                <slot name="suffix"></slot>
                <Icon
                    class="vk-input__clear"
                    icon="circle-xmark"
                    v-if="showClear"
                    @click="clear"
                    @mousedown.prevent="NOOP"
                />
                <Icon
                    class="vk-input__password"
                    icon="eye"
                    v-if="passwordVisible&&passwordIconVisible"
                    @click="togglePasswordVisible"
                />
                <Icon
                    class="vk-input__password"
                    icon="eye-slash"
                    v-if="!passwordVisible&&passwordIconVisible"
                    @click="togglePasswordVisible"
                />
            </span>
        </div>
        <!-- append slot -->
         <div v-if="$slots.append" class="vk-input__append">
            <slot name="append"></slot>
         </div>
     </template>
     <!-- textarea -->
      <template v-else>
        <textarea
            ref="inputRef"
            v-bind="attrs"
            :disabled="disabled"
            class="vk-textarea__wrapper"
            :placeholder="placeholder"
            :readonly="readonly"
            :autocomplete="autocomplete"
            :autofocus="autofocus"
            :form="form"
            v-model="innerValue"
            @input="handlerInput"
            @change="handlerChange"
        >
        </textarea>
      </template>
  </div>
</template>

<script lang="ts" setup>
import { computed, inject, nextTick, ref ,useAttrs,watch} from 'vue';
import type { InputProps,InputEmits } from './types';
import { formItemContextKey } from '../Form/types';
import Icon from '../Icon/Icon.vue';

defineOptions({
    name:'VkInput',
    inheritAttrs:false
})
const attrs = useAttrs() as Record<string, unknown>
const inputRef=ref<HTMLInputElement|null>(null)

const props=withDefaults(defineProps<InputProps>(),{
    type:'text',
})

const emits=defineEmits<InputEmits>()
const innerValue=ref(props.modelValue)
const formItemContext=inject(formItemContextKey,null)  // 提供一个默认值，不然当单独使用Input组件时，会有警告
const runValidation=(trigger?:string)=>{
    formItemContext?.validate(trigger).catch(e=>console.log(e.errors));
}

watch(()=>props.modelValue,(newValue)=>{
    // 对props.modelValue进行监听，使得在组件外部改变它的值时也能监听到
    innerValue.value=newValue
    // 触发自定义事件
})

/* focus显示清空内容相关 start */
const isFcous=ref(false)
const handleFocus=(event:FocusEvent)=>{
    isFcous.value=true
    emits('focus',event)
}
const handleBlur=(event:FocusEvent)=>{
    isFcous.value=false
    emits('blur',event)
    runValidation('blur')
}
const showClear=computed(()=>{
    // 只有当允许清除且可用且input里有值且聚焦时，清除图标才可见
    return props.clearable&&!props.disabled&&!!innerValue.value&&isFcous.value
})
const NOOP=()=>{}  // 事件占位符
const clear=()=>{
    innerValue.value=''
    emits('update:modelValue','')
    emits('clear')
    emits('input','')
    emits('change','')
}
/* focus显示清空内容相关 end */

const handlerInput=()=>{
    // 发射自定义事件去更新外部值
    emits('update:modelValue',innerValue.value)
    emits('input',innerValue.value)
    runValidation('input')
}
const handlerChange=()=>{
    // 发射自定义事件去更新外部值
    emits('update:modelValue',innerValue.value)
    emits('change',innerValue.value)
    runValidation('change')
}


const keepFocus=async ()=>{
    await nextTick()
    inputRef.value?.focus()
}

/* 支持切换密码显示 start */
const passwordVisible=ref(false)  // 控制是否将密码变成普通文本
const passwordIconVisible=computed(()=>{   // 是否显示控制密码显示的图标
    return props.showPassword&&!props.disabled&&!!innerValue.value
})

// 切换密码和文本
const togglePasswordVisible=()=>{
    passwordVisible.value=!passwordVisible.value
}
/* 支持切换密码显示 end */

defineExpose({
    ref:inputRef
})
</script>
