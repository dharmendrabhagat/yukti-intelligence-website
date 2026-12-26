export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: 'AI & Agents' | 'Web Strategy' | 'Automation';
  readTime: string;
  publishedDate: string;
  displayDate: string;
  editorialType: 'Editorial Guide';
  keyTakeaways: string[];
  sections: ArticleSection[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
}

export const ARTICLE_CATEGORIES = ['All', 'AI & Agents', 'Web Strategy', 'Automation'] as const;

export const ARTICLES: Article[] = [
  {
    slug: 'how-ai-agents-can-improve-small-business-operations',
    title: 'How AI Agents Can Improve Small Business Operations',
    excerpt:
      'A practical look at what AI agents actually do, where they fit inside day-to-day small business workflows, and how to adopt them safely without over-engineering.',
    category: 'AI & Agents',
    readTime: '6 min read',
    publishedDate: '2026-11-18',
    displayDate: 'November 2026',
    editorialType: 'Editorial Guide',
    keyTakeaways: [
      'AI agents work best on well-defined, repeatable workflows with clear boundaries and human oversight.',
      'Start with high-friction operational bottlenecks such as enquiry triage, document extraction, and internal knowledge lookup.',
      'Reliable integrations and clear escalation rules matter more than chasing complex autonomous demos.',
    ],
    sections: [
      {
        heading: 'Moving Past AI Hype Toward Everyday Utility',
        paragraphs: [
          'Small and medium businesses rarely need experimental research systems. What they need is relief from repetitive coordination: sorting incoming enquiries, extracting information from attachments, drafting routine responses, and keeping operational tools up to date.',
          'An AI agent differs from a simple chat window because it can follow structured instructions, consult approved business context, and trigger specific tool actions—such as creating a ticket, updating a record, or preparing a summary for a team member to approve.',
        ],
      },
      {
        heading: 'Four Practical Areas Where AI Agents Add Immediate Value',
        paragraphs: [
          'The strongest early use cases share two traits: the task happens frequently, and the output is easy for a human to verify quickly.',
        ],
        bullets: [
          'Enquiry triage and qualification: Categorise incoming website or email enquiries, extract key requirements, and draft an accurate first response for review.',
          'Document intake and structuring: Read vendor invoices, application forms, or PDFs and map key fields into a structured spreadsheet or internal database.',
          'Internal knowledge assistance: Help staff find answers across SOPs, product guides, and onboarding documents without interrupting senior team members.',
          'Customer support preparation: Answer routine policy or status questions using approved documentation while escalating nuanced issues cleanly to a person.',
        ],
      },
      {
        heading: 'Designing With Guardrails and Human-in-the-Loop Controls',
        paragraphs: [
          'Trust is earned through predictability. Well-engineered AI workflows define exactly what the agent can read, what actions require human confirmation, and how uncertain cases are escalated.',
          'Instead of replacing core business judgment, a practical agent prepares clean drafts, surfaces relevant context, and eliminates manual copy-paste work—allowing your team to make faster, better-informed decisions.',
        ],
      },
      {
        heading: 'How to Start Without Over-Investing',
        paragraphs: [
          'Begin by mapping one workflow that consumes predictable weekly hours. Document the inputs, decision rules, and destination systems. Build a focused, measurable first version, evaluate its accuracy with real examples, and expand only once the core workflow proves dependable.',
        ],
      },
    ],
    relatedServiceHref: '/services/ai-automation',
    relatedServiceLabel: 'Explore AI & Intelligent Automation',
  },
  {
    slug: 'why-every-growing-business-needs-a-professional-website',
    title: 'Why Every Growing Business Needs a Professional Website',
    excerpt:
      'Before prospects book a call or reply to a proposal, they check your website. Here is how clarity, performance, and structure turn your site into a credible growth asset.',
    category: 'Web Strategy',
    readTime: '5 min read',
    publishedDate: '2026-11-28',
    displayDate: 'November 2026',
    editorialType: 'Editorial Guide',
    keyTakeaways: [
      'A business website acts as your primary credibility check for both local and international decision-makers.',
      'Clear service positioning and structured navigation outperform cluttered designs and vague buzzwords.',
      'Technical fundamentals—mobile responsiveness, fast loading, SEO metadata, and working enquiry flows—directly affect lead quality.',
    ],
    sections: [
      {
        heading: 'Your Website Is Often Your First Business Conversation',
        paragraphs: [
          'Even when new opportunities arrive through referrals or direct outreach, decision-makers almost always inspect a company online before committing time to a meeting. A slow, outdated, or unclear website creates friction and doubt before you ever speak.',
          'Conversely, a well-structured corporate website communicates discipline, clarity of thinking, and respect for the visitor’s time—qualities clients naturally associate with how you will deliver your work.',
        ],
      },
      {
        heading: 'What Separates a Credible Business Website From a Generic Template',
        paragraphs: [
          'Visual polish matters, but effectiveness comes from how well design and information architecture work together to answer a prospect’s core questions.',
        ],
        bullets: [
          'Immediate clarity: Visitors should understand what you do, who you help, and what action to take within seconds of landing.',
          'Dedicated service pages: Separate, focused pages for each core offering improve both reader comprehension and search engine discoverability.',
          'Responsive engineering: Decision-makers browse on phones, tablets, and desktops; layouts and enquiry forms must feel effortless on every screen.',
          'Search and accessibility foundations: Semantic HTML, clean URLs, descriptive metadata, and fast page loads help qualified prospects find you organically.',
        ],
      },
      {
        heading: 'Turning Visitors Into Qualified Conversations',
        paragraphs: [
          'A website should do more than list services—it should guide interested visitors toward a structured enquiry. Thoughtful contact forms that capture project context, service interest, and timeline make initial conversations far more productive for both sides.',
        ],
      },
      {
        heading: 'Treating Your Website as a Living Asset',
        paragraphs: [
          'As your capabilities grow, your website should grow cleanly alongside them. Building on a maintainable modern architecture makes it straightforward to publish new educational articles, refine service offerings, and keep performance sharp over time.',
        ],
      },
    ],
    relatedServiceHref: '/services/web-development',
    relatedServiceLabel: 'Explore Website & Web Development',
  },
  {
    slug: 'practical-automation-opportunities-for-modern-businesses',
    title: 'Practical Automation Opportunities for Modern Businesses',
    excerpt:
      'You do not need a massive enterprise budget to eliminate manual busywork. Discover practical process automation patterns that connect everyday business tools cleanly.',
    category: 'Automation',
    readTime: '6 min read',
    publishedDate: '2026-12-06',
    displayDate: 'December 2026',
    editorialType: 'Editorial Guide',
    keyTakeaways: [
      'Most operational drag comes from manual handoffs between disconnected tools such as forms, email, spreadsheets, and billing software.',
      'Combining deterministic API integrations with targeted AI steps produces reliable, auditable automation.',
      'Prioritise workflows that are frequent, rule-based, and prone to human copy-paste errors.',
    ],
    sections: [
      {
        heading: 'Where Manual Friction Quietly Accumulates',
        paragraphs: [
          'As a business grows, teams adopt useful point tools—one for email, another for spreadsheets, another for accounting, and another for customer tracking. Each tool works fine on its own, yet staff end up acting as the manual bridge between them.',
          'Copying enquiry details into a tracker, sending confirmation emails, generating recurring summaries, or chasing internal approvals consumes hours of skilled time and introduces avoidable data errors.',
        ],
      },
      {
        heading: 'High-Value Automation Patterns Worth Evaluating',
        paragraphs: [
          'Practical business process automation focuses on dependable connections rather than flashy complexity. Common starting points include:',
        ],
        bullets: [
          'Lead and enquiry routing: Automatically validate form submissions, log them into your CRM or workspace, notify the right owner, and send a clean acknowledgement.',
          'Document and invoice workflows: Capture incoming attachments, extract structured fields, route exceptions for approval, and archive records consistently.',
          'Scheduled operational reporting: Pull key figures from databases or SaaS APIs on a schedule and deliver concise internal summaries without manual spreadsheet assembly.',
          'Onboarding and handoff checklists: Trigger structured task lists, folder setup, and welcome communications automatically when a new project begins.',
        ],
      },
      {
        heading: 'Choosing Between Standard API Automation and AI Automation',
        paragraphs: [
          'Not every step needs an AI model. When data is already structured and rules are fixed, standard API integrations are faster, cheaper, and completely deterministic.',
          'AI becomes valuable at the unstructured edges—reading messy emails, interpreting PDFs, classifying free-text requests, or drafting contextual summaries—before handing structured output back to reliable traditional software.',
        ],
      },
      {
        heading: 'Building Automations That Stay Reliable',
        paragraphs: [
          'Good automation includes error handling, clear logging, and simple documentation so your team always knows what ran and why. When engineered thoughtfully, automation quietly gives your business hours back every single week.',
        ],
      },
    ],
    relatedServiceHref: '/services/ai-automation',
    relatedServiceLabel: 'Explore AI & Intelligent Automation',
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
