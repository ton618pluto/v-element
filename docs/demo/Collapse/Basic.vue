<script setup>
import Collapse from '@/components/Collapse/Collapse.vue';
import CollapseItem from '@/components/Collapse/CollapseItem.vue';
import { ref } from 'vue';

const openValue=ref(['a'])
</script>
<template>
    <Collapse v-model="openValue">
        <CollapseItem name="a" title="title a">
            <!-- 具名插槽，将下面的内容放入name为title的插槽中 -->
            <div>this is content of a</div>
        </CollapseItem>
        <CollapseItem name="b" title="title b">
            <div>this is test b</div>
        </CollapseItem>
        <CollapseItem name="c" title="title c disabled" disabled>
            <div>this is test c</div>
        </CollapseItem>
    </Collapse>
</template>