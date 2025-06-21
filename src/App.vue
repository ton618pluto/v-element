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
      <Collapse v-model="openValue" accordion>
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
