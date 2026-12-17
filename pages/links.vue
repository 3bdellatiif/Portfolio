<script setup lang="ts">
import { profile, socials } from "~/data/portfolio";
useSeoMeta({ title: `Links, ${profile.first} ${profile.last}` });
const flipped = ref(false);
</script>
<template>
  <main class="wrap py-10">
    <div
      class="mx-auto grid max-w-sm gap-3 rounded-lg border border-line bg-surface p-6 text-center"
    >
      <button
        type="button"
        class="mx-auto block h-44 w-44 cursor-pointer [perspective:1000px]"
        :aria-pressed="flipped"
        :aria-label="flipped ? 'Show profile photo' : 'Show QR code'"
        @click="flipped = !flipped"
      >
        <div
          class="relative h-full w-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d]"
          :class="flipped ? '[transform:rotateY(180deg)]' : ''"
        >
          <!-- Front: profile photo -->
          <img
            src="https://github.com/3bdellatiif.png?size=200"
            :alt="`${profile.first} ${profile.last}`"
            class="absolute inset-0 aspect-square h-full w-full rounded-full border border-line object-cover [backface-visibility:hidden]"
          />

          <!-- Back: QR code -->
          <div
            class="absolute inset-0 flex items-center justify-center rounded-2xl border border-line bg-white p-2 [backface-visibility:hidden] [transform:rotateY(180deg)]"
          >
            <img
              src="/qr.png"
              alt="QR code"
              class="h-full w-full object-contain"
            />
          </div>
        </div>
      </button>
      <h1 class="font-display text-2xl font-bold">
        {{ profile.first }} {{ profile.last }}
      </h1>
      <p class="text-muted">{{ profile.role }}</p>
      <a
        v-for="s in socials"
        :key="s.url"
        class="btn !justify-between gap-3 !px-3 !py-1.5 !text-md"
        :href="s.url"
        target="_blank"
        rel="noopener"
      >
        <span class="flex items-center gap-2 mx-auto">
          <Icon :name="s.icon" mode="svg" class="h-4 w-4" aria-hidden="true" />
          {{ s.label }}
        </span>
      </a>
    </div>
  </main>
</template>
