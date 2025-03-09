<script setup lang="ts">
import { onMounted, ref } from 'vue';
import Button from './components/Button/Button.vue';
import Collapse from './components/Collapse/Collapse.vue';
import CollapseItem from './components/Collapse/CollapseItem.vue';
import Icon from './components/Icon/Icon.vue';
import type {ButtonInstance} from './components/Button/types'
const buttonRef=ref<ButtonInstance | null>(null)
const openValue=ref(['a'])
const size=ref<any>('3x')

onMounted(()=>{
  if (buttonRef.value){
    console.log('buttonRef',buttonRef.value.ref);
  }
  
  // setTimeout(()=>{
  //   openValue.value=['a','b']
  // },2000)

  setTimeout(()=>{
    size.value='2xl'
  },2000)
})
</script>

<template>
  <header>
    <Icon :icon="['fas', 'user-secret']" />
    <Icon icon="arrow-up" :size="size" spin type="success" color="wheat"/>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />
  </header>

  <main>
    <div>
      <Button ref="buttonRef">test Button</Button>
      <Button plain>Plain Button</Button>
      <Button round>Round Button</Button>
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
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
