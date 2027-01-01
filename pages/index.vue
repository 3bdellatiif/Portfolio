<script setup lang="ts">
import { profile } from "~/data/portfolio";
const title = `${profile.first} ${profile.last}, ${profile.role}`;

useSeoMeta({
  title,
  description: profile.bio,
  ogTitle: title,
  ogDescription: profile.bio,
});
</script>
<template>
  <main>
    <ViewHeroSection />
    <ViewProjectsSection />
    <ViewStackSection />

    <ViewContactSection />
    <BackToTopBtn />
  </main>
</template>
