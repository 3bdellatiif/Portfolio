<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>
<template>
  <main class="wrap grid justify-items-start gap-6 py-32">
    <h1 class="font-display text-3xl font-bold">{{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</h1>
    <button class="btn btn-primary" @click="clearError({ redirect: '/' })">Back to home</button>
  </main>
</template>