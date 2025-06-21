// methods.ts
import { render,h, shallowReactive } from "vue";
import type { CreateMessageProps } from "./types";
import MessageConstructor from "./Message.vue";
import type { MessageContext } from "./types";
import useZIndex from "@/hooks/useZIndex";
let seed=1
// 变成响应式的，这样当新的message加入时，由于组件中计算属性使用了getLastBottomOffset，
// 而getLastBottomOffset使用了instances时，因此计算属性会重新计算，这样才能正确渲染；
// 如果Instance只是一个普通数组，计算属性就捕获不到这个改变了
const instances:MessageContext[]=shallowReactive([]) 

export const createMessage=(props:CreateMessageProps)=>{
    const id=`message_${seed++}`
    const destory=()=>{
        const idx=instances.findIndex((item)=>item.id===id)
        if(idx==-1) return

        instances.splice(idx,1)  // 删除对应的实例
        render(null,container)  // 当vnode为null时，会清空这个元素原来位置下面的DOM
    }
    const {nextZIndex}=useZIndex()

    const newProps={
        ...props,
        id,
        zIndex:nextZIndex(),
        onDestroy:destory
    }

    const vNode=h(MessageConstructor,newProps) // 用h函数创建一个V组件的Node
    // console.log(vNode);
    
    const container=document.createElement('div')
    render(vNode,container)   // render调用后，message组件的setup开始执行
    
    // 会多出一个div，因此取第一个子孩子
    // !为非空断言操作符，告诉ts这个变量不会是null或者undefined
    // document.body.appendChild(container.firstChild!)
    // console.log(container.firstChild);
    
    document.body.appendChild(container.firstElementChild!)

    // 生成对应message的实例并加入到Instances中
    const vm=vNode.component!  // 类型断言，不会为null

    // 手动销毁实例
    const manualDestroy=()=>{
        const instance=instances.find(item=>item.id==id)
        if(instance){
            instance.vm.exposed!.visible.value=false
        }   
    }

    const instance:MessageContext={
        id,
        vnode:vNode,
        vm,
        props:newProps,
        destroy:manualDestroy
    }

    instances.push(instance)
    

    return instance
}

// 返回最后一个Message实例
export const getLastInstance=()=>{
    return instances.at(-1)
}

// 获取上一个元素的bottomOffset
export const getLastBottomOffset=(id:string)=>{
    const idx=instances.findIndex((item)=>item.id==id)
    // console.log(id,idx,instances.length);  
    // 若instances不是相应式的，render时message的setup开始执行，调用本方法，但此时还没有instances.push(instance)
    // 就会发生找不到的情况
    // 那么先instances.push(instance)，再render(vNode,container)行不行？不行，虽然此时instances会正确，
    // 但是会出现preInstance.vm为null的情况，这是因为vm是异步的，只有等组件创建完毕才能有值，setup的时候组件还没创建完毕呢
    
    if(idx<=0) return 0

    const preInstance=instances[idx-1]  // 之前的最后一个message实例
    const lastBottomOffset=preInstance.vm.exposed!.bottomOffset.value

    return lastBottomOffset
}

// 销毁所有的实例
export const closeAll=()=>{
    instances.forEach(instance=>{
        instance.destroy()
    })
}