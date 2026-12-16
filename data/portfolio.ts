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
    url: "/",
  },
];
export const stack: TechStack[] = [
  {
    name: "Programming Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "SQL"],
  },
  {
    name: "Backend & Databases",
    items: ["Node.js", "Express.js", "RESTful APIs", "PostgreSQL", "MongoDB"],
  },
  {
    name: "Frontend & UI",
    items: [
      "HTML & CSS",
      "Vue.js",
      "Nuxt.js",
      "React.js",
      "TailwindCSS",
      "Bootstrap",
    ],
  },
  {
    name: "Core & Practices",
    items: ["OOP & SOLID", "Data structures", "Algorithms", "Agile & Scrum"],
  },
  {
    name: "Tools",
    items: ["Git & GitHub", "Jira", "Postman", "Chrome DevTools", "Figma"],
  },
];
export const principles: string[] = [
  "Strict types at every boundary",
  "Fast first paint; 3D loads on the client only",
  "Content lives apart from UI",
];
export const projects: Project[] = [
  {
    id: "gitwrapped",
    title: "GitWrapped",
    summary:
      "an interactive CLI-themed platform designed to make learning and referencing Git & GitHub commands intuitive. It pairs a terminal-style interface with structured notes and essential developer resources. ",
    image: "/images/projects/gitwrapped.png",
    highlights: [],
    metrics: [],
    tags: [],
    links: [
      {
        kind: "live",
        url: "https://gitwrapped.abdelrahmanlatif04.workers.dev/",
      },
      { kind: "code", url: "https://github.com/3bdellatiif/GitWrapped" },
    ],
  },
  // {
  //   id: "captain-mar3y",
  //   title: "Captain Mar3y",
  //   hidden: true,
  //   summary:
  //     "Fitness coaching web app with nutrition tracking and workout tools.",
  //   image: "/images/projects/captain-mar3y.png",
  //   highlights: [],
  //   metrics: [],
  //   tags: [],
  //   links: [
  //     { kind: "live", url: "https://captain-mar3y.example.com" },
  //     { kind: "code", url: "https://github.com/3bdellatiif/captain-mar3y" },
  //   ],
  // },
];
