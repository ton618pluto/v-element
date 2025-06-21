<script setup>
import { ref } from 'vue';
import Collapse from '../../../src/components/Collapse/Collapse.vue';
import CollapseItem from '../../../src/components/Collapse/CollapseItem.vue';

const openValue=ref(['a'])
</script>

<template>
    <Collapse v-model="openValue" accordion>
        <CollapseItem title="title a" name="a">
            我和b不能同时打开
        </CollapseItem>
        <CollapseItem title="title b" name="b">
            <div>我和a不能同时打开</div>
        </CollapseItem>
    </Collapse>
</template>