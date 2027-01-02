<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null);
useVoxelIsland(canvas);
</script>

<template>
  <div class="sky pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
    <canvas ref="canvas" class="block h-full w-full" />
    <div class="shade absolute inset-0" />
  </div>
</template>

<style scoped>
/* Night by default, sunset for the light theme */
.sky {
  background: linear-gradient(#070a1c 0%, #121a3d 25%, #2a3366 38%, #1b2142 45%);
}

/* Tint so the text stays readable; a warm dusk one in light mode */
.shade {
  background: color-mix(in srgb, var(--bg) 25%, transparent);
}

:global(:root[data-theme="light"] .sky) {
  background: linear-gradient(#4f5c9e 0%, #8a76a8 20%, #e8955f 36%, #b98474 45%);
}

:global(:root[data-theme="light"] .shade) {
  background: rgb(30 14 34 / 0.3); /* soft dusk, no white haze */
}
</style>