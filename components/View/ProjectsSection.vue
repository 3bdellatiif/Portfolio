<script lang="ts" setup>
const { data: projects, error } = await useFetch("/api/projects");
</script>

<template>
  <section id="projects" class="section">
    <h2 class="text-2xl">Selected work</h2>
    <p v-if="error">Projects could not load. Refresh to try again.</p>
    <div
      v-else-if="!projects?.length"
      class="rounded-lg border border-line bg-surface p-6"
    >
      <h3 class="text-xl">Coming soon</h3>
      <p class="text-muted">
        Projects will be listed here once they are ready to show.
      </p>
    </div>
    <div v-else class="grid gap-6 sm:grid-cols-2">
      <article
        v-for="p in projects.filter((item) => !item.hidden)"
        :key="p.id"
        class="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface"
      >
        <div
          v-if="p.image"
          class="aspect-video w-full overflow-hidden border-b border-line"
        >
          <img
            :src="p.image"
            :alt="p.title"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>

        <div class="flex flex-1 flex-col justify-between gap-4 p-5">
          <div class="space-y-1.5">
            <h3 class="text-lg font-medium">{{ p.title }}</h3>
            <p class="line-clamp-2 text-sm text-muted">{{ p.summary }}</p>
          </div>

          <div class="flex flex-wrap gap-2.5 pt-1">
            <a
              v-for="l in p.links"
              :key="l.url"
              class="btn text-sm"
              :href="l.url"
              target="_blank"
              rel="noopener"
            >
              {{ l.kind === "live" ? "Visit site" : "View code" }}
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>


<style></style>
