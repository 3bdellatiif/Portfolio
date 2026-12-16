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
</script>

<template>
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
</template>

<style></style>
