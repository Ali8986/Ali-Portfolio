export type ProjectCategory = "professional" | "independent";

export type ProjectLink = {
  label: string;
  url: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  contribution: string;
  technologies: readonly string[];
  screenshots?: readonly ProjectScreenshot[];
  live?: ProjectLink;
  github?: ProjectLink;
};

const professionalTechnologies = [
  "React.js",
  "Next.js",
  "REST API integration",
] as const;

export const professionalProjects: readonly Project[] = [
  {
    slug: "hisab-kitab-360",
    title: "Hisab Kitab 360",
    category: "professional",
    description: "CRM and e-invoicing platform.",
    contribution:
      "I own the entire front end of this product.",
    technologies: professionalTechnologies,
    screenshots: [
      {
        src: "/images/projects/hisab-kitab-360.png",
        alt: "Hisab Kitab 360 CRM and e-invoicing homepage",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/projects/hisab-kitab-360-details.png",
        alt: "Hisab Kitab 360 product features section",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "Visit Hisab Kitab 360",
      url: "https://hisabkitab360.com/",
    },
  },
  {
    slug: "media-globe",
    title: "Media Globe",
    category: "professional",
    description:
      "Marketing site and client portal for a whitelisted agency ad-accounts platform.",
    contribution:
      "Part of the front-end team; personally built the Socket.io chatbot and real-time notifications.",
    technologies: [...professionalTechnologies, "Socket.io"],
    screenshots: [
      {
        src: "/images/projects/media-globe.png",
        alt: "Media Globe public marketing page",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "Visit Media Globe",
      url: "https://mediaglobe.io/",
    },
  },
  {
    slug: "ticketfios",
    title: "Ticketfios",
    category: "professional",
    description:
      "Event ticketing marketplace with venue and category browsing, plus city, category, and price filters.",
    contribution:
      "Part of the front-end team; contributed to CRUD modules, features, and issue fixes.",
    technologies: professionalTechnologies,
    screenshots: [
      {
        src: "/images/projects/ticketfios.png",
        alt: "Ticketfios event ticketing marketplace homepage",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "Visit Ticketfios",
      url: "https://ticketfios.com/",
    },
  },
  {
    slug: "talent-source",
    title: "Talent Source",
    category: "professional",
    description:
      "Recruitment platform with job search filters and separate candidate and client sign-up flows.",
    contribution:
      "Part of the front-end team; contributed to CRUD modules, features, and issue fixes.",
    technologies: professionalTechnologies,
    screenshots: [
      {
        src: "/images/projects/talent-source.png",
        alt: "Talent Source recruitment platform homepage",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "Visit Talent Source",
      url: "https://talentsourceplatform.com/",
    },
  },
  {
    slug: "royal-irrigation",
    title: "Royal Irrigation",
    category: "professional",
    description: "Business website for a farm irrigation company in Pakistan.",
    contribution: "Part of the front-end team.",
    technologies: professionalTechnologies,
    screenshots: [
      {
        src: "/images/projects/royal-irrigation.png",
        alt: "Royal Irrigation business homepage",
        width: 1920,
        height: 884,
      },
    ],
    live: {
      label: "Visit Royal Irrigation",
      url: "https://royalirrigationsystem.com/",
    },
  },
  {
    slug: "praetorian-ex-ai",
    title: "Praetorian Ex AI",
    category: "professional",
    description: "Client portal front end for an AI services platform.",
    contribution:
      "Part of the front-end team; built real-time notifications.",
    technologies: professionalTechnologies,
  },
];

export const independentProjects: readonly Project[] = [
  {
    slug: "nexus-analytics",
    title: "Nexus Analytics",
    category: "independent",
    description:
      "SaaS analytics workspace with dashboards, customer, product, and order management, and audit logs.",
    contribution:
      "Self-initiated portfolio demo with a backend, built with Supabase and PostgreSQL.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Recharts",
    ],
    screenshots: [
      {
        src: "/images/projects/nexus-analytics.png",
        alt: "Nexus Analytics workspace overview dashboard",
        width: 1896,
        height: 805,
      },
    ],
    live: {
      label: "View Nexus Analytics demo",
      url: "https://nexus-analytics-steel.vercel.app/login",
    },
    github: {
      label: "Nexus Analytics on GitHub",
      url: "https://github.com/Ali8986/Nexus-Analytics",
    },
  },
  {
    slug: "waypoint",
    title: "Waypoint",
    category: "independent",
    description:
      "Travel discovery and trip-planning experience with destination guides, exploration filters, wishlists, and itinerary planning.",
    contribution:
      "Self-initiated, front-end-only portfolio demo. Booking and server-backed functionality are not represented.",
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Mantine",
      "Zustand",
      "Motion",
      "GSAP",
      "Swiper",
    ],
    screenshots: [
      {
        src: "/images/projects/waypoint.png",
        alt: "Waypoint travel discovery homepage",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/projects/waypoint-details.png",
        alt: "Waypoint trip planner showing a Kyoto itinerary",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "View Waypoint demo",
      url: "https://waypoint-chi-rust.vercel.app/",
    },
    github: {
      label: "Waypoint on GitHub",
      url: "https://github.com/Ali8986/waypoint",
    },
  },
  {
    slug: "mosaic",
    title: "MOSAIC",
    category: "independent",
    description:
      "Creative workspace and visual moodboard editor with an interactive canvas, draggable content, templates, and local asset persistence.",
    contribution:
      "Self-initiated, front-end-only portfolio demo. Assets are persisted locally; cloud collaboration is not represented.",
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "React Flow",
      "Motion",
      "IndexedDB",
    ],
    screenshots: [
      {
        src: "/images/projects/mosaic.png",
        alt: "MOSAIC creative workspace boards page",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "View MOSAIC demo",
      url: "https://mosaic-creative-workspace-new.vercel.app/",
    },
    github: {
      label: "MOSAIC on GitHub",
      url: "https://github.com/Ali8986/MOSAIC",
    },
  },
  {
    slug: "echoes",
    title: "ECHOES",
    category: "independent",
    description:
      "Fictional narrative detective game with an evidence journal, dialogue, timeline, puzzles, and multiple endings.",
    contribution:
      "Self-initiated, front-end-only fictional game demo.",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "React Router",
      "localStorage",
      "Vitest",
      "Playwright",
    ],
    screenshots: [
      {
        src: "/images/projects/echoes.png",
        alt: "ECHOES fictional detective game title screen",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "View ECHOES demo",
      url: "https://echoes-the-last-frequency.vercel.app/",
    },
    github: {
      label: "ECHOES on GitHub",
      url: "https://github.com/Ali8986/ECHOES",
    },
  },
  {
    slug: "forme-studio",
    title: "FORME Studio",
    category: "independent",
    description:
      "Premium furniture e-commerce concept with product variants, configurators, wishlist, comparison, cart, and simulated checkout.",
    contribution:
      "Self-initiated, front-end-only portfolio demo. Checkout and orders are simulated; no real payments or fulfillment.",
    technologies: [
      "React",
      "Vite",
      "JavaScript",
      "CSS",
      "React Router",
      "Zustand",
      "Motion",
    ],
    screenshots: [
      {
        src: "/images/projects/forme-studio.png",
        alt: "FORME Studio furniture e-commerce concept homepage",
        width: 1440,
        height: 1000,
      },
      {
        src: "/images/projects/forme-studio-details.png",
        alt: "FORME Studio sofa product configurator",
        width: 1440,
        height: 1000,
      },
    ],
    live: {
      label: "View FORME Studio demo",
      url: "https://forme-one-delta.vercel.app/",
    },
    github: {
      label: "FORME Studio on GitHub",
      url: "https://github.com/Ali8986/FORME",
    },
  },
];

export const projects: readonly Project[] = [
  ...professionalProjects,
  ...independentProjects,
];

export function getProjectCategoryLabel(category: ProjectCategory) {
  return category === "professional"
    ? "Professional client work"
    : "Independent portfolio demo";
}
