import { isRef, onMounted, onUnmounted, unref, watch, type Ref } from "vue";

// 为一个DOM对象添加一个事件及其回调
export default function useEventListener(
    target:EventTarget|Ref<EventTarget|null>,  // 添加Ref类型，可以支持Vue，但这时候一般一开始都为空
    event:string,
    handler:(e:Event)=>any
){
    // 由于target在DOM还没挂载时一开始为ref(null)，可以watch监听其改变后重新添加事件
    if(isRef(target)){  // 如果是ref，则监听该ref
        watch(target,(newValue,oldValue)=>{
            oldValue?.removeEventListener(event,handler)  // 移除旧的对象上的事件
            newValue?.addEventListener(event,handler)   // 添加新的事件到新的对象上
        })
    }else{
        onMounted(()=>{
            target.addEventListener(event,handler)
        })
    }

    // 组件销毁时，移除该事件
    onUnmounted(()=>{
        unref(target)?.removeEventListener(event,handler)
    })
}