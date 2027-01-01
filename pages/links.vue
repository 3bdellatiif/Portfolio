<script setup lang="ts">
import { ref } from "vue";
import { profile, socials } from "~/data/portfolio";
useSeoMeta({ title: `Links, ${profile.first} ${profile.last}` });
const flipped = ref(false);
</script>
<template>
  <main class="wrap pt-5">
    <div class="block-panel mx-auto grid max-w-sm gap-3 p-6 text-center">
      <div class="relative mx-auto mb-2 w-fit">
        <button
          type="button"
          class="block h-48 w-48 cursor-pointer transition-transform hover:scale-105 motion-reduce:transform-none [perspective:1000px]"
          :aria-pressed="flipped"
          :aria-label="flipped ? 'Show profile photo' : 'Show QR code'"
          @click="flipped = !flipped"
        >
          <div
            class="relative h-full w-full transition-transform duration-700 ease-in-out [transform-style:preserve-3d]"
            :class="`[transform:rotateY(${Number(flipped) * 180}deg)]`"
          >
            <!-- Front: profile photo -->
            <img
              src="/avatar.webp"
              width="400"
              height="400"
              :alt="`${profile.first} ${profile.last}`"
              class="absolute inset-0 aspect-square h-full w-full frame object-cover [backface-visibility:hidden]"
            />

            <!-- Back: QR code -->
            <div
              class="absolute inset-0 flex items-center justify-center frame bg-white p-2 [backface-visibility:hidden] [transform:rotateY(180deg)]"
            >
              <img
                src="/qr.png"
                alt="QR code"
                class="h-full w-full object-contain"
              />
            </div>
          </div>
        </button>
        <p class="splash font-display">Contact me!</p>
      </div>
      <h1 class="font-display text-2xl font-bold">
        {{ profile.first }} {{ profile.last }}
      </h1>
      <p class="text-gold">{{ profile.role }}</p>
      <a
        v-for="s in socials"
        :key="s.url"
        class="btn link !px-3 !py-1.5"
        :href="s.url"
        target="_blank"
        rel="noopener"
      >
        <!-- Original pixel pickaxe -->
        <img src="/icons/mc_pickaxe.png" class="pickaxe" />
        <span class="flex items-center gap-2">
          <Icon :name="s.icon" mode="svg" class="h-4 w-4" aria-hidden="true" />
          {{ s.label }}
        </span>
      </a>
    </div>
  </main>
</template>

<style scoped>
/* Diamond block: pixel specks with a bevel, drawn in the padding */
.frame {
  padding: 2px;
  background-color: #4aedd9;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 8 8' shape-rendering='crispEdges'%3E%3Cpath fill='%23d5fffa' d='M1 1h2v1H1zM5 4h1v2H5z'/%3E%3Cpath fill='%2327b5a6' d='M5 1h2v1H5zM2 5h1v1H2zM3 6h2v1H3z'/%3E%3C/svg%3E");
  box-shadow:
    inset 5px 5px 0 #b9fff6,
    inset -5px -5px 0 #1c8c80,
    0 0 0 3px #0d4a44,
    0 8px 0 3px rgb(0 0 0 / 0.35);
}

.splash {
  position: absolute;
  right: 0;
  bottom: 0;
  translate: 40% 20%;
  rotate: -16deg;
  white-space: nowrap;
  pointer-events: none;
  color: #ffef5c;
  font-size: 1.35rem;
  font-weight: 700;
  text-shadow: 3px 3px 0 #3f3b00;
  animation: pulse 0.6s ease-in-out infinite alternate;
}

@keyframes pulse {
  to {
    scale: 1.1;
  }
}

.link {
  position: relative;
}

.pickaxe {
  position: absolute;
  right: 0.75rem;
  width: 1.5rem;
  height: 1.5rem;
  transform-origin: bottom left;
}

.link:hover .pickaxe,
.link:focus-visible .pickaxe {
  animation: mine 0.35s steps(3) infinite alternate;
}

@keyframes mine {
  to {
    rotate: 35deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .splash,
  .link .pickaxe {
    animation: none;
  }
}
</style>
