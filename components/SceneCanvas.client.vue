<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null);
useThreeScene(canvas);
</script>
<template><canvas id="scene" ref="canvas" aria-hidden="true" /></template>
