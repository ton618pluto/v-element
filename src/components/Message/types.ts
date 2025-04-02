import type { VNode,ComponentInternalInstance } from "vue";
export type MessageType='success'|'info'|'warning'|'danger'

// 定义props
export interface MessageProps{
    message?:string|VNode;
    duration?:number;
    showClose?:boolean;
    type?:MessageType;
    onDestroy:()=>void;
    id:string;
    zIndex:number;
    offset?:number;
    transitionName?:string;
}

// 定义Message组件上下文
export interface MessageContext{
    id:string;
    vnode:VNode;
    vm:ComponentInternalInstance;
    props:MessageProps;
    destroy:()=>void;
}

// 供创建组件的函数使用的Message，因为组件使用者并不需要传入onDestroy
export type CreateMessageProps=Omit<MessageProps,'onDestroy'|'id'|'zIndex'>