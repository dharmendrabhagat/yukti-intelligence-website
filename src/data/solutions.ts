export interface IndustrySolution {
  id: string;
  sector: string;
  headline: string;
  overview: string;
  challenges: string[];
  opportunities: string[];
  recommendedServices: { label: string; href: string }[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: 'startups',
    sector: 'Startups',
    headline: 'Move from concept to dependable digital product without technical debt',
    overview:
      'Early-stage teams need lean, thoughtful execution—shipping credible web platforms, custom MVPs, and AI-enabled workflows that can evolve as product-market fit sharpens.',
    challenges: [
      'Translating founder vision into a realistic technical roadmap',
      'Building a credible online presence and lead pipeline quickly',
      'Keeping manual operations manageable with a lean team',
    ],
    opportunities: [
      'MVP web applications and scalable backend foundations',
      'AI assistants for customer onboarding and internal knowledge',
      'High-clarity product websites and conversion-ready landing pages',
      'Technical architecture consulting before major engineering spend',
    ],
    recommendedServices: [
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Custom Software', href: '/services/software-development' },
    ],
  },
  {
    id: 'smes',
    sector: 'Small & Medium Businesses',
    headline: 'Modernise everyday operations and strengthen digital credibility',
    overview:
      'Growing SMEs frequently outgrow manual spreadsheets and basic brochure websites. Practical automation and well-structured web systems unlock capacity without disrupting daily business.',
    challenges: [
      'Repetitive administrative work across email, invoicing, and reporting',
      'Outdated websites that do not reflect current service quality',
      'Disconnected tools that require manual copying of business data',
    ],
    opportunities: [
      'Workflow automation linking forms, spreadsheets, email, and CRMs',
      'Professional corporate websites designed for search and enquiries',
      'AI document extraction for quotes, purchase orders, and receipts',
      'Ongoing application maintenance and technical support',
    ],
    recommendedServices: [
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Consulting & Support', href: '/services/technology-consulting' },
    ],
  },
  {
    id: 'professional-services',
    sector: 'Professional Services',
    headline: 'Streamline client intake, documentation, and knowledge workflows',
    overview:
      'Advisory firms, agencies, accounting practices, and consultancies rely on responsiveness, accuracy, and trust. Intelligent workflows reduce administrative overhead so specialists focus on clients.',
    challenges: [
      'Time-consuming client onboarding and document collection',
      'Searching across scattered proposals, templates, and guidelines',
      'Manual follow-ups and inconsistent enquiry qualification',
    ],
    opportunities: [
      'Structured client intake portals and automated enquiry routing',
      'Internal AI knowledge assistants grounded in firm documentation',
      'Authoritative corporate websites with editorial insight hubs',
      'Custom reporting dashboards and client status portals',
    ],
    recommendedServices: [
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Custom Software', href: '/services/software-development' },
    ],
  },
  {
    id: 'healthcare-technology',
    sector: 'Healthcare Technology',
    headline: 'Support operational clarity across administrative and digital workflows',
    overview:
      'Healthcare organisations, clinics, and health-tech ventures benefit from dependable digital front doors, structured administrative automation, and careful system integration.',
    challenges: [
      'High volume of routine scheduling, intake, and FAQ enquiries',
      'Manual coordination across forms, records, and administrative systems',
      'Need for clear, accessible, mobile-friendly digital interfaces',
    ],
    opportunities: [
      'Accessible web portals for information, enquiries, and appointment requests',
      'Structured document intake and administrative triage workflows',
      'API integration between scheduling, billing, and operational platforms',
      'Infrastructure guidance focused on reliability and data discipline',
    ],
    recommendedServices: [
      { label: 'Custom Software', href: '/services/software-development' },
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Consulting & Support', href: '/services/technology-consulting' },
    ],
  },
  {
    id: 'ecommerce-retail',
    sector: 'E-Commerce & Retail',
    headline: 'Automate support, catalogue operations, and customer journeys',
    overview:
      'Modern retail and D2C businesses juggle storefront performance, inventory updates, order enquiries, and supplier data. Targeted automation and custom integrations keep operations smooth.',
    challenges: [
      'Repetitive customer enquiries around orders, returns, and product details',
      'Manual catalogue updates and disconnected inventory or ERP tools',
      'Slow landing pages that hurt conversion on mobile devices',
    ],
    opportunities: [
      'AI-assisted customer support triage with human escalation paths',
      'API bridges syncing storefronts, inventory, and accounting systems',
      'Fast campaign landing pages and custom web storefronts',
      'Automated supplier document and order status processing',
    ],
    recommendedServices: [
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Custom Software', href: '/services/software-development' },
    ],
  },
  {
    id: 'internal-operations',
    sector: 'Internal Business Operations',
    headline: 'Connect fragmented workflows into reliable, low-friction systems',
    overview:
      'Across industries, back-office teams spend significant energy bridging gaps between software tools. Purpose-built internal tools and process automation restore focus and data accuracy.',
    challenges: [
      'Approval bottlenecks managed through long email threads',
      'Manual consolidation of operational metrics from multiple tools',
      'Legacy internal applications that are hard to maintain or extend',
    ],
    opportunities: [
      'Custom internal portals for approvals, tracking, and reporting',
      'Event-driven API integrations eliminating duplicate manual entry',
      'AI-assisted summarisation and classification of operational requests',
      'Step-by-step modernisation of existing legacy tools',
    ],
    recommendedServices: [
      { label: 'Custom Software', href: '/services/software-development' },
      { label: 'AI & Automation', href: '/services/ai-automation' },
      { label: 'Consulting & Support', href: '/services/technology-consulting' },
    ],
  },
];
