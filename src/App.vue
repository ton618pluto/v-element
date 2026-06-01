<template>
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
    <div style="margin: 32px 0;">
      <h2>VirtualList Fixed</h2>
      <VirtualList
        :items="virtualFixedItems"
        :height="280"
        item-key="id"
        :sizing="{ mode: 'fixed', itemSize: 48 }"
        :overscan="4"
        style="border: 1px solid #dcdfe6; border-radius: 8px;"
      >
        <template #default="{ item, index }">
          <div
            :style="{
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              boxSizing: 'border-box',
              borderBottom: '1px solid #ebeef5',
              background: index % 2 === 0 ? '#ffffff' : '#fafafa'
            }"
          >
            <span>{{ item.label }}</span>
            <span style="color: #909399;">#{{ item.id }}</span>
          </div>
        </template>
      </VirtualList>
    </div>
    <div style="margin: 32px 0;">
      <h2>VirtualList Dynamic</h2>
      <VirtualList
        :items="virtualDynamicItems"
        :height="320"
        item-key="id"
        :sizing="{ mode: 'dynamic', estimateSize: 88 }"
        :overscan="5"
        style="border: 1px solid #dcdfe6; border-radius: 8px; background: #f8fafc;"
      >
        <template #default="{ item, measureRef }">
          <div
            :ref="measureRef"
            style="padding: 14px 16px; box-sizing: border-box; border-bottom: 1px solid #e5e7eb;"
          >
            <div style="display: flex; justify-content: space-between; gap: 12px;">
              <strong>{{ item.title }}</strong>
              <span style="color: #909399;">{{ item.tag }}</span>
            </div>
            <p style="margin: 8px 0 0; line-height: 1.7; color: #606266;">
              {{ item.content }}
            </p>
            <div
              v-if="item.metrics.length"
              style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;"
            >
              <span
                v-for="metric in item.metrics"
                :key="metric"
                style="padding: 4px 10px; border-radius: 999px; background: #e0f2fe; color: #0369a1; font-size: 12px;"
              >
                {{ metric }}
              </span>
            </div>
            <div
              v-if="item.note"
              style="margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: #fff7ed; color: #9a3412; line-height: 1.6;"
            >
              {{ item.note }}
            </div>
          </div>
        </template>
      </VirtualList>
    </div>
    <div style="margin: 32px 0;">
      <h2>VirtualList Remote Append</h2>
      <VirtualList
        :items="remoteAppendItems"
        :height="280"
        item-key="id"
        :sizing="{ mode: 'fixed', itemSize: 48 }"
        :overscan="4"
        :has-more-after="remoteAppendHasMore"
        :loading-after="remoteAppendLoading"
        :preload-after="4"
        style="border: 1px solid #dcdfe6; border-radius: 8px; background: #fff;"
        @load-more-after="loadMoreAfter"
      >
        <template #default="{ item }">
          <div
            style="height: 48px; display: flex; align-items: center; justify-content: space-between; padding: 0 16px; box-sizing: border-box; border-bottom: 1px solid #ebeef5;"
          >
            <span>{{ item.label }}</span>
            <span style="color: #909399;">async append</span>
          </div>
        </template>
        <template #loading-after>
          <div
            style="height: 56px; display: flex; align-items: center; justify-content: center; color: #909399; background: #fafafa; border-top: 1px solid #ebeef5;"
          >
            Loading next page...
          </div>
        </template>
      </VirtualList>
    </div>
    <div style="margin: 32px 0;">
      <h2>VirtualList Remote History</h2>
      <VirtualList
        :items="remoteHistoryItems"
        :height="320"
        item-key="id"
        :sizing="{ mode: 'dynamic', estimateSize: 80 }"
        :overscan="4"
        :has-more-before="remoteHistoryHasMore"
        :loading-before="remoteHistoryLoading"
        :preload-before="2"
        preserve-scroll-on-prepend
        style="border: 1px solid #dcdfe6; border-radius: 8px; background: #f8fafc;"
        @load-more-before="loadMoreBefore"
      >
        <template #loading-before>
          <div
            style="height: 56px; display: flex; align-items: center; justify-content: center; color: #909399; background: #fafafa; border-bottom: 1px solid #ebeef5;"
          >
            Loading history...
          </div>
        </template>
        <template #default="{ item, measureRef }">
          <div
            :ref="measureRef"
            style="padding: 14px 16px; box-sizing: border-box; border-bottom: 1px solid #e5e7eb; background: #fff;"
          >
            <div style="display: flex; justify-content: space-between; gap: 12px;">
              <strong>{{ item.title }}</strong>
              <span style="color: #909399;">history</span>
            </div>
            <p style="margin: 8px 0 0; line-height: 1.7; color: #606266;">
              {{ item.content }}
            </p>
          </div>
        </template>
      </VirtualList>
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
<script setup lang="ts">
import { onMounted, ref,h,inject } from 'vue';
import FuncComponent from './FuncComponent'
import Button from './components/Button/Button.vue';
import Collapse from './components/Collapse/Collapse.vue';
import CollapseItem from './components/Collapse/CollapseItem.vue';
import Tooltip from './components/Tooltip/Tooltip.vue';
import Icon from './components/Icon/Icon.vue';
import Table from './components/Table/Table.vue';
import VirtualList from './components/VirtualList/VirtualList.vue';
// import Tooltip from './components/Tooltip/Tooltip.vue';
import type {ButtonInstance} from './components/Button/types'
// import type { TooltipInstance } from './components/Tooltip/types';
// import Dropdown from './components/Dropdown/Dropdown.vue';
import Dropdown from './components/Dropdown/Dropdown.vue';
import type { DropdownInstance } from './components/Dropdown/types';
import type { MenuOption } from './components/Dropdown/types';
// import Message from './components/Message/Message.vue';
import { createMessage } from './components/Message/method';
import Message from './components/Message/Message.vue';
// import type {Options} from '@popperjs/core'
const buttonRef=ref<ButtonInstance | null>(null)
// const toolTipRef=ref<TooltipInstance | null>(null)
const dropdownRef=ref<DropdownInstance|null>(null)
// const popperOptions:Partial<Options>={
//   placement:'right-start',
//   strategy:'fixed'
// }

const openValue=ref(['a'])
const size=ref<any>('3x')
const trigger=ref<any>('hover')

const testButton=()=>{
  createMessage({message:'hello world1',duration:2000,type:'success'})
}

// 控制tooltip显示与否
const open=()=>{
  // toolTipRef.value?.show()
  dropdownRef.value?.show()
}

const close=()=>{
  // toolTipRef.value?.hide()
  dropdownRef.value?.hide()
}

// 测试dropdown点击菜单
const getClickItem=(item:any)=>{
  console.log(item);
}

console.log(inject('test'));

// 打印dropdown
function changeCollapse(activenames:(string|number)[]){
  setTimeout(()=>{
    console.log('activenames',activenames);
  },5000)
}


// const testTooltipVisible=(val:boolean)=>{
//   console.log(val);
// }

// dropdown相关
const menuOptions:MenuOption[]=[
  {key:0,label:h('b','this is a VNode')}, // label为vnode
  {key:1,label:'item2',disabled:true},
  {key:2,label:'item3',divided:true},
  {key:3,label:'item4'}
]

// Table 示例数据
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

const virtualFixedItems = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  label: `Fixed row ${index + 1}`
}))

const virtualDynamicItems = Array.from({ length: 200 }, (_, index) => ({
  id: index + 1,
  title: `Dynamic card ${index + 1}`,
  tag: index % 2 === 0 ? 'news' : 'update',
  content: `This item uses runtime measurement. ${'Variable height content '.repeat((index % 6) + 1)}`,
  metrics: Array.from({ length: index % 5 }, (_, metricIndex) => `metric-${metricIndex + 1}`),
  note: index % 3 === 0
    ? `Extra note block ${index + 1}. ${'More text for visible height difference. '.repeat((index % 4) + 1)}`
    : ''
}))

const remoteAppendItems = ref(
  Array.from({ length: 20 }, (_, index) => ({
    id: index + 1,
    label: `Remote row ${index + 1}`
  }))
)
const remoteAppendLoading = ref(false)
const remoteAppendHasMore = ref(true)
const remoteAppendNextId = ref(21)

const remoteHistoryItems = ref(
  Array.from({ length: 18 }, (_, index) => {
    const id = 41 + index
    return {
      id,
      title: `Message ${id}`,
      content: `This block simulates history data. ${'Earlier messages can have variable height. '.repeat((index % 4) + 1)}`
    }
  })
)
const remoteHistoryLoading = ref(false)
const remoteHistoryHasMore = ref(true)
const remoteHistoryLowestId = ref(41)

const loadMoreAfter = () => {
  if (remoteAppendLoading.value || !remoteAppendHasMore.value) return
  remoteAppendLoading.value = true

  setTimeout(() => {
    const page = Array.from({ length: 12 }, (_, index) => ({
      id: remoteAppendNextId.value + index,
      label: `Remote row ${remoteAppendNextId.value + index}`
    }))

    remoteAppendItems.value = [...remoteAppendItems.value, ...page]
    remoteAppendNextId.value += page.length
    remoteAppendLoading.value = false

    if (remoteAppendItems.value.length >= 80) {
      remoteAppendHasMore.value = false
    }
  }, 900)
}

const loadMoreBefore = () => {
  if (remoteHistoryLoading.value || !remoteHistoryHasMore.value) return
  remoteHistoryLoading.value = true

  setTimeout(() => {
    const start = remoteHistoryLowestId.value - 8
    const page = Array.from({ length: 8 }, (_, index) => {
      const id = start + index
      return {
        id,
        title: `Message ${id}`,
        content: `Prepended history payload ${id}. ${'Async prepend keeps the viewport stable. '.repeat(((id + 1) % 5) + 1)}`
      }
    })

    remoteHistoryItems.value = [...page, ...remoteHistoryItems.value]
    remoteHistoryLowestId.value = start
    remoteHistoryLoading.value = false

    if (remoteHistoryLowestId.value <= 1) {
      remoteHistoryHasMore.value = false
    }
  }, 900)
}

onMounted(()=>{
  // if (buttonRef.value){
  //   console.log('buttonRef',buttonRef.value.ref);
  // }
  createMessage({message:'hello world1',duration:0})
  createMessage({message:'hello world2',duration:2000,showClose:true,type:'success'})
  createMessage({message:'hello world3',duration:0,showClose:true,type:'danger'})
  createMessage({message:'hello world4',duration:0,showClose:true,type:'warning'})

  setTimeout(()=>{
    // instance.destroy()
    openValue.value=['a','b']
    // openValue.value.push('b')
    size.value='2xl'
    // trigger.value='hover'
  },2000)
})
</script>
