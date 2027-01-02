<script setup lang="ts">
import { profile,socials } from "~/data/portfolio";
const flipped = ref(false);
</script>

<template>
  <main class="wrap pt-1.5">
     <ClientOnly>
    <LazyVoxelIsland />
  </ClientOnly>

    <div class="bg-[#232328] mx-auto grid max-w-sm gap-3 p-5 text-center">
      <div class="relative mx-auto mb-2 h-44 w-44">
        <button
          type="button"
          class="h-full w-full [perspective:1000px]"
          :aria-label="flipped ? 'Show profile photo' : 'Show QR code'"
          @click="flipped = !flipped"
        >
          <div
            class="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
            :class="{ '[transform:rotateY(180deg)]': flipped }"
          >
            <img
              src="/avatar.webp"
              :alt="`${profile.first} ${profile.last}`"
              class="frame absolute inset-0 h-full w-full [backface-visibility:hidden] object-cover"
            />
            <img
              src="/qr.png"
              alt="QR code"
              class="frame absolute inset-0 h-full w-full [backface-visibility:hidden] object-contain [transform:rotateY(180deg)]"
            />
          </div>
        </button>

        <p
          class="splash pointer-events-none absolute -bottom-2 -right-14 -rotate-[16deg] font-display text-xl font-bold text-[#ffef5c] [text-shadow:3px_3px_0_#3f3b00]"
        >
          <Transition
            mode="out-in"
            enter-active-class="transition-opacity duration-[325ms] delay-[50ms]"
            leave-active-class="transition-opacity duration-[325ms] delay-[50ms]"
            enter-from-class="opacity-0"
            leave-to-class="opacity-0"
          >
            <span :key="String(flipped)" class="block whitespace-nowrap">
              {{ flipped ? "Contact me!" : "Click the image!" }}
            </span>
          </Transition>
        </p>
      </div>

      <h1 class="font-display text-2xl font-bold">
        {{ profile.first }} {{ profile.last }}
      </h1>
      <p class="text-gold">{{ profile.role }}</p>

      <a
        v-for="s in socials"
        :key="s.url"
        class="group relative flex items-center justify-center gap-2 border-2 border-black bg-[#6f6f6f] px-10 py-2 font-display text-lg text-white [text-shadow:2px_2px_0_#3f3f3f] shadow-[inset_2px_2px_0_#a8a8a8,inset_-2px_-4px_0_#565656] hover:bg-[#7c86bf] hover:text-[#ffffa0] active:shadow-[inset_2px_4px_0_#565656]"
        :href="s.url"
        target="_blank"
        rel="noopener"
      >
        <Icon :name="s.icon" mode="svg" class="w-4" aria-hidden="true" />
        {{ s.label }}
        <img
          src="/icons/mc_pickaxe.png"
          alt=""
          class="pickaxe absolute right-3 h-6 w-6 origin-bottom-left"
        />
      </a>
    </div>
  </main>
</template>

<style scoped>
.frame {
  padding: 2px;
  background: #4aedd9
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 8 8' shape-rendering='crispEdges'%3E%3Cpath fill='%23d5fffa' d='M1 1h2v1H1zM5 4h1v2H5z'/%3E%3Cpath fill='%2327b5a6' d='M5 1h2v1H5zM2 5h1v1H2zM3 6h2v1H3z'/%3E%3C/svg%3E");
  box-shadow:
    0 0 0 3px #0d4a44,
    0 8px 0 3px rgb(0 0 0 / 0.35);
}

@media (prefers-reduced-motion: no-preference) {
  .splash {
    animation: splash 0.6s ease-in-out infinite alternate;
  }

  .group:hover .pickaxe,
  .group:focus-visible .pickaxe {
    animation: mine 0.35s steps(3) infinite alternate;
  }
}

@keyframes splash {
  to {
    scale: 1.1;
  }
}

@keyframes mine {
  to {
    rotate: 35deg;
  }
}
</style>
