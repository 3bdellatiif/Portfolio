<script setup lang="ts">
import { profile, socials } from "~/data/portfolio";
useSeoMeta({ title: `Links, ${profile.first} ${profile.last}` });
</script>
<template>
  <main class="wrap py-16">
    <div
      class="mx-auto grid max-w-md gap-3 rounded-lg border border-line bg-surface p-6 text-center"
    >
      <img
        src="https://github.com/3bdellatiif.png?size=200"
        :alt="`${profile.first} ${profile.last}`"
        width="96"
        height="96"
        class="mx-auto h-24 w-24 rounded-full border border-line object-cover"
      />
      <h1 class="font-display text-2xl font-bold">
        {{ profile.first }} {{ profile.last }}
      </h1>
      <p class="text-muted">{{ profile.role }}</p>
      <a
        v-for="s in socials"
        :key="s.url"
        class="btn !justify-between gap-3"
        :href="s.url"
        target="_blank"
        rel="noopener"
      >
        <span class="flex items-center gap-2 mx-auto">
          <Icon :name="s.icon" mode="svg" class="h-5 w-5" aria-hidden="true" />
          {{ s.label }}
        </span>
        <!-- <small class="break-all text-muted">{{ s.handle }}</small> -->
      </a>
    </div>
  </main>
</template>
