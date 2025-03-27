export type ButtonType='primary' | 'success' | 'warning' | 'danger' | 'info'
export type ButtonSize='large' | 'small'
export type NativeType='button' | 'submit' | 'reset'

export interface ButtonProps{
    type?: ButtonType;
    size?: ButtonSize;
    plain?: boolean;
    round?: boolean;
    circle?: boolean;
    disabled?: boolean;
    nativeType?: NativeType;
    autofocus?:boolean;
    icon?:string;
    loading?:boolean;
}

// 将Button组件内的button标签暴露出去
export interface ButtonInstance{
    ref:HTMLButtonElement
}