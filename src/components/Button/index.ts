// Button组件的入口文件

// 由于组件本身也是一个对象，可以为其添加一个install方法
// 让其作为插件来使用
import type { App } from "vue";
import Button from "./Button.vue";

Button.install=(app:App)=>{
    app.component(Button.name as string,Button)
}

// 导出Button组件和types文件
export default Button
export * from './types'