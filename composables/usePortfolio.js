const owner = {
  name: "3bdellatiif",
  title: "Front end Engineer",
  headline: "Abdelrahman Abdullatiif",
  // tagline: "Front end Engineer",
  blurb:
    "Software engineering student skilled in web development, responsive SPAs, and RESTful API integration.Fast-learning problem solver seeking an opportunity to contribute to impactful projects while expanding technical expertise..",
  contact: [
    {
      title: "GitHub",
      icon: "mdi:github",
      url: "https://github.com/3bdellatiif",
    },
    {
      title: "LinkedIn",
      icon: "mdi:linkedin",
      url: "https://www.linkedin.com/in/3bdellatiif",
    },
    {
      title: "Email",
      icon: "mdi:email-outline",
      url: "mailto:abdelrahmanlatif04@gmail.com",
    },
    {
      title: "Whatsapp",
      icon: "mdi:whatsapp",
      url: "https://wa.me/01157933363",
    },
    {
      title: "portfolio",
      icon: "lucide:globe",
      url: "/",
    },
  ],
};

export const tech = [
  { name: "HTML", icon: "simple-icons:html5" },
  { name: "CSS", icon: "simple-icons:css" },
  { name: "JavaScript", icon: "simple-icons:javascript" },
  { name: "TypeScript", icon: "simple-icons:typescript" },
  { name: "Vue 3", icon: "simple-icons:vuedotjs" },
  { name: "Nuxt", icon: "simple-icons:nuxt" },
  { name: "Tailwind CSS", icon: "simple-icons:tailwindcss" },
  { name: "Bootstrap CSS", icon: "simple-icons:bootstrap" },
  { name: "Python", icon: "simple-icons:python" },
];

const projects = [
  // {
  //   title: "Meridian",
  //   tagline: "Real-time logistics control tower",
  //   //may add img(s)
  //   summary:
  //     "A live operations console tracking 40k vehicles. Dispatchers see changes in under a second, even at regional peaks.",
  //   highlights: [
  //     "Kafka topics keyed by vehicle id keep per-asset ordering without global locks.",
  //     "A binary WebSocket diff protocol cut payloads by 80%.",
  //   ],
  //   stack: ["HTML", "CSS", "JavaScript", "Nuxt"],
  //   url: "#",
  // },
];

export const usePortfolio = () => ({
  owner,
  tech,
  projects,
});
