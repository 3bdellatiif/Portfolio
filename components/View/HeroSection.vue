<script setup lang="ts">
import { profile } from "~/data/portfolio";

const splashes = [
  "Open to projects!",
  "Zero any!",
  "Crafted with Vue!",
  "Now with more TypeScript!",
  "Server-side rendered!",
] as const;

// Start from a fixed line so server and client HTML match, then shuffle.
const index = ref(0);
const nextSplash = () => (index.value = (index.value + 1) % splashes.length);

onMounted(() => {
  index.value = Math.floor(Math.random() * splashes.length);
});
</script>

<template>
  <div class="start">
    <div class="wrap flex flex-1 flex-col items-center justify-center py-12 text-center">
      <div class="relative mb-10">
        <h1 class="title font-display text-[clamp(3rem,11vw,6.5rem)] font-bold leading-[.95]">
          <span class="block">{{ profile.first }}</span>
          <span class="block">{{ profile.last }}</span>
        </h1>
        <button
          type="button"
          class="splash font-display"
          title="Show another line"
          @click="nextSplash"
        >
          <span class="splash-text">{{ splashes[index] }}</span>
        </button>
      </div>

      <p class="font-display text-2xl text-gold">{{ profile.role }}</p>
      <p class="mt-3 max-w-[52ch] text-muted">{{ profile.bio }}</p>

      <nav aria-label="Start menu" class="mt-8 grid w-full max-w-md grid-cols-2 gap-3">
        <NuxtLink class="btn col-span-2" to="/#projects">See selected work</NuxtLink>
        <NuxtLink class="btn col-span-2" to="/#stack">Tools I work with</NuxtLink>
        <NuxtLink class="btn" to="/links">Links</NuxtLink>
        <NuxtLink class="btn" to="/#contact">Get in touch</NuxtLink>
      </nav>
    </div>

    <div class="ground" aria-hidden="true" />
  </div>
</template>

<style scoped>
.start {
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - 5rem);
  overflow: clip;
}

.title {
  color: #d6d6d6;
  text-shadow:
    0 3px 0 #8b8b8b,
    0 6px 0 #555,
    0 10px 0 rgb(0 0 0 / 0.55);
}

.splash {
  position: absolute;
  right: 0;
  bottom: 0;
  translate: 18% 60%;
  rotate: -16deg;
  white-space: nowrap;
  cursor: pointer;
}

.splash-text {
  display: block;
  color: #ffef5c;
  font-size: clamp(1rem, 3.5vw, 1.6rem);
  font-weight: 700;
  text-shadow: 3px 3px 0 #3f3b00;
  animation: pulse 0.6s ease-in-out infinite alternate;
}

@keyframes pulse {
  to {
    scale: 1.1;
  }
}

/* A strip of grass over dirt, drawn with gradients */
.ground {
  height: 4.5rem;
  background:
    linear-gradient(#6cbb3c, #6cbb3c) top / 100% 1rem no-repeat,
    repeating-linear-gradient(90deg, #3d7a25 0 8px, transparent 8px 24px) 0 1rem / 100% 8px no-repeat,
    repeating-conic-gradient(#866043 0 25%, #765338 0 50%) 0 0 / 16px 16px;
}

@media (prefers-reduced-motion: reduce) {
  .splash-text {
    animation: none;
  }
}
</style>