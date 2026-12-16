<script setup lang="ts">
import { profile, stack } from "~/data/portfolio";

const title = `${profile.first} ${profile.last}, ${profile.role}`;
useSeoMeta({
  title,
  description: profile.bio,
  ogTitle: title,
  ogDescription: profile.bio,
});
const { data: projects, error } = await useFetch("/api/projects");
onMounted(() => {
  if (location.hash === "#links") navigateTo("/links", { replace: true });
});
</script>
<template>
  <main>
    <HeroSection />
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
      <div v-else class="grid gap-4">
        <article
          v-for="p in projects"
          :key="p.id"
          class="grid gap-3 rounded-lg border border-line bg-surface p-6"
        >
          <h3 class="text-xl">{{ p.title }}</h3>
          <p class="text-muted">{{ p.summary }}</p>
          <ul class="list-disc pl-5">
            <li v-for="h in p.highlights" :key="h">{{ h }}</li>
          </ul>
          <div class="flex flex-wrap gap-2">
            <span v-for="m in p.metrics" :key="m.label" class="chip"
              >{{ m.label }}: {{ m.value }}</span
            ><span v-for="t in p.tags" :key="t" class="chip">{{ t }}</span>
          </div>
          <div class="flex gap-3">
            <a
              v-for="l in p.links"
              :key="l.url"
              class="btn"
              :href="l.url"
              target="_blank"
              rel="noopener"
              >{{ l.kind === "live" ? "Visit site" : "View code" }}</a
            >
          </div>
        </article>
      </div>
    </section>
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

    <section id="contact" class="section">
      <div>
        <h2 class="text-2xl">Let’s talk</h2>
        <a
          class="relative mt-2 inline-block break-all text-muted hover:text-[var(--accent2)] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-current after:transition-all after:duration-300 after:ease-out hover:after:w-full hover:after:h-0.5 hover:after:rounded-none after:opacity-0 hover:after:opacity-100 cursor-pointer"
          :href="'mailto:' + profile.email"
          target="_blank"
        >
          {{ profile.email }}
        </a>

        <a
          href="/Abdelrahman Ibrahem Resume.pdf"
          target="_blank"
          class="relative mt-2 inline-block break-all text-muted hover:text-[var(--accent2)] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-current after:transition-all after:duration-300 after:ease-out hover:after:w-full hover:after:h-0.5 hover:after:rounded-none after:opacity-0 hover:after:opacity-100 cursor-pointer"
          >Check my CV</a
        >
      </div>
      <!-- <ContactForm /> -->
    </section>
    <BackToTopBtn />
  </main>
</template>
