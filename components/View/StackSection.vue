<script lang="ts" setup>
import { stack } from "~/data/portfolio";
</script>
<template>
  <section id="stack" class="section">
    <h2 class="text-2xl">Tools I work with</h2>
    <div>
      <div
        v-for="g in stack"
        :key="g.name"
        class="grid gap-3 border-b border-line py-4 md:grid-cols-[200px_1fr]"
      >
        <h3>{{ g.name }}</h3>
        <div class="flex flex-wrap gap-2">
          <span v-for="t in g.items" :key="t" class="chip">{{ t }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
