import type { Project, SocialLink, TechStack } from "~/types/portfolio";

export const profile = {
  first: "Abdelrahman",
  last: "Abdullatiif",
  role: "Software Engineer",
  status: "Open to opportunities",
  email: "abdelrahmanlatif04@gmail.com",
  bio: "Software engineering student skilled in web development, responsive SPAs, and RESTful API integration. Fast-learning problem solver seeking an opportunity to contribute to impactful projects while expanding technical expertise.",
};
export const socials: SocialLink[] = [
  {
    label: "Twitter",
    icon: "mdi:twitter",
    handle: "3bdellatiif",
    url: "https://x.com/3bdellatiif",
  },
  {
    label: "GitHub",
    icon: "mdi:github",
    handle: "3bdellatiif",
    url: "https://github.com/3bdellatiif",
  },
  {
    label: "LinkedIn",
    icon: "mdi:linkedin",
    handle: "in/3bdellatiif",
    url: "https://www.linkedin.com/in/3bdellatiif",
  },
  {
    label: "Email",
    icon: "mdi:email-outline",
    handle: profile.email,
    url: `mailto:${profile.email}`,
  },
  {
    label: "WhatsApp",
    icon: "mdi:whatsapp",
    handle: "+20 115 793 3363",
    url: "https://wa.me/201157933363",
  },
  {
    label: "Website",
    icon: "mdi:web",
    handle: "3bdellatiif.com",
    url: "https://3bdellatiif.com/",
  },
];
export const stack: TechStack[] = [
  {
    name: "Markup and styling",
    items: ["HTML", "CSS", "Tailwind CSS", "Bootstrap CSS"],
  },
  { name: "Frameworks", items: ["Vue 3", "Nuxt"] },
  { name: "Backend", items: ["Node.js", "Express"] },
  {
    name: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C++"],
  },
];
export const principles: string[] = [
  "Strict types at every boundary",
  "Fast first paint; 3D loads on the client only",
  "Content lives apart from UI",
];
// Array order is display order. Remove `hidden` once the entry is real.
export const projects: Project[] = [
  {
    id: "sample",
    hidden: true,
    title: "Sample project",
    summary: "What it does, for whom.",
    highlights: ["Key design decision"],
    metrics: [{ label: "Lighthouse", value: "your score" }],
    tags: ["Nuxt"],
    links: [{ kind: "repo", url: "https://github.com/3bdellatiif" }],
  },
];
