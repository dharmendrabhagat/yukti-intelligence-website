import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  FileSearch,
  Headphones,
  Lightbulb,
  MessageSquareText,
  PlugZap,
  RefreshCw,
  Workflow,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AIWorkflowDiagram } from '@/components/AIWorkflowDiagram';
import { CTASection } from '@/components/CTASection';
import { MotionReveal } from '@/components/MotionReveal';
import { buildPageMetadata, getServiceJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'AI & Intelligent Automation',
  description:
    'Flagship AI agent development, business AI assistants, intelligent workflow automation, document processing, and customer support automation for growing businesses in India and globally.',
  path: '/services/ai-automation',
  keywords: [
    'AI automation company India',
    'AI agent development',
    'business AI assistants',
    'intelligent workflow automation',
    'document processing AI',
    'AI solutions for small businesses',
  ],
});

const AI_CAPABILITIES = [
  {
    icon: Bot,
    title: 'AI Agent Development',
    description:
      'Purpose-built AI agents that follow structured business rules, inspect approved context, and execute bounded tasks across your software tools.',
  },
  {
    icon: MessageSquareText,
    title: 'Business AI Assistants',
    description:
      'Private internal assistants connected to your SOPs, product guides, and company knowledge so staff get accurate, grounded answers quickly.',
  },
  {
    icon: Workflow,
    title: 'Intelligent Workflow Automation',
    description:
      'End-to-end automated pipelines combining AI reasoning with reliable software logic to eliminate repetitive handoffs between apps.',
  },
  {
    icon: FileSearch,
    title: 'Document Processing',
    description:
      'Automated reading, classification, and structured field extraction from invoices, PDFs, onboarding forms, and operational attachments.',
  },
  {
    icon: PlugZap,
    title: 'AI-Powered Integrations',
    description:
      'Connect modern language and document models cleanly to your CRM, email, spreadsheets, databases, and internal APIs.',
  },
  {
    icon: Headphones,
    title: 'Customer Support Automation',
    description:
      'Automated enquiry triage, draft responses grounded in your approved policies, and clean escalation paths to human support specialists.',
  },
  {
    icon: RefreshCw,
    title: 'Business Process Automation',
    description:
      'Streamline recurring operational cycles—from lead qualification and onboarding checklists to internal approvals and scheduled summaries.',
  },
  {
    icon: Lightbulb,
    title: 'AI Implementation Consulting',
    description:
      'Pragmatic assessment of where AI adds genuine value in your business, what data readiness is needed, and how to roll out safely.',
  },
];

const BUSINESS_USE_CASES = [
  {
    title: 'Turning Unstructured Enquiries Into Clean CRM Records',
    plainExplanation:
      'When prospects write long emails or attach project briefs, an AI workflow reads the message, identifies the requested service, extracts contact and scope details, creates a structured record, and drafts a clear reply for your team to review.',
  },
  {
    title: 'Reducing Manual Invoice & Document Entry',
    plainExplanation:
      'Instead of staff manually typing vendor names, line items, and totals from PDFs into accounting sheets, an automated document pipeline extracts and validates fields and highlights only exceptions for human check.',
  },
  {
    title: 'Answering Repetitive Internal & Customer Questions',
    plainExplanation:
      'A knowledge-grounded assistant references only your approved guides, pricing rules, or onboarding steps—helping new employees and customers get consistent answers without waiting on busy managers.',
  },
];

export default function AIAutomationPage() {
  const serviceJsonLd = getServiceJsonLd({
    name: 'AI & Intelligent Automation',
    description:
      'AI agent development, business AI assistants, intelligent workflow automation, document processing, and AI implementation consulting.',
    path: '/services/ai-automation',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid-48 opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-site relative z-10">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Services', href: '/services' },
              { name: 'AI & Intelligent Automation', href: '/services/ai-automation' },
            ]}
          />

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Flagship Service
            </span>
            <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              AI &amp; Intelligent Automation
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Practical AI systems engineered to fit seamlessly into how your business operates—
              reducing manual busywork, improving response consistency, and keeping humans in
              control.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?service=ai-automation" className="btn-primary">
                Discuss an AI Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="#workflow-blueprint" className="btn-secondary-dark">
                See How It Connects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workflow Blueprint */}
      <section id="workflow-blueprint" className="section-padding bg-brand-surface border-b border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <AIWorkflowDiagram />
          </MotionReveal>
        </div>
      </section>

      {/* 8 Core AI Capabilities */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">What We Build</p>
              <h2 className="section-heading mt-3">
                Comprehensive AI &amp; automation capabilities
              </h2>
              <p className="section-subheading mt-4">
                Every solution is scoped around a clear operational bottleneck—never deployed
                for novelty alone.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AI_CAPABILITIES.map((item, index) => {
              const Icon = item.icon;
              return (
                <MotionReveal key={item.title} delay={index * 0.04}>
                  <div className="card-surface flex h-full flex-col p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface text-brand-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-base font-bold text-navy-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Understandable Business Use Cases */}
      <section className="section-padding bg-brand-surface border-y border-slate-200/70">
        <div className="container-site">
          <MotionReveal>
            <div className="max-w-2xl">
              <p className="section-eyebrow">In Plain Language</p>
              <h2 className="section-heading mt-3">
                Practical business use cases
              </h2>
              <p className="section-subheading mt-4">
                How intelligent automation translates into everyday operational relief for small
                businesses, startups, and growing teams.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BUSINESS_USE_CASES.map((useCase, index) => (
              <MotionReveal key={useCase.title} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-7 shadow-card">
                  <span className="font-heading text-xs font-extrabold tracking-[0.18em] text-brand-blue">
                    USE CASE 0{index + 1}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
                    {useCase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {useCase.plainExplanation}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>

          {/* Engineering Guardrails */}
          <MotionReveal delay={0.1}>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-navy-900">
                Our Responsible AI Engineering Principles
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 text-sm text-brand-ink">
                {[
                  'Human-in-the-loop review for sensitive customer or financial actions',
                  'Strict data boundaries—connecting only to approved business sources',
                  'Fallback logic and clear logs so workflows remain transparent and debuggable',
                ].map((principle) => (
                  <div key={principle} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                      aria-hidden="true"
                    />
                    <span>{principle}</span>
                  </div>
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <CTASection
        eyebrow="AI & Intelligent Automation"
        headline="Have a repetitive workflow you want to automate thoughtfully?"
        description="Share your current process and tools. We will help you evaluate where AI and automation can make a genuine, dependable difference."
        primaryCtaLabel="Discuss an AI Project"
        primaryCtaHref="/contact?service=ai-automation"
        secondaryCtaLabel="Read AI Insights"
        secondaryCtaHref="/insights"
      />
    </>
  );
}
