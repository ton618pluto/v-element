// components/Common/RenderVnode.ts
import { defineComponent } from "vue";
const RenderVnode=defineComponent({
    props:{
        VNode:{
            // 可以传入字符串，也可以传入一个VNode，VNode的本质就是对象
            type:[String,Object],  
            required:true
        }
    },
    setup(props){
        return ()=> props.VNode
        // 这里的VNode是一个h类型的渲染函数
    }
})

export default RenderVnode