import type {VNode} from 'vue'
import type {TooltipProps} from '../Tooltip/types'

export interface MenuOption{
    label:string|VNode;
    key:string|number;
    disabled?:boolean;
    divided?:boolean;
}

// 让该接口继承TooltipProps的属性
export interface DropdownProps extends TooltipProps{
    menuOptions:MenuOption[];
    hideAfterClick?:boolean;  // 控制点击某一项菜单后是否隐藏Dropdown
}

// 定义自定义事件
export interface DropDownEmits{
    (e:'visible-change',value:boolean):void;
    (e:'select',value:MenuOption):void;
}

// 定义暴露的事件
export interface DropdownInstance{
    show:()=>void;
    hide:()=>void;
}