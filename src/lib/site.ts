export const SITE_CONFIG = {
  name: 'Yukti Intelligence',
  shortName: 'Yukti',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://yuktiintelligence.in',
  tagline: 'Practical Technology. Intelligent Growth.',
  supportingMessage: 'Turning ideas into intelligent digital solutions.',
  description:
    'Yukti Intelligence is a technology solutions company in India helping startups, SMEs, and growing organisations build practical digital solutions through AI, automation, web development, custom software, and technology consulting.',
  contactEmail: 'hello@yuktiintelligence.in',
  supportEmail: 'support@yuktiintelligence.in',
  contactEmailNote:
    'Direct business enquiries and project discussions.',
  markets: 'India & International',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    {
      label: 'Services',
      href: '/services',
      children: [
        {
          label: 'AI & Intelligent Automation',
          href: '/services/ai-automation',
          description: 'AI agents, business assistants, document processing, and workflow automation.',
          badge: 'Flagship',
        },
        {
          label: 'Website & Web Development',
          href: '/services/web-development',
          description: 'Corporate websites, lead-generation sites, web applications, and maintenance.',
        },
        {
          label: 'Custom Software Engineering',
          href: '/services/software-development',
          description: 'Tailored business applications, APIs, backend systems, and internal tools.',
        },
        {
          label: 'Technology Consulting & Support',
          href: '/services/technology-consulting',
          description: 'Architecture guidance, cloud planning, system integration, and support.',
        },
      ],
    },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
