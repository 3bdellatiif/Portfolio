<script setup lang="ts">
const C = 132; // 2 * PI * r, حيث r = 21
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
    class="group fixed z-[25] grid size-[52px] cursor-pointer place-items-center rounded-full border border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] p-0 text-[var(--accent)] shadow-[0_8px_24px_color-mix(in_srgb,var(--fg)_14%,transparent)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)] motion-reduce:transition-none"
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
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke-width="2"
        class="stroke-[var(--line)]"
      />
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke-width="2.5"
        stroke-linecap="round"
        class="stroke-[var(--accent2)] transition-[stroke-dashoffset] duration-150 ease-linear group-hover:stroke-[var(--on-accent)]"
        :style="{ strokeDasharray: C, strokeDashoffset: C * (1 - progress) }"
      />
      <path
        d="M24 31V17M17 23.5 24 16.5l7 7"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="origin-center rotate-90 [transform-box:fill-box]"
      />
    </svg>
  </button>
</template>
