import { computed, defineComponent, Fragment } from "vue";
import { ref } from "vue";
import type { PropType } from "vue";
import type {Placement,Options} from "@popperjs/core";
import type { MenuOption } from "./types";
import type { TooltipInstance } from "../Tooltip";
import type { DropdownInstance } from "./types";
import Tooltip from "../Tooltip/Tooltip.vue";
export default defineComponent({
    name:'VkDropdown',
    props:{
        placement:{
            type:String as PropType<Placement>,
            default: 'bottom'
        },
        trigger:{
            type:String as PropType<'hover'|'click'>,
            default:'hover'
        },
        transition:{
            type:String,
            default:'fade'
        },
        openDelay:{
            type:Number,
            default:0
        },
        closeDelay:{
            type:Number,
            default:0
        },
        popperOptions:{
            type:Object as PropType<Options>,
        },
        menuOptions:{
            type:Array as PropType<MenuOption[]>
        },
        hideAfterClick:{
            type:Boolean,
            default:true
        },
    },
    emits:['visible-change','select'],
    setup(props,{slots,emit,expose}) {
        const tooltipRef=ref<TooltipInstance|null>(null)
        // 下拉菜单的某一项被点击
        const itemClick=(e:MenuOption)=>{
            if(e.disabled){
                return
            }

            if(props.hideAfterClick){
                tooltipRef.value?.hide()
            }
            emit('select',e)
        }
        const visibleChange=(value:boolean)=>{
            emit('visible-change',value)
        }

        expose<DropdownInstance>({
            show:()=>tooltipRef.value?.show(),
            hide:()=>tooltipRef.value?.hide()
        })
        
        const options=computed(()=>{
            return props.menuOptions?.map(item=>{
                return (
                    <Fragment key={item.key}>
                        {item.divided ? <li role="separator" class="divided-placeholder"></li>:""}
                        <li
                            class={{"vk-dropdown__item":true,'is-disabled':item.disabled,'is-divided':item.divided}}
                            id={`dropdown-item-${item.key}`}
                            onClick={()=>itemClick(item)}
                        >
                            {item.label}
                        </li>
                    </Fragment>
                )
            })
        })

        return ()=>(
            <div class="vk-dropdown">
                <Tooltip
                    trigger={props.trigger}
                    placement={props.placement}
                    popperOptions={props.popperOptions}
                    openDelay={props.openDelay}
                    closeDelay={props.closeDelay}
                    ref={tooltipRef}
                    onVisible-change={visibleChange}
                >
                    {/* 传入DOM结构给插槽,默认插槽和tooltip中的content插槽 */}
                    {{
                        default:()=>slots.default&&slots.default(),
                        content:()=>(
                            <ul class="vk-dropdown__menu">
                                {options.value}
                            </ul>
                        )
                    }}
                </Tooltip>
            </div>
        )
    },
})