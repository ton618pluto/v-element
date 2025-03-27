<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Button from './components/Button/Button.vue';
import Collapse from './components/Collapse/Collapse.vue';
import CollapseItem from './components/Collapse/CollapseItem.vue';
import Icon from './components/Icon/Icon.vue';
import Tooltip from './components/Tooltip/Tooltip.vue';
import type {ButtonInstance} from './components/Button/types'
import type { TooltipInstance } from './components/Tooltip/types';
// import type {Options} from '@popperjs/core'
const buttonRef=ref<ButtonInstance | null>(null)
const toolTipRef=ref<TooltipInstance | null>(null)
// const popperOptions:Partial<Options>={
//   placement:'right-start',
//   strategy:'fixed'
// }

const openValue=ref(['a'])
const size=ref<any>('3x')
const trigger=ref<any>('click')

const testButton=()=>{
  alert('我是Button组件')
}

// 控制tooltip显示与否
const open=()=>{
  toolTipRef.value?.show()
}

const close=()=>{
  toolTipRef.value?.hide()
}

// const testTooltipVisible=(val:boolean)=>{
//   console.log(val);
// }
onMounted(()=>{
  // if (buttonRef.value){
  //   console.log('buttonRef',buttonRef.value.ref);
  // }

  setTimeout(()=>{
    openValue.value=['a','b']
    // openValue.value.push('b')
    size.value='2xl'
    // trigger.value='hover'
  },2000)
})
</script>

<template>
  <header>
    <Icon :icon="['fas', 'user-secret']" />
    <Icon icon="arrow-up" :size="size" spin type="success" color="wheat"/>
    <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef manual style="width: 150px;margin-left: 150px;"> -->
    <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef manual :popper-options="popperOptions" style="width: 150px;margin-left: 150px;"> -->
    <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="width: 150px;margin-left: 150px;" :open-delay="0.05" :close-delay="0.05"> -->
    <!-- <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="border: 2px solid pink;margin-left: 150px;" v-on:visible-change="testTooltipVisible"> -->
    <Tooltip placement="right" :trigger="trigger" ref=toolTipRef style="border: 2px solid pink;margin-left: 150px;">
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125"  style="border: 2px solid skyblue;"/>
      <template #content><h1>hello tooltip</h1></template>
    </Tooltip>
  </header>
  <br>

  <main>
    <div>
      <Button ref="buttonRef" @click="testButton">test Button</Button>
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

<style scoped>
</style>
