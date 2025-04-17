<template>
    <div
        class="vk-select"
        :class="{
            'is-disabled':disabled
        }"
        @click="toggleDropdown"
        @mouseenter="status.mousehover=true"
        @mouseleave="status.mousehover=false"
    >
        <Tooltip placement="bottom-start" manual ref="tooltipRef" :popper-options="popperOptions" @click-outside="controlDropdown(false)">
            <!-- Input组件作为trigger -->
            <Input
                ref="inputRef"
                v-model="status.inputValue"
                :disabled="disabled"
                :placeholder="filteredPlaceholder"
                :readonly="!filterable || !isDropdownShow"
                @input="debounceOnFilter"
                @keydown="hanleKeydown"
            >
                <template #suffix>
                    <Icon icon="circle-xmark" class="vk-input__clear" v-if="showClearIcon" @click.stop="onClear" @mousedown.prevent="NOOP"></Icon>
                    <Icon icon="angle-down" class="header-angle" :class="{'is-active':isDropdownShow}" v-else></Icon>
                </template>
            </Input>
            <template #content>
                <div class="vk-select__loading" v-if="status.isLoading">
                    <Icon icon="spinner" spin></Icon>
                </div>
                <div class="vk-select__nodata" v-else-if="filterable&&filteredOptions.length==0">
                    no matching data!
                </div>
                <!-- 下拉菜单选项填入popper中 -->
                <ul class="vk-select__menu" v-else>
                    <template v-for="(item,index) in filteredOptions" :key="index">
                        <li
                            class="vk-select__menu-item"
                            :class="{
                                'is-disabled':item.disabled,
                                'is-selected':item.value===status.selectedOption?.value,
                                'is-highlighted':index==status.highlightIdx
                            }"
                            :id="`slect-item-${item.value}` "
                            @click.stop="itemSelect(item)"
                        >
                            <!-- {{ item.label }} -->
                            <RenderVnode :VNode="renderLabel?renderLabel(item):item.label"></RenderVnode>
                            <!-- <span v-if="item.value===status.selectedOption?.value">selected</span> -->
                        </li>
                    </template>
                </ul>
            </template>
        </Tooltip>
    </div>
</template>
<script setup lang="ts">
import type { SelectProps,SelectEmits,SelectOption,SelectedStatus,SelectTypeValue } from './types';
import { isFunction,debounce } from 'lodash-es';
import RenderVnode from '../Common/RenderVnode';
import Tooltip from '../Tooltip/Tooltip.vue';
import type { TooltipInstance } from '../Tooltip/types';
import type { InputInstance } from '../Input/types';
import Input from '../Input/Input.vue';
import { computed, reactive, ref, watch } from 'vue';
import Icon from '../Icon/Icon.vue';

defineOptions({
    name:'VkSelect'
})
const props=withDefaults(defineProps<SelectProps>(),{
    options:()=>[], // 当赋值数组默认值时，使用getter的方式
    disabled:false,
    clearable:false
})
const emits=defineEmits<SelectEmits>()

const findOption=(value:SelectTypeValue)=>{
    const option=props.options.find(item=>item.value==value)
    return option?option:null
}
let initialOption=findOption(props.modelValue)
watch(()=>props.modelValue,(newValue)=>{
    initialOption=findOption(newValue)
    status.inputValue=initialOption!.label
})

const status=reactive<SelectedStatus>({
    inputValue:initialOption?initialOption.label:'',
    selectedOption:initialOption,
    mousehover:false,
    isLoading:false,
    highlightIdx:-1,
})
const isDropdownShow=ref(false)
const tooltipRef=ref<TooltipInstance>()
const inputRef=ref<InputInstance>()
const popperOptions: any = {
  modifiers: [
    {
      name: 'offset',
      options: {
        offset: [0, 9],
      },
    },
    {
      name: "sameWidth",
      enabled: true,
      fn: ({ state }: { state: any }) => {
          state.styles.popper.width = `${state.rects.reference.width}px`;
      },
      phase: "beforeWrite",
      requires: ["computeStyles"],
    }
  ],
}

/* 筛选相关逻辑 start */
const filteredOptions=ref(props.options)
watch(()=>props.options,(newValue)=>{
    filteredOptions.value=newValue
})
// 防抖相关
const timeout=computed(()=>props.remote?300:0)
const debounceOnFilter=debounce(()=>{
    onFilter()
},timeout.value)

// 过滤对应的选项
async function generateFilteredOptions(searchValue:string){
    if(!props.filterable) return
    if(props.filterMethod&&isFunction(props.filterMethod)){
        filteredOptions.value=props.filterMethod(searchValue)
    }else if(props.remoteMethod&&isFunction(props.remoteMethod)){
        try {
            status.isLoading=true
            filteredOptions.value=await props.remoteMethod(searchValue)
        } catch (error) {
            console.error(error)
            filteredOptions.value=[]
        }finally{
            status.isLoading=false
        }
    }else{
        filteredOptions.value=props.options.filter(item=>item.label.includes(searchValue))
    }
    status.highlightIdx=-1// 由于每次打开后，filteredOption可能会变少（变多也有可能），因此下次再打开时当前的hightlightIdx不一定不会越界，所以需要重置为-1
}

const onFilter=()=>{
    generateFilteredOptions(status.inputValue)
}
/* 筛选相关逻辑 end */

// 显示清空图标的相关逻辑
const showClearIcon=computed(()=>{
    return status.mousehover
    && props.clearable
    && status.selectedOption
    && status.inputValue.trim()!==''
})

// 清空选项
const onClear=()=>{
    status.inputValue=''
    status.selectedOption=null
    emits('clear')
    emits('change','')
    emits('update:modelValue','')
}

// 事件占位符
const NOOP=()=>{}

// 选择选项后进行显示
const itemSelect=(item:SelectOption)=>{
    if(item.disabled) return
    status.inputValue=item.label
    status.selectedOption=item
    emits('change',item.value)
    emits('update:modelValue',item.value)
    inputRef.value?.ref.focus()
    controlDropdown(false)  // 关闭下拉菜单
}

const filteredPlaceholder=computed(()=>{
    // 当开启filter且选择过option且下拉菜单选项打开时，才显示上次选择的option
    return (props.filterable&&status.selectedOption&&isDropdownShow.value)?status.selectedOption.label:props.placeholder
})

// 控制下拉菜单的显示
const controlDropdown=(show:boolean)=>{
    if(show){
        // filter模式下，需要清空inputValue
        if(props.filterable&&status.selectedOption){
            status.inputValue=''
            
        }
        // 当过滤后，再次点击时生成的选项应为全部，所以需要重新生成
        if(props.filterable){
            generateFilteredOptions(status.inputValue)
        }

        tooltipRef.value?.show()
    }else{

        // filter模式下，关闭菜单需要显示已经选择的选项
        if(props.filterable&&status.selectedOption){
            status.inputValue=status.selectedOption.label
        }
        tooltipRef.value?.hide()
        status.highlightIdx=-1  // 由于每次关闭后，filteredOption可能会变少（变多也有可能），因此下次再打开时当前的hightlightIdx不一定不会越界，所以需要重置为-1
    }

    isDropdownShow.value=show
    emits('visible-change',show)
}

// 切换下拉菜单的显示与否
const toggleDropdown=()=>{
    if(props.disabled){
        return
    }
    if(isDropdownShow.value){
        controlDropdown(false)
    }else{
        controlDropdown(true)
    }
}

// 键盘相关
const hanleKeydown=(e:KeyboardEvent)=>{
    switch(e.key){
        case 'Enter':
            if(!isDropdownShow.value){
                controlDropdown(true)
            }else{
                const option=status.highlightIdx!=-1?filteredOptions.value[status.highlightIdx]:null
                if(option){
                    itemSelect(option)
                }else{
                    controlDropdown(false)
                }
            }
            break;
        case 'Escape':
            if(isDropdownShow.value){
                controlDropdown(false)
            }
            break;
        case 'ArrowUp':
            e.preventDefault()  // 防止按上下键盘时浏览器的滚动条滚动
            if(filteredOptions.value.length>0){
                if(status.highlightIdx==-1||status.highlightIdx==0){
                    status.highlightIdx=filteredOptions.value.length-1
                }else{
                    status.highlightIdx--
                }
            }
            break;
        case 'ArrowDown':
            e.preventDefault()  // 防止按上下键盘时浏览器的滚动条滚动
            if(filteredOptions.value.length>0){
                if(status.highlightIdx==filteredOptions.value.length-1){
                    status.highlightIdx=0
                }else{
                    status.highlightIdx++
                }
            }
            break;
        default:
            break;
    }
}
</script>