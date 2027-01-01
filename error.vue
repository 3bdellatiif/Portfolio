<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>
<template>
  <main class="wrap grid justify-items-center gap-6 py-32 text-center">
    <h1 class="font-display text-5xl font-bold text-redstone [text-shadow:4px_4px_0_rgb(0_0_0/0.6)]">
      You died!
    </h1>
    <p class="text-lg">
      {{ error.statusCode === 404 ? 'This page was not found.' : 'Something went wrong.' }}
      <span class="block text-gold">Error {{ error.statusCode }}</span>
    </p>
    <button type="button" class="btn btn-primary w-full max-w-xs" @click="clearError({ redirect: '/' })">
      Respawn at home
    </button>
  </main>
</template>