// Switch/types.ts
export type SwitchTypeValue=number|string|boolean
export interface SwitchProps{
    modelValue:SwitchTypeValue;
    disabled?:boolean;
    activeText?:string;
    inactiveText?:string;
    activeValue:SwitchTypeValue;
    inactiveValue:SwitchTypeValue;
    name?:string;
    id?:string;
    size?:'small'|'large';
}

export interface SwitchEmits{
    (e:'update:modelValue',value:SwitchTypeValue):void;
    (e:'change',value:SwitchTypeValue):void;
}