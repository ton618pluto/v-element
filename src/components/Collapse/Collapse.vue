<!-- Collapse.vue -->
<template>
    <div class="vk-collapse">
        <slot/>
    </div>
</template>

<script setup lang="ts">
// import { ref,provide,watch,onUpdated,onMounted} from 'vue';
import { ref,provide,watch} from 'vue';
import {collapseContextKey, type NameType,type CollapseProps,type CollapseEmits} from './types'
defineOptions({
    name:'VkCollapse'
})

const props=defineProps<CollapseProps>()
const emits=defineEmits<CollapseEmits>()

// 父组件provide
const activeNames=ref<NameType[]>(props.modelValue)


// onUpdated(()=>{
//     console.log('Collapse:onUpdated:',activeNames.value);
//     // activeNames.value=props.modelValue
// })

// onMounted(()=>{
//     console.log('Collapse:onMounted:',activeNames.value);
// })
watch(()=>props.modelValue,()=>{
    activeNames.value=props.modelValue
    
    if (props.accordion && activeNames.value.length>1){
        console.warn('accordion mode should only have one active item')
    }
})
if (props.accordion && activeNames.value.length>1){
    console.warn('accordion mode should only have one active item')
}

// 更新activeNames的值并发射自定义事件
const handleItemClick=(item: NameType)=>{
    /* 更新activeNames start */
    let _activeNames=[...activeNames.value]
    if(props.accordion){
        _activeNames=[activeNames.value[0]==item?'':item]
        activeNames.value=_activeNames
    }else{
        const index=_activeNames.indexOf(item)
        if (index>-1){
            _activeNames.splice(index,1)
        }else{
            _activeNames.push(item)
        }
        activeNames.value=_activeNames
    }
    /* 更新activeNames end */

    // 发射自定义事件
    emits('update:modelValue',_activeNames)
    emits('change',_activeNames)
}

// const handleItemClick=(item:NameType)=>{
//     if(props.accordion){
//         activeNames.value=[activeNames.value[0]==item?'':item]
//     }else{
//         const index=activeNames.value.indexOf(item)
//         if (index>-1){
//             activeNames.value.splice(index,1)
//         }else{
//             activeNames.value.push(item)
//         }
//     }

//     emits('update:modelValue',activeNames.value)
//     emits('change',activeNames.value)
// }

// 这里为什么使用provide和inject？
provide(collapseContextKey,{
    activeNames,
    handleItemClick
})

</script>