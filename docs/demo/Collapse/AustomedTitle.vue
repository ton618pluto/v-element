<script setup>
import { ref } from 'vue';
import Collapse from '../../../src/components/Collapse/Collapse.vue';
import CollapseItem from '../../../src/components/Collapse/CollapseItem.vue';

const openValue=ref(['a'])
</script>

<template>
    <Collapse v-model="openValue" accordion>
        <CollapseItem title="title a" name="a">
            <template #title>
                <h3>customed title</h3>
            </template>
            <div>content a</div>
        </CollapseItem>
        <CollapseItem title="title b" name="b">
            <div>content b</div>
        </CollapseItem>
    </Collapse>
</template>