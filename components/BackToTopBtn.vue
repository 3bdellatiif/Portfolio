<script setup lang="ts">
const C = 168; // perimeter of the 42 × 42 square
const visible = ref(false);
const progress = ref(0);

let reduce = false;

function update() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  visible.value = window.scrollY > 200;
}

function toTop() {
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

onMounted(() => {
  reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
});

onUnmounted(() => {
  window.removeEventListener("scroll", update);
  window.removeEventListener("resize", update);
});
</script>

<template>
  <button
    type="button"
    aria-label="Back to top"
    :tabindex="visible ? 0 : -1"
    class="group fixed z-[25] grid size-[52px] cursor-pointer place-items-center bevel border-2 border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] p-0 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] motion-reduce:transition-none"
    :class="
      visible
        ? 'translate-y-0 scale-100 opacity-100'
        : 'pointer-events-none translate-y-4 scale-90 opacity-0'
    "
    style="
      right: calc(max(16px, env(safe-area-inset-right, 0px)) + 4px);
      bottom: calc(env(safe-area-inset-bottom, 0px) + 20px);
    "
    @click="toTop"
  >
    <svg viewBox="0 0 48 48" aria-hidden="true" class="size-11 -rotate-90">
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        fill="none"
        stroke-width="2"
        class="stroke-[var(--line)]"
      />
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        fill="none"
        stroke-width="3"
        class="stroke-[var(--accent2)] transition-[stroke-dashoffset] duration-150 ease-linear"
        :style="{ strokeDasharray: C, strokeDashoffset: C * (1 - progress) }"
      />
    </svg>
    <img
      src="/icons/mc_sword.png"
      class="aspect-square pointer-events-none absolute inset-0 m-auto size-8 transition-transform duration-150 [image-rendering:pixelated] group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px] motion-reduce:transition-none -rotate-45"
    />
  </button>
</template>
