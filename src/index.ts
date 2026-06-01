// 导出组件库，src/index.ts
import type { App } from "vue";
import { library } from "@fortawesome/fontawesome-svg-core";
import { faS } from "@fortawesome/free-solid-svg-icons";
import Button from "./components/Button";
import Collapse, { CollapseItem } from "./components/Collapse";
import Dropdown from "./components/Dropdown";
import Form, { FormItem } from "./components/Form";
import Icon from "./components/Icon";
import Input from "./components/Input";
import Message, { createMessage, closeAll as closeAllMessage } from "./components/Message";
import Select from "./components/Select";
import Switch from "./components/Switch";
import Table from "./components/Table";
import Tooltip from "./components/Tooltip";
import VirtualList from "./components/VirtualList";

// 导入样式
import './styles/index.css'
library.add(faS)

const components = [
    Button,
    Collapse,
    CollapseItem,
    Dropdown,
    Form,
    FormItem,
    Icon,
    Input,
    Message,
    Select,
    Switch,
    Table,
    Tooltip,
    VirtualList
]

// 注册所有组件
const install = (app: App) => {
    components.forEach(component => {
        app.component(component.name as string, component)
    })
}

// 将这些组件分别暴露出去，用户可以按需使用
export {
    install,
    Button,
    Collapse,
    CollapseItem,
    Dropdown,
    Form,
    FormItem,
    Icon,
    Message,
    Input,
    Select,
    Switch,
    Table,
    Tooltip,
    VirtualList,
    createMessage,
    closeAllMessage
}

// 用户也可以使用install一键将所有组件都导入
export default{
    install
}
