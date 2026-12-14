<script setup lang="ts">
import { profile } from '~/data/portfolio'
</script>
<template>
  <div class="wrap py-16 md:py-32">
    <span class="flex items-center gap-2.5 text-sm text-accent before:h-px before:w-7 before:bg-accent">Portfolio 2026</span>
    <h1 class="mt-4 font-display text-[clamp(2.6rem,9vw,6.4rem)] font-extrabold leading-[.95] tracking-tighter">
      <span class="block">{{ profile.first }}</span><span class="text-outline block pb-2">{{ profile.last }}</span>
    </h1>
    <p class="mt-5 font-display text-2xl text-muted">{{ profile.role }}</p>
    <p class="mt-4 max-w-[52ch] text-lg text-muted">{{ profile.bio }}</p>
    <div class="mt-8 flex flex-wrap gap-3">
      <NuxtLink class="btn btn-primary" to="/#projects">See selected work</NuxtLink>
      <NuxtLink class="btn" to="/#contact">Get in touch</NuxtLink>
    </div>
    <p class="mt-8 flex items-center gap-2 font-semibold"><i class="h-2 w-2 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />{{ profile.status }}</p>
  </div>
</template>