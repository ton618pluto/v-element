<script setup>
import Button from '@/components/Button/Button.vue'
</script>

<template>
    <div class="mb-4">
        <Button>Default</Button>
        <Button type="primary">Primary</Button>
        <Button type="success">Success</Button>
        <Button type="info">Info</Button>
        <Button type="warning">Warning</Button>
        <Button type="danger">Danger</Button>
    </div>
    <br>

    <div class="mb-4">
        <Button plain>Plain</Button>
        <Button type="primary" plain>Primary</Button>
        <Button type="success" plain>Success</Button>
        <Button type="info" plain>Info</Button>
        <Button type="warning" plain>Warning</Button>
        <Button type="danger" plain>Danger</Button>
    </div>
    <br>

    <div class="mb-4">
        <Button round>Round</Button>
        <Button type="primary" round>Primary</Button>
        <Button type="success" round>Success</Button>
        <Button type="info" round>Info</Button>
        <Button type="warning" round>Warning</Button>
        <Button type="danger" round>Danger</Button>
    </div>
    <br>

    <div>
        <Button icon="arrow-up" circle />
        <Button type="primary" icon="arrow-down" circle />
        <Button type="success" icon="box" circle />
        <Button type="info" icon="car" circle />
        <Button type="warning" icon="star" circle />
        <Button type="danger" icon="tree" circle />
    </div>
</template>