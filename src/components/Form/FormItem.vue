<!-- FormItem.vue -->
<template>
    <div
        class="vk-form-item"
        :class="{
            'is-error':validateStatus.status==='error',
            'is-success':validateStatus.status==='success',
            'is-loading':validateStatus.loading,
            'is-required':isRequired,
        }"
    >
        <label class="vk-form-item__label">
            <!-- 支持用户自定义表单项的说明，用作用域插槽传出label -->
            <slot name="label" :label="label">
                <!-- 没有传入label插槽时，直接显示label即可 -->
                {{ label }}  
            </slot>
        </label>
        <div class="vk-form-item__content">
            <!-- 这里的插槽用来接收表单组件 -->
            <slot :validate="validate"></slot>
            <div class="vk-form-item__error-msg" v-if="validateStatus.status==='error'">{{ validateStatus.errorMsg }}</div>
        </div>
        <!-- {{ innerValue }}-{{ itemRules }} -->
        <!-- <button @click.prevent="validate">验证</button> -->
    </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, provide, reactive } from 'vue';
import type { FormItemProps } from './types';
import { formContextKey,formItemContextKey } from './types';
import type {FormItemContext,ValidateStatusProp,FormItemInstance} from './types'
import type { FormValidateFailure } from './types';
import { isNil } from 'lodash-es';
import Schema from 'async-validator';
defineOptions({
    name:'VkFormItem',
})

const props=defineProps<FormItemProps>()
const formContext=inject(formContextKey)

// 属性值
const innerValue=computed(()=>{
    const model=formContext?.model
    // isNil当传入的是null或undefined返回true，因为用户传入的props可能是空字符串或者是0
    if(model&&props.prop&&!isNil(model[props.prop])){
        return model[props.prop]
    }else{
        return null
    }
})
/* 重置状态 start */
// 校验状态
const validateStatus:ValidateStatusProp=reactive({
    status:'init',
    errorMsg:'',
    loading:false,
})
let initialValue:any=null

// 清除校验状态
const clearValidate=()=>{
    validateStatus.status='init'
    validateStatus.errorMsg=''
    validateStatus.loading=false
}

// 恢复表单初始状态包括了重置校验状态
const resetField=()=>{
    clearValidate()
    const model=formContext?.model
    if(model&&props.prop&&!isNil(model[props.prop])){
        model[props.prop]=initialValue
    }
}

/* 重置状态 end */


// 属性的校验规则
const itemRules=computed(()=>{
    const rules=formContext?.rules
    if(rules&&props.prop&&rules[props.prop]){
        return rules[props.prop]
    }else{
        return []
    }
})

// 是否有必选项
const isRequired=computed(()=>{
    return itemRules.value.some(rule=>rule.required)
})

// 根据传入的trigger过滤需要验证的规则
const getTriggerRules=(trigger?:string)=>{
    const rules=itemRules.value
    if(rules){
        return rules.filter(rule=>{
            if(!rule.trigger||!trigger){
                // 如果trigger没传或者说rule里的trigger没写，则这个条件必须要验证
                return true
            }

            // 另一种情况是根据传入的trigger过滤出要验证的条件
            return rule.trigger && (rule.trigger===trigger)
        })
    }else{
        return []
    }
}
// 表单验证
const validate=async (trigger?:string)=>{
    const modelName=props.prop   // 验证的字段名
    const triggeredRules=getTriggerRules(trigger)
    if(triggeredRules.length==0){
        // 说明没有要验证的条件，返回true表示验证成功
        
        return true
    }

    if(modelName){
        const validator=new Schema({
            // [modelName]:itemRules.value
            [modelName]:triggeredRules
        })

        validateStatus.loading=true
        return validator.validate({[modelName]:innerValue.value})
            .then(()=>{
                validateStatus.status='success'
            })
            .catch((e:FormValidateFailure)=>{
                const {errors}=e
                validateStatus.status='error'
                validateStatus.errorMsg=(errors&&errors.length>0)?(errors[0].message||''):''
                console.log('errors',errors);
                return Promise.reject(e)  // 将FormValidteFailure类型的错误通过Promise返回回去
            })
            .finally(()=>[
                validateStatus.loading=false
            ])
    }
}

// FormItem的上下文信息
const context:FormItemContext={
    validate,
    prop:props.prop||'',
    clearValidate,    // 清除校验结果
    resetField,     // 重置所有表单项的状态
}
provide(formItemContextKey,context)

// 添加当前FormItem到Form的fields中
onMounted(()=>{
    initialValue=innerValue.value
    if(props.prop){
        formContext?.addField(context)   
    }
})

// 删除当前FormItem
onUnmounted(()=>{
    formContext?.removeField(context)
})

// 暴露FormItem实例供用户使用
defineExpose<FormItemInstance>({
    validateStatus,
    validate,
    resetField,
    clearValidate
})
</script>