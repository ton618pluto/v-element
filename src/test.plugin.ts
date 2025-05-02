import type { App } from "vue";
import Button from "./components/Button/Button.vue";

const plugins={
    install(app:App){
        // 插件可以给全局注册属性，组件中可以直接使用这些属性
        app.config.globalProperties.$echo=(name:string)=>{
            return `hello ${name}`
        }

        // 插件可以注册全局组件或自定义属性
        app.component('v-button',Button)

        // 插件可以提供全局的provide
        app.provide('test',{message:'from plugin'})
    }
}

export default plugins