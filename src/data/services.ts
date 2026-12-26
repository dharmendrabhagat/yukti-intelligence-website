export type ServiceIconKey =
  | 'sparkles'
  | 'globe'
  | 'code'
  | 'compass';

export interface ServicePillar {
  slug: string;
  href: string;
  contactServiceParam: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  flagship?: boolean;
  icon: ServiceIconKey;
  highlights: string[];
  ctaLabel: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: 'ai-automation',
    href: '/services/ai-automation',
    contactServiceParam: 'AI & Automation',
    title: 'AI & Intelligent Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Flagship capability for practical operational leverage',
    summary:
      'Design and deploy reliable AI agents, internal business assistants, document processing pipelines, and workflow automations that connect cleanly to your existing tools.',
    image: '/images/service-ai.jpg',
    imageAlt: 'AI workflow automation interface displaying structured document extraction and approval steps',
    flagship: true,
    icon: 'sparkles',
    highlights: [
      'AI agent development & business assistants',
      'Intelligent document & intake processing',
      'Customer support & process automation',
      'AI-powered API & system integrations',
    ],
    ctaLabel: 'Discuss an AI Project',
  },
  {
    slug: 'web-development',
    href: '/services/web-development',
    contactServiceParam: 'Website Development',
    title: 'Website & Web Development',
    shortTitle: 'Web Development',
    tagline: 'Credible digital presence engineered for speed and clarity',
    summary:
      'Build modern corporate websites, lead-generation platforms, and responsive web applications engineered for performance, accessibility, search visibility, and maintainability.',
    image: '/images/service-web.jpg',
    imageAlt: 'Responsive corporate website displayed across laptop and smartphone screens',
    icon: 'globe',
    highlights: [
      'Corporate & business websites',
      'Conversion-focused landing pages',
      'Custom responsive web applications',
      'Redesigns & ongoing maintenance',
    ],
    ctaLabel: 'Build Your Website',
  },
  {
    slug: 'software-development',
    href: '/services/software-development',
    contactServiceParam: 'Custom Software',
    title: 'Custom Software Engineering',
    shortTitle: 'Custom Software',
    tagline: 'Tailored applications aligned to how your business actually works',
    summary:
      'Develop dependable backend systems, custom business applications, APIs, database architectures, and internal tools built around your real operational workflows.',
    image: '/images/service-software.jpg',
    imageAlt: 'Custom software engineering and live API integration dashboard',
    icon: 'code',
    highlights: [
      'Custom business & internal applications',
      'Backend systems & API integrations',
      'Database design & modernisation',
      'Legacy improvements & maintenance',
    ],
    ctaLabel: 'Discuss Your Software Project',
  },
  {
    slug: 'technology-consulting',
    href: '/services/technology-consulting',
    contactServiceParam: 'Technology Consulting',
    title: 'Technology Consulting & Support',
    shortTitle: 'Consulting & Support',
    tagline: 'Clear architectural guidance and dependable technical partnership',
    summary:
      'Navigate technology decisions, cloud infrastructure planning, system integration, and operational troubleshooting with pragmatic engineering advice.',
    image: '/images/service-consulting.jpg',
    imageAlt: 'Cloud architecture and technology consulting briefing display',
    icon: 'compass',
    highlights: [
      'Technology planning & architecture',
      'Cloud & infrastructure guidance',
      'System integration & troubleshooting',
      'Ongoing application support',
    ],
    ctaLabel: 'Talk to a Technology Consultant',
  },
];

export const WHY_YUKTI_PILLARS = [
  {
    number: '01',
    title: 'Business-First Thinking',
    description:
      'Every technical choice begins with operational clarity. We focus on the bottleneck, workflow, or customer outcome before selecting tools or frameworks.',
  },
  {
    number: '02',
    title: 'Practical Innovation',
    description:
      'We apply AI, automation, and modern engineering where they deliver genuine everyday utility—avoiding hype, unnecessary complexity, and fragile prototypes.',
  },
  {
    number: '03',
    title: 'Reliable Engineering',
    description:
      'Clean architecture, readable code, sensible security defaults, and maintainable systems designed so your business can operate and grow with confidence.',
  },
  {
    number: '04',
    title: 'Continuous Improvement',
    description:
      'Launch is the beginning of real-world learning. We build systems that can be measured, refined, and expanded steadily as your business evolves.',
  },
] as const;

export const FEATURED_SOLUTIONS = [
  {
    category: 'AI & Automation',
    title: 'Automated Document Intake & Data Extraction',
    problem:
      'Teams lose hours every week manually reading invoices, enquiry forms, or PDFs and re-typing details into spreadsheets or operational tools.',
    approach:
      'An AI-assisted document pipeline extracts structured fields, validates key entries, flags exceptions for human review, and syncs clean records via API.',
    serviceHref: '/services/ai-automation',
  },
  {
    category: 'AI & Support',
    title: 'Knowledge-Grounded Business Assistants',
    problem:
      'Founders and staff repeatedly answer the same internal policy, product specification, or customer onboarding questions across email and chat.',
    approach:
      'A private AI assistant connected to approved company documents drafts accurate responses, routes complex requests, and keeps humans in control.',
    serviceHref: '/services/ai-automation',
  },
  {
    category: 'Web & Lead Generation',
    title: 'High-Clarity Corporate & Lead-Generation Platforms',
    problem:
      'Growing businesses often rely on outdated or slow websites that fail to communicate credibility or convert qualified visitors into enquiries.',
    approach:
      'A structured, fast, SEO-ready web platform with clear positioning, responsive layouts, and validated enquiry workflows connected to your inbox or CRM.',
    serviceHref: '/services/web-development',
  },
  {
    category: 'Custom Software',
    title: 'Unified Internal Operations & API Bridges',
    problem:
      'Disconnected spreadsheets, billing tools, and legacy software create duplicate entry, visibility gaps, and manual handoff errors.',
    approach:
      'Custom internal portals and reliable API integrations connect existing systems into one coherent workflow tailored to your team.',
    serviceHref: '/services/software-development',
  },
] as const;

export const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Discover',
    summary: 'Understand the real operational context.',
    detail:
      'We listen carefully to your business goals, examine existing workflows, identify friction points, and clarify what success looks like before writing code.',
  },
  {
    step: '02',
    title: 'Strategise',
    summary: 'Design a practical, right-sized architecture.',
    detail:
      'We define scope, select appropriate technologies, map integrations and risks, and outline a transparent execution plan without over-engineering.',
  },
  {
    step: '03',
    title: 'Build',
    summary: 'Engineer with precision and transparency.',
    detail:
      'We develop, integrate, and test iteratively—delivering clean, responsive, maintainable software and AI workflows with clear visibility at every milestone.',
  },
  {
    step: '04',
    title: 'Improve',
    summary: 'Refine, support, and evolve over time.',
    detail:
      'Once live, we monitor reliability, gather real usage feedback, and iterate steadily so your technology stays aligned with business growth.',
  },
] as const;
