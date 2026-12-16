<script lang="ts" setup>
import { profile } from "~/data/portfolio";

const title = `${profile.first} ${profile.last}, ${profile.role}`;
useSeoMeta({
  title,
  description: profile.bio,
  ogTitle: title,
  ogDescription: profile.bio,
});
onMounted(() => {
  if (location.hash === "#links") navigateTo("/links", { replace: true });
});
const links = [
  { href: "mailto:" + profile.email, content: profile.email },
  { href: "/resume.pdf", content: "Check my CV" },
];
</script>

<template>
  <section id="contact" class="section">
    <div>
      <h2 class="text-2xl">Let’s talk</h2>
      <div class="flex flex-col">
        <a
          v-for="t in links"
          :key="t.content"
          class="relative w-fit mt-2 inline-block break-all text-muted hover:text-[var(--accent2)] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-1 after:w-1 after:rounded-full after:bg-current after:transition-all after:duration-300 after:ease-out hover:after:w-full hover:after:h-0.5 hover:after:rounded-none after:opacity-0 hover:after:opacity-100 cursor-pointer"
          :href="t.href"
          target="_blank"
        >
          {{ t.content }}
        </a>
      </div>
    </div>
    <!-- <ContactForm /> -->
  </section>
</template>

<style></style>
