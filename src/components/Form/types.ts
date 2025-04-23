// Form/types.ts
import type { InjectionKey } from "vue";
import type { RuleItem,ValidateError,ValidateFieldsError } from "async-validator";

// 扩展RuleItem
export interface FormItemRule extends RuleItem{
    trigger?:string;
}
export type FormRules=Record<string,FormItemRule[]>

export interface FormProps{
    model:Record<string,any>;
    rules:FormRules;
}

export interface FormItemProps{
    label:string;     // 表单项的文本说明
    prop?:string;    // 表单验证字段
}

// Form和FormContext的上下文
export interface FormContext extends FormProps{
    addField:(field:FormItemContext)=>void;
    removeField:(field:FormItemContext)=>void;
}

export interface FormItemContext{
    validate:(trigger?:string)=>Promise<any>;
    prop:string;
    resetField:()=>void;
    clearValidate:()=>void;
}
export const formItemContextKey:InjectionKey<FormItemContext>=Symbol('formItemContextKey')

// 表单项验证状态
export interface ValidateStatusProp{
    status:'init'|'success'|'error';
    loading:boolean;
    errorMsg:string;
}

// Form和FormItem的实例
export interface FormInstance{
    validateAll:()=>Promise<any>,
    resetFields:(keys:string[])=>void,
    clearValidate:(keys:string[])=>void,
}

export interface FormItemInstance{
    validateStatus:ValidateStatusProp;
    validate:(trigger?:string)=>Promise<any>;
    resetField:()=>void;
    clearValidate:()=>void;
}

// 表单验证失败的返回对象定义
export interface FormValidateFailure{
    errors:ValidateError[]|null;
    fields:ValidateFieldsError;
}

export const formContextKey:InjectionKey<FormContext>=Symbol('formContextKey')
