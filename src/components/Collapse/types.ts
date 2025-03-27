import type { Ref,InjectionKey } from "vue";

export type NameType=string | number

export interface CollapseProps{
    modelValue:NameType[];  // 控制哪个item展开
    accordion?:boolean;   // 是否开启手风琴模式
}

export interface CollapseItemProps{
    name:NameType;   // 可以作为id
    title?:string;  // item的标题
    disabled?:boolean;   // 这一项item是否可以展开
}

export interface CollapseContext{
    activeNames:Ref<NameType[]>;
    handleItemClick:(name:NameType)=>void;
}

export interface CollapseEmits{
    (e:'update:modelValue',values:NameType[]):void;
    (e:'change',values:NameType[]):void;
}

// 使用provide/inject提供一个键值对，用Symbol可以避免重名
export const collapseContextKey:InjectionKey<CollapseContext>=Symbol('collapseContextKey')