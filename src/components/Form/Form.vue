<!-- Form.vue -->
<template>
    <form class="vk-form">
        <slot></slot>
        <!-- <Button type="primary" @click.prevent="validateAll">验证所有</Button> -->
    </form>
</template>
<script setup lang="ts">
import Button from '../Button/Button.vue';
import { provide } from 'vue';
import type { FormProps,FormContext,FormItemContext,FormValidateFailure,FormInstance } from './types';
import {formContextKey} from './types';
import type { ValidateFieldsError } from 'async-validator';
defineOptions({
    name:'VkForm'
})

// 保存所有的表单项
const fields:FormItemContext[]=[]
const addField:FormContext['addField']=(field:FormItemContext)=>{
    fields.push(field)
}
const removeField=(field:FormItemContext)=>{
    if(field.prop){
        const idx=fields.indexOf(field)
        fields.splice(idx,1)
    }
}

// 验证所有表单
const validateAll=async ()=>{
    let validationErrors:ValidateFieldsError={}
    console.log('validateAll',fields);
    
    for(const field of fields){
        try {
            await field.validate('')
        } catch (e) {
            const error=e as FormValidateFailure
            
            validationErrors={
                ...validationErrors,
                ...error.fields,  // 一个ValidateError类型的数组
            }
        }
    }

    if(Object.keys(validationErrors).length==0) return true
    return Promise.reject(validationErrors)
}

// 清除表单验证状态
const resetFields=(keys:string[]=[])=>{  // keys为需要重置的表单项，不传时重置所有
    const filterArr=keys.length>0?fields.filter(field=>keys.includes(field['prop'])):fields
    filterArr.forEach(field=>field.resetField())
}
const clearValidate=(keys:string[]=[])=>{   // keys为需要重置的表单项，不传时重置所有
    const filterArr=keys.length>0?fields.filter(field=>keys.includes(field['prop'])):fields
    filterArr.forEach(field=>field.clearValidate())
}

// 提供props给FormItem组件
const props=defineProps<FormProps>()
provide(formContextKey,{
    ...props,
    addField,
    removeField,
})

// 暴露Form实例供用户使用
defineExpose<FormInstance>({
    validateAll,   // 校验所有表单项
    resetFields,   // 重置所有表单项为最初状态
    clearValidate,  // 重置所有表单项的校验状态
})
</script>