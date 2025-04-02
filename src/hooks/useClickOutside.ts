import { onMounted, onUnmounted, type Ref } from "vue"

// 点击目标容器以外的区域时，应该触发的回调
const useClickOutside=(containerElement:Ref<HTMLElement|undefined>,callback:()=>void)=>{
    // 事件监听的回调
    const handler=(e:MouseEvent)=>{
        // console.log('handler',e);
        
        if(containerElement.value&&e.target){
            if(!containerElement.value.contains(e.target as HTMLElement)){
                callback()
            }
        }
    }

    onMounted(()=>{
        document.addEventListener('click',handler)
    })

    onUnmounted(()=>{
        // document.addEventListener('click',handler)
        document.removeEventListener('click',handler)
    })
}

export default useClickOutside