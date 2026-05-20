export const personal = {
  name: "Rajya Lakshmi Siva P",
  title: "Senior Frontend Engineer",
  subtitle: "React · Next.js · TypeScript · GenAI UX",
  location: "Toronto, ON, Canada",
  email: "rajiperabattula@gmail.com",
  phone: "+1 (647) 985-8055",
  linkedin: "https://www.linkedin.com/in/rajyalakshmisivap/",
  github: "https://github.com/rajiperabattula",
  summary:
    "Senior Frontend Engineer with 6 years building enterprise-scale React/Next.js applications at Microsoft, Mailchimp (Intuit), and American Express. Specialize in TypeScript, performance optimization, design systems, and accessibility (WCAG) — with hands-on production experience shipping GenAI-enabled UX using Cursor, GitHub Copilot, RAG, and LLM-powered interfaces.",
};

export const experiences = [
  {
    role: "React Developer (Senior)",
    company: "Persistent Systems",
    period: "01/2026 – Present",
    bullets: [
      "Built AI-assisted content workflows and prompt-driven UX for enterprise CMS modules — first GenAI features shipped to production in the program.",
      "Optimized Next.js + PHP CMS rendering (component memoization, dynamic imports, render profiling), improving UI performance by 25%.",
      "Reduced regression defects by 30% by debugging template, dependency, and environment issues across CMS releases.",
      "Authored technical design specs in Confluence (user flows, component contracts, API specs), cutting cross-team rework by ~20%.",
      "Drove WCAG-compliant feature development with design, QA, and product partners in Agile delivery.",
    ],
  },
  {
    role: "UI / Web Developer",
    company: "Microsoft (Contract via PeopleTech)",
    period: "08/2023 – 02/2025",
    bullets: [
      "Integrated LLM-powered APIs and RAG-based content retrieval into Microsoft Travel Hub, accelerating editorial discovery workflows.",
      "Built interactive trip-planning experiences in Next.js + Node.js with SSR and optimized API routes, improving page load speed by 40%.",
      "Maintained shared component libraries and design system patterns used across multiple Microsoft enterprise applications.",
      "Conducted 100+ code reviews on performance, accessibility, and coding standards, reducing UI defects by 35%.",
      "Resolved third-party dependency conflicts and optimized REST API flows, increasing system reliability by 40%.",
    ],
  },
  {
    role: "Senior System Engineer",
    company: "Infosys Limited (Client: American Express)",
    period: "01/2022 – 08/2023",
    bullets: [
      "Designed enterprise financial dashboards in React/Next.js for the Amex Corporate Banking & Payments portal.",
      "Translated Figma wireframes into production-ready, responsive, accessible interfaces.",
      "Developed reusable React/TypeScript components with Hooks + Redux, increasing component reuse by 40%.",
      "Reduced bundle size by 22% via Webpack profiling, dynamic imports, and modular architecture.",
      "Deployed frontend assets to AWS S3 + CloudFront for faster global delivery.",
    ],
  },
  {
    role: "UX Engineer",
    company: "Divami Design Labs",
    period: "07/2019 – 01/2022",
    bullets: [
      "Delivered responsive enterprise dashboards in React.js, lifting user engagement by 18%.",
      "Built WebSocket-driven real-time modules, improving live update performance by 40%.",
      "Engineered WCAG-compliant, mobile-first applications from Figma, InVision, and Sketch designs.",
      "Mentored junior developers on frontend best practices and code review culture.",
    ],
  },
];

export const projects = [
  {
    title: "Mailchimp CMS Platform",
    client: "Intuit / Mailchimp",
    description:
      "Enterprise content management platform for creating and publishing marketing pages. Leveraged Cursor AI, GitHub Copilot, and GenAI-assisted workflows for rapid prototyping and implementation acceleration.",
    tags: ["Next.js", "React", "TypeScript", "PHP", "SCSS", "REST", "CI/CD", "GenAI"],
    highlight: "GenAI-powered workflows",
  },
  {
    title: "Microsoft Travel Hub",
    client: "Microsoft",
    description:
      "Enterprise trip-planning web app with dynamic galleries and interactive maps. Improved load time and engagement by 30% using lazy loading, caching, and performance profiling.",
    tags: ["Next.js", "React", "TypeScript", "Redux", "Fluent UI", "Playwright", "SSR"],
    highlight: "40% faster page loads",
  },
  {
    title: "Corporate Banking & Payments Portal",
    client: "American Express",
    description:
      "Billing and reporting platform with CI/CD deployment. Built scalable financial workflows that reduced load time by 35% and redesigned billing architecture improving productivity by 25%.",
    tags: ["Next.js", "React", "TypeScript", "Redux", "SCSS", "Jenkins", "Jest", "AWS"],
    highlight: "35% load time reduction",
  },
  {
    title: "Online Chit Funds Portal",
    client: "Margadarsi",
    description:
      "Financial services portal with real-time scoring, investment analytics, capital-call workflows, and fund performance visualizations.",
    tags: ["React", "TypeScript", "Redux", "Tailwind CSS", "REST", "WebSocket"],
    highlight: "Real-time financial analytics",
  },
];

export const skills = [
  {
    category: "Web & UI",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "SASS/SCSS", "Tailwind CSS", "Material UI", "Fluent UI", "Ant Design"],
  },
  {
    category: "GenAI & Emerging Tech",
    items: ["Cursor AI", "GitHub Copilot", "Prompt-Driven UX", "RAG", "LLM-Powered UI", "Conversational UI", "AI Workflow Integration"],
  },
  {
    category: "State & Data",
    items: ["Redux", "Redux Toolkit", "Zustand", "React Query", "Context API", "REST", "GraphQL", "MS SQL Server", "Micro-frontends"],
  },
  {
    category: "Testing & QA",
    items: ["Jest", "Playwright", "Cypress", "Unit Testing", "E2E Testing", "WCAG / Accessibility", "Telemetry"],
  },
  {
    category: "DevOps & Tooling",
    items: ["Webpack", "Babel", "Git", "CI/CD", "Jenkins", "AWS (S3, CloudFront)", "Azure", "NPM", "Yarn"],
  },
  {
    category: "Design & Delivery",
    items: ["Figma", "InVision", "Adobe Photoshop", "Design Systems", "Wireframing", "Agile/Scrum", "Jira", "Confluence"],
  },
];

export const achievements = [
  { metric: "40%", label: "Page load improvement at Microsoft Travel Hub" },
  { metric: "35%", label: "UI defect reduction via 100+ code reviews" },
  { metric: "22%", label: "Bundle size reduction via Webpack profiling" },
  { metric: "6 yrs", label: "Enterprise React / Next.js experience" },
];
