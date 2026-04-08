const profile = {
  brand: "Michael Easley",
  name: "Mike",
  surname: "Easley.",
  title: "Frontend Consultant",
  lead:
    "I help teams modernize frontend products, solve hard UI problems, and deliver interfaces that are faster, clearer, and easier to work with.",
  contactLine:
    "Open to consulting, frontend modernization, product UI work, and building internal tools with AI where it fits.",
  heroQuote:
    "I like inheriting frontend code that nobody wants to touch, figuring out what makes it painful, and leaving it better than I found it.",
  proofStats: [
    { value: "90+", label: "PageSpeed after performance work" },
    { value: "15m to 2m", label: "Build time after pipeline cleanup" },
    { value: "Vue 2 to 3", label: "Frontend modernization without a reset" },
  ],
  resumeHref: "/resume.html",
  primaryCta: {
    label: "Start a Project",
    href: "#contact",
  },
  secondaryCta: {
    label: "See Resume",
    href: "/resume.html",
  },
};

const navigation = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Proof" },
  { id: "contact", label: "Contact" },
];

const values = [
  "Modernize without starting over",
  "Ship UI that holds up",
  "Untangle hard systems",
];

const experiences = [
  {
    role: "Consultant",
    company: "Independent",
    period: "Mar 2024 — Present",
    points: [
      "Web strategy and site improvements for local businesses.",
      "Building with AI tooling where it makes sense, not just because it is there.",
    ],
  },
  {
    role: "Senior Frontend Engineer",
    company: "SourceEngine",
    period: "Jan 2020 — Mar 2024",
    points: [
      "Led frontend for a B2B marketplace, from requirements to shipped product.",
      "Raised PageSpeed from the low 70s to 90+ and helped modernize the app from Vue 2/Vuex toward Vue 3/Pinia.",
      "Built a Nuxt.js and ProseMirror frontend for an internal ML annotation platform.",
    ],
  },
  {
    role: "Senior Frontend Engineer",
    company: "Wyre",
    period: "Jun 2019 — Nov 2019",
    points: [
      "Built and stabilized embedded crypto purchase flows in Angular and TypeScript.",
      "Helped build a React-based successor widget with Apple Pay, Google Pay, and meta-transaction support.",
    ],
  },
  {
    role: "Lead Frontend Developer",
    company: "I.AM+",
    period: "Apr 2017 — Jun 2019",
    points: [
      "Led frontend work across product teams, customer apps, and internal tools.",
      "Built conversational AI authoring tools and interactive marketing experiences with Contentful-backed workflows.",
    ],
  },
  {
    role: "Web Developer II",
    company: "1800Contacts",
    period: "Feb 2015 — Jan 2017",
    points: [
      "Built ecommerce features in Angular and React for a high-traffic consumer platform.",
      "Created end-to-end test tooling and helped reduce build times from 15 minutes to 2 minutes.",
    ],
  },
];

const projects = [
  {
    title: "Marketplace Modernization",
    description:
      "At SourceEngine I modernized the frontend of a large B2B marketplace and got PageSpeed scores from the low 70s into the 90s. It shipped. The product got faster and the codebase got easier to work with.",
    tags: ["Vue 3", "Pinia", "Performance", "SSR"],
    layout: "project-card project-card-feature",
    href: "https://www.sourcengine.com/",
  },
  {
    title: "ML Annotation Platform",
    description:
      "I built an internal annotation interface at SourceEngine. Teams used it to review extracted data, label emails, and support model retraining without fighting the tooling.",
    tags: ["Nuxt.js", "ProseMirror", "Internal Tools"],
    layout: "project-card project-card-ink",
    href: "https://sourcetron-frontend.pages.dev/",
  },
  {
    title: "Embedded Crypto Widget",
    description:
      "At Wyre I worked on embedded purchase flows. In that context a broken checkout is worse than a slow one, so reliability came first. I stabilized the existing widget, then helped ship a React rewrite with Apple Pay and Google Pay support.",
    tags: ["Angular", "React", "TypeScript"],
    layout: "project-card",
    href: "https://19c06bc0.wyre-widget-react.pages.dev/purchase",
  },
  {
    title: "Interactive Brand Experiences",
    description:
      "Not every project is a dashboard. I have done marketing and motion work too, including animated experiences for will.i.am where the motion and the code both had to be right.",
    tags: ["Contentful", "Animation", "Frontend Craft"],
    layout: "project-card project-card-wide",
    href: "https://will-i-am.mike-easley.workers.dev/",
  },
];

const competencies = [
  {
    title: "Frontend",
    items:
      "React, Next.js, Vue.js 2/3, Nuxt.js, Angular, TypeScript, JavaScript, HTML, CSS, SCSS",
  },
  {
    title: "Architecture",
    items:
      "Pinia, Vuex, Redux patterns, SPA and SSR patterns, reusable component systems, API-driven UI development, internal tools, CMS workflows",
  },
  {
    title: "Performance",
    items:
      "Code splitting, lazy loading, caching, profiling, service workers, build optimization",
  },
  {
    title: "Quality & Delivery",
    items:
      "Jest, Cypress, testing strategy, CI/CD tuning, Docker, AWS S3 and CloudFront, Webpack, Vite",
  },
  {
    title: "Additional",
    items:
      "Node.js, PHP, Rails, MongoDB, Contentful, SQL and Postgres, REST APIs",
  },
];

const socialLinks = [
  { label: "Email", href: "mailto:mike.easley@gmail.com" },
  { label: "Phone", href: "tel:+18188501610" },
  { label: "GitHub", href: "https://github.com/landock" },
  { label: "Resume", href: profile.resumeHref },
];

const inquiries = [
  "Consulting Project",
  "Fractional Frontend Lead",
  "Frontend Modernization",
  "AI Product / Internal Tooling",
];

export {
  profile,
  navigation,
  values,
  experiences,
  projects,
  competencies,
  socialLinks,
  inquiries,
};
