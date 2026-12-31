export const SITE = {
  name: "SPD Technologies",
  tagline: "Building Secure. Delivering Smart. Engineering Reliable.",
  heroHeadline: "Engineering Digital Solutions That Move Businesses Forward.",
  heroDescription:
    "SPD Technologies builds secure mobile applications, modern web platforms, reliable backend systems and intelligent AI-powered solutions.",
  email: "spdtechnologies.support@gmail.com",
  emailHref: "mailto:spdtechnologies.support@gmail.com",
  formSubmitAjaxUrl: "https://formsubmit.co/ajax/spdtechnologies.support@gmail.com",
  whatsappNumber: "0764601499",
  whatsappIntl: "+94 76 460 1499",
  whatsappHref: "https://wa.me/94764601499",
  country: "Sri Lanka",
  domain: "https://spdtechnologies.lk",
  logo: "/images/spd-logo.png",
  ogImage: "/images/og-image.png",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Technologies", href: "/technologies/" },
  { label: "Contact", href: "/contact/" },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon:
    | "smartphone"
    | "globe"
    | "shield"
    | "brain"
    | "server"
    | "wrench";
  features: string[];
  deliverables: string;
  illustration?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "mobile-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    summary:
      "Cross-platform mobile apps for Android and iOS engineered for smooth usability, speed and everyday reliability.",
    description:
      "We design and build production-ready mobile applications that deliver consistent performance across Android and iOS from a clean, maintainable codebase.",
    icon: "smartphone",
    features: [
      "Android and iOS apps",
      "Flutter cross-platform builds",
      "User accounts & security",
      "Cloud-connected workflows",
    ],
    deliverables: "Store-ready mobile builds with polished interfaces and dependable backend connectivity.",
    illustration: "/images/apps-illustration.jpg",
  },
  {
    id: "web-development",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    summary:
      "Fast, responsive web applications, business platforms and admin dashboards built for clarity and day-to-day reliability.",
    description:
      "From customer-facing platforms to internal operational dashboards, we engineer web applications that stay fast, accessible and straightforward to evolve.",
    icon: "globe",
    features: [
      "Responsive web applications",
      "Business platforms",
      "Admin dashboards",
      "Custom workflow portals",
    ],
    deliverables: "Responsive UI, component-driven frontend, and structured data workflows.",
    illustration: "/images/hero-showcase.jpg",
  },
  {
    id: "secure-backend",
    title: "Secure Backend Development",
    shortTitle: "Secure Backend",
    summary:
      "Scalable backend systems, role-based access control and resilient database architecture designed with security in mind.",
    description:
      "Every dependable product rests on a disciplined backend. We build clean service layers, well-normalized schemas and explicit authorization boundaries.",
    icon: "shield",
    features: [
      "Scalable backend systems",
      "Access control & security",
      "Structured data architecture",
      "Reliable service design",
    ],
    deliverables: "Clean service architecture, relational schemas, and hardened access policies.",
    illustration: "/images/architecture-illustration.jpg",
  },
  {
    id: "ai-solutions",
    title: "Artificial Intelligence Solutions",
    shortTitle: "AI Solutions",
    summary:
      "Practical AI-powered software combining custom models, machine learning and intelligent workflow automation.",
    description:
      "We apply AI to real business workflows—whether integrating trusted cloud AI services, deploying private local models, or building custom ML pipelines.",
    icon: "brain",
    features: [
      "AI-powered applications",
      "Intelligent automation",
      "Custom & local AI models",
      "Machine learning solutions",
    ],
    deliverables: "Evaluated model workflows, automation pipelines, and reliable fallback handling.",
    illustration: "/images/ai-illustration.jpg",
  },
  {
    id: "deployment-infrastructure",
    title: "Deployment and Infrastructure",
    shortTitle: "Deployment",
    summary:
      "Containerized Docker deployments, Linux server configuration and disciplined production release setups.",
    description:
      "We bridge the gap between working code and dependable production environments using repeatable containerization, clear configuration and safe release routines.",
    icon: "server",
    features: [
      "Docker deployment",
      "Production server setup",
      "Cloud & Linux hosting",
      "Application release support",
    ],
    deliverables: "Containerized runtime setup, environment hardening checklist, and release guidance.",
  },
  {
    id: "maintenance-support",
    title: "Maintenance and Technical Support",
    shortTitle: "Maintenance & Support",
    summary:
      "Ongoing bug fixing, security updates, performance tuning and incremental feature enhancements.",
    description:
      "Software continues to evolve after launch. We help teams keep applications stable, updated and aligned with changing operational requirements.",
    icon: "wrench",
    features: [
      "Bug fixing & stability",
      "Security updates",
      "Performance optimization",
      "Feature enhancements",
    ],
    deliverables: "Prioritized issue resolution, dependency updates, and transparent status communication.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Security-First Architecture",
    description:
      "Authentication, authorization, validation and data boundaries are treated as core engineering decisions rather than afterthoughts.",
    icon: "shield-check" as const,
  },
  {
    title: "Clean, Maintainable Code",
    description:
      "Well-structured repositories, clear typing and modular components reduce long-term maintenance costs and accelerate future updates.",
    icon: "layers" as const,
  },
  {
    title: "Practical AI Integration",
    description:
      "We apply machine learning and AI APIs where they solve concrete business problems—avoiding unnecessary complexity.",
    icon: "cpu" as const,
  },
  {
    title: "Direct Engineering Communication",
    description:
      "Clear scope definition, honest technical trade-offs and direct contact via email or WhatsApp keep projects moving smoothly.",
    icon: "message-square" as const,
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We clarify goals, user workflows, constraints and security requirements before writing production code.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "We plan system boundaries, database structure, API contracts and clean interface layouts for review.",
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description:
      "Software is built in focused milestones with readable code, integrated testing and clear progress updates.",
  },
  {
    step: "04",
    title: "Deployment & Support",
    description:
      "We assist with production release, configuration verification and ongoing maintenance as needs evolve.",
  },
] as const;

export const CORE_PRINCIPLES = [
  {
    title: "Security-Conscious Engineering",
    description:
      "Every layer—from mobile client storage to backend role-based access control and server configuration—is built with thoughtful defensive practices.",
    icon: "shield" as const,
  },
  {
    title: "Practical Innovation",
    description:
      "We adopt modern frameworks and AI capabilities when they deliver measurable reliability, speed or usability gains for the problem at hand.",
    icon: "sparkles" as const,
  },
  {
    title: "Maintainability",
    description:
      "Clear code organization, typed interfaces and repeatable deployments ensure software remains understandable and adaptable over time.",
    icon: "layers" as const,
  },
  {
    title: "Clear Communication",
    description:
      "Straightforward timelines, realistic scoping and direct technical feedback help clients make confident decisions at every stage.",
    icon: "message-circle" as const,
  },
] as const;

export interface TechGroup {
  category: string;
  description: string;
  accent: string;
  items: {
    name: string;
    role: string;
    details: string;
  }[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    category: "Mobile Engineering",
    description:
      "Cross-platform mobile development focused on smooth interfaces, reliable state flow and consistent behavior across Android and iOS.",
    accent: "from-[#0756C9] to-[#00A8FF]",
    items: [
      {
        name: "Flutter",
        role: "Cross-Platform UI Toolkit",
        details: "Single codebase delivery for Android and iOS with expressive, native-feeling interfaces.",
      },
      {
        name: "Dart",
        role: "Application Language",
        details: "Strongly typed, sound null-safe language supporting predictable mobile application logic.",
      },
    ],
  },
  {
    category: "Frontend & Web Platforms",
    description:
      "Modern, responsive web engineering designed for speed, accessibility and clean component reuse.",
    accent: "from-[#061638] to-[#0756C9]",
    items: [
      {
        name: "React",
        role: "UI Component Library",
        details: "Composable, interactive interfaces structured around reusable components and clean state.",
      },
      {
        name: "Next.js",
        role: "Web Application Framework",
        details: "App Router architecture supporting static exports, structured routing and strong SEO metadata.",
      },
      {
        name: "TypeScript",
        role: "Typed JavaScript",
        details: "Compile-time type safety that catches integration errors early and improves maintainability.",
      },
    ],
  },
  {
    category: "Backend & API Systems",
    description:
      "Structured server-side engineering for REST APIs, business logic, authentication and role-based access control.",
    accent: "from-[#0756C9] to-[#061638]",
    items: [
      {
        name: "Python",
        role: "Backend & Data Language",
        details: "Versatile foundation for API development, automation scripts and AI/ML integration.",
      },
      {
        name: "FastAPI",
        role: "Modern API Framework",
        details: "High-clarity typed REST APIs with automatic request validation and OpenAPI schema generation.",
      },
      {
        name: "Java",
        role: "Enterprise Backend Language",
        details: "Mature, statically typed runtime suited for structured, long-lived business systems.",
      },
      {
        name: "Spring Boot",
        role: "Backend Application Framework",
        details: "Production-focused architecture for secure APIs, layered services and access control.",
      },
    ],
  },
  {
    category: "Relational Databases",
    description:
      "Disciplined schema design, transactional consistency and reliable query performance for data-driven products.",
    accent: "from-[#00A8FF] to-[#0756C9]",
    items: [
      {
        name: "PostgreSQL",
        role: "Relational Database",
        details: "Strong data integrity, rich indexing and flexible support for complex operational queries.",
      },
      {
        name: "MySQL",
        role: "Relational Database",
        details: "Widely adopted relational engine suited for dependable web and business applications.",
      },
    ],
  },
  {
    category: "Artificial Intelligence & ML",
    description:
      "Applied intelligence ranging from external AI API integrations to locally hosted models and custom ML pipelines.",
    accent: "from-[#0756C9] to-[#00A8FF]",
    items: [
      {
        name: "Machine Learning",
        role: "Predictive & Analytical Models",
        details: "Structured modeling for classification, forecasting, recommendation and intelligent automation.",
      },
      {
        name: "Deep Learning",
        role: "Neural Network Architectures",
        details: "Applied vision, language and pattern-recognition workflows tailored to practical use cases.",
      },
    ],
  },
  {
    category: "Infrastructure & Operations",
    description:
      "Repeatable packaging and stable Linux server foundations for smooth, predictable deployments.",
    accent: "from-[#061638] to-[#00A8FF]",
    items: [
      {
        name: "Docker",
        role: "Containerization",
        details: "Consistent runtime environments that simplify testing, handoff and production deployment.",
      },
      {
        name: "Linux",
        role: "Server Environment",
        details: "Reliable host configuration, process management, networking and routine security maintenance.",
      },
    ],
  },
];
