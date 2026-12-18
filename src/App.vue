<template>
  <div v-if="showVirtualListPlayground" class="app-page-switch">
    <div class="app-page-switch__toolbar">
      <Button type="primary" plain @click="showVirtualListPlayground = false">
        返回组件示例页
      </Button>
    </div>
    <VirtualListPlayground />
  </div>

  <template v-else>
    <!-- <Message message="hello world!....." :duration="0" show-close></Message> -->
    <header>
      <!-- <Icon :icon="['fas', 'user-secret']" /> -->
      <!-- <Icon icon="arrow-up" :size="size" spin type="success" color="wheat"/> -->
      <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef manual style="width: 150px;margin-left: 150px;"> -->
      <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef manual :popper-options="popperOptions" style="width: 150px;margin-left: 150px;"> -->
      <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="width: 150px;margin-left: 150px;" :open-delay="5" :close-delay="5"> -->
      <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="border: 2px solid pink;margin-left: 150px;" v-on:visible-change="testTooltipVisible"> -->
      <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="border: 2px solid pink;margin-left: 150px;">
         <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125"  style="border: 2px solid skyblue;"/>
        <template #content><h1>hello tooltip</h1></template>
      </Tooltip> -->
      <Dropdown
        placement="bottom"
        :trigger="trigger"
        :menu-options="menuOptions"
        ref="dropdownInstance"
        @select="getClickItem"
        style="margin-left: 150px;"
      >
      <!-- <Dropdown placement="bottom" :trigger="trigger" :menu-options="menuOptions" ref="dropdownRef" manual> -->
        <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125"  style="border: 2px solid skyblue;"/>
      </Dropdown>
    </header>
    <br>

    <main>
      <div>
        <FuncComponent></FuncComponent>
      </div>
      <div>
        <!-- {{ $echo('world!!') }}&nbsp;&nbsp; -->
        <v-button type="success">成功了!!</v-button>
        <Button ref="buttonRef" @click="testButton">新增一个message</Button>
        <Button plain @click="open">Plain Button</Button>
        <Button @click="close" round>Round Button</Button>
        <Button circle>VK</Button>
        <Button disabled>Disabled Button</Button>
      </div>
      <div style="margin: 20px 0;">
        <Button>Default</Button>
        <Button type="primary">Primary</Button>
        <Button type="success">Success</Button>
        <Button type="info">Info</Button>
        <Button type="warning">Warning</Button>
        <Button type="danger">Danger</Button>
      </div>
      <div>
        <Button plain>Plain</Button>
        <Button type="primary" plain>Primary</Button>
        <Button type="success" plain>Success</Button>
        <Button type="info" plain>Info</Button>
        <Button type="warning" plain>Warning</Button>
        <Button type="danger" plain>Danger</Button>
        <Button icon="arrow-up" circle></Button>
      </div>
      <div style="margin: 20px 0;">
        <Button size="large" loading>Loading</Button>
        <Button size="large" icon="arrow-up">icon</Button>
      </div>
      <div style="margin: 24px 0;">
        <div class="app-entry-card">
          <div>
            <h2>VirtualList 展示页</h2>
            <p>单独查看父组件全量累积和窗口化保留两种远程分页策略。</p>
          </div>
          <Button type="primary" @click="showVirtualListPlayground = true">
            打开 VirtualList Demo
          </Button>
        </div>
      </div>
      <div>
        <Table
          :columns="tableColumns"
          :data="tableData"
          stripe
          border
          selection="multiple"
          @selection-change="handleSelectionChange"
          @sort-change="handleSortChange"
        ></Table>
      </div>
      <div>
        <Collapse v-model="openValue"      @change="changeCollapse">
          <CollapseItem name="a" title="title a">
            <!-- 具名插槽，将下面的内容放入name为title的插槽中 -->
            <template #title>
              <h1>title a</h1>
            </template>
            <h1>headline title</h1>
            <div>this is content</div>
          </CollapseItem>
          <CollapseItem name="b" title="title b">
            <div>this is test b</div>
          </CollapseItem>
          <CollapseItem name="c" title="title c disabled" disabled>
            <div>this is test c</div>
          </CollapseItem>
        </Collapse>
        {{ openValue }}
      </div>
    </main>
    <hr>
  </template>
</template>

<script setup lang="ts">
import { onMounted, ref, h, inject } from 'vue'
import FuncComponent from './FuncComponent'
import Button from './components/Button/Button.vue'
import Collapse from './components/Collapse/Collapse.vue'
import CollapseItem from './components/Collapse/CollapseItem.vue'
import Tooltip from './components/Tooltip/Tooltip.vue'
import Icon from './components/Icon/Icon.vue'
import Table from './components/Table/Table.vue'
import type { ButtonInstance } from './components/Button/types'
import Dropdown from './components/Dropdown/Dropdown.vue'
import type { DropdownInstance } from './components/Dropdown/types'
import type { MenuOption } from './components/Dropdown/types'
import { createMessage } from './components/Message/method'
import Message from './components/Message/Message.vue'
import VirtualListPlayground from './examples/VirtualListPlayground.vue'

const showVirtualListPlayground = ref(false)
const buttonRef = ref<ButtonInstance | null>(null)
const dropdownRef = ref<DropdownInstance | null>(null)

const openValue = ref(['a'])
const size = ref<any>('3x')
const trigger = ref<any>('hover')

const testButton = () => {
  createMessage({ message: 'hello world1', duration: 2000, type: 'success' })
}

// 控制tooltip显示与否
const open = () => {
  dropdownRef.value?.show()
}

const close = () => {
  dropdownRef.value?.hide()
}

// 测试dropdown点击菜单
const getClickItem = (item: any) => {
  console.log(item)
}

console.log(inject('test'))

// 打印dropdown
function changeCollapse(activenames: (string | number)[]) {
  setTimeout(() => {
    console.log('activenames', activenames)
  }, 5000)
}

const menuOptions: MenuOption[] = [
  { key: 0, label: h('b', 'this is a VNode') },
  { key: 1, label: 'item2', disabled: true },
  { key: 2, label: 'item3', divided: true },
  { key: 3, label: 'item4' }
]

const tableColumns = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true },
  { key: 'address', title: 'Address' },
  { key: 'action', title: 'Action' }
]

const tableData = [
  { name: 'Tom', age: 20, address: 'Beijing' },
  { name: 'Lucy', age: 18, address: 'Shanghai' },
  { name: 'Jack', age: 25, address: 'Guangzhou' },
  { name: 'Alice', age: 22, address: 'Shenzhen' },
  { name: 'Bob', age: 30, address: 'Hangzhou' }
]

const handleSelectionChange = (rows: any[]) => {
  console.log('selection-change:', rows)
}

const handleSortChange = (key: string, order: 'asc' | 'desc') => {
  console.log('sort-change:', key, order)
}

onMounted(() => {
  createMessage({ message: 'hello world1', duration: 0 })
  createMessage({ message: 'hello world2', duration: 2000, showClose: true, type: 'success' })
  createMessage({ message: 'hello world3', duration: 0, showClose: true, type: 'danger' })
  createMessage({ message: 'hello world4', duration: 0, showClose: true, type: 'warning' })

  setTimeout(() => {
    openValue.value = ['a', 'b']
    size.value = '2xl'
  }, 2000)
})
</script>

<style scoped>
.app-page-switch__toolbar {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 16px 24px 0;
  background: transparent;
}

.app-entry-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  border: 1px solid #dbe3ee;
  border-radius: 18px;
  background: linear-gradient(135deg, #f8fafc, #eef7ff);
}

.app-entry-card h2 {
  margin: 0 0 8px;
  font-size: 22px;
}

.app-entry-card p {
  margin: 0;
  color: #64748b;
}

@media (max-width: 768px) {
  .app-entry-card {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
