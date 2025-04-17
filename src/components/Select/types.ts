// Select/types.ts
import type { VNode } from "vue";

// 每个选项的数据格式
export type SelectTypeValue=number|string
export interface SelectOption{
    label:string;
    value:SelectTypeValue;
    disabled?:boolean;
}

// 定义返回VNode的函数
export type RenderLabelFunc=(val:SelectOption)=>VNode
// 定义用户筛选的函数
export type CustomFilterFunc=(val:string)=>SelectOption[]
export type CustomFilterRemoteFunc=(val:string)=>Promise<SelectOption[]>

export interface SelectProps{
    modelValue:SelectTypeValue;
    // 选项数组
    options?:SelectOption[];
    // 一些表单的基本属性
    placeholder:string;
    disabled?:boolean;
    clearable?:boolean;  // 是否支持清空选择的选项
    renderLabel?:RenderLabelFunc;   // 支持用VNode渲染Label
    filterable?:boolean;   // 支持输入筛选option
    filterMethod?:CustomFilterFunc; // 支持用户自定义筛选函数
    remote?:boolean;   // 是否支持用户远程搜索
    remoteMethod?:CustomFilterRemoteFunc;  // 支持用户自定义远程搜索函数
}

export interface SelectedStatus{
    inputValue:string;   // 选择的选项的文本
    selectedOption:SelectOption | null;   // 选择的选项
    mousehover:boolean;    // 鼠标是否hover在组件上
    isLoading:boolean;
    highlightIdx:number;
}

export interface SelectEmits{
    (e:'update:modelValue',value:SelectTypeValue):void;
    (e:'change',value:SelectTypeValue):void;
    (e:'visible-change',value:boolean):void;
    (e:'clear'):void;
}