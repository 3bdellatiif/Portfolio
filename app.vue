<script setup lang="ts">
import { useTheme } from "~/composables/useTheme";
import { profile } from "~/data/portfolio";

const { theme, toggle, init } = useTheme();
onMounted(init);
const title = `${profile.first} ${profile.last}, ${profile.role}`;

useSeoMeta({
  title,
  description: profile.bio,
  ogTitle: title,
  ogDescription: profile.bio,
});
const nav = [
  ["Work", "projects"],
  ["Stack", "stack"],
  ["Contact", "contact"],
] as const;
</script>
<template>
  <div class="relative z-10">
    <header class="sticky top-0 z-20 border-b border-line backdrop-blur-md">
      <div class="wrap flex items-center justify-between gap-4 py-3.5">
        <NuxtLink class="font-display text-lg font-extrabold" to="/"
          >3bdel<span class="text-accent">latiif</span></NuxtLink
        >
        <nav class="flex items-center gap-2 text-sm">
          <NuxtLink
            v-for="[label, id] in nav"
            :key="id"
            class="hidden px-3 py-1.5 text-muted hover:text-fg sm:block"
            :to="`/#${id}`"
            >{{ label }}</NuxtLink
          >
          <NuxtLink class="btn !px-3 !py-1.5" to="/links">Links</NuxtLink>
          <button
            class="btn gap-2 !px-3 !py-1.5"
            type="button"
            :aria-label="`Theme: ${theme}. Switch theme`"
            @click="toggle"
          >
            <i class="h-3 w-3 rounded-full bg-accent" />{{
              theme === "dark" ? "Dark" : "Light"
            }}
          </button>
        </nav>
      </div>
    </header>
    <ClientOnly>
      <LazyVoxelIsland />
    </ClientOnly>
    <NuxtPage />
  </div>
</template>
