'use client';

import React, { useState } from 'react';

interface WorkflowStep {
  num: string;
  phase: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

const SCENARIOS: { id: string; label: string; steps: WorkflowStep[] }[] = [
  {
    id: 'document-processing',
    label: 'Document Processing',
    steps: [
      {
        num: '01',
        phase: 'Input',
        title: 'Incoming Business Documents',
        detail:
          'Invoices, purchase orders, PDFs, or enquiry forms arrive via email or upload.',
      },
      {
        num: '02',
        phase: 'AI Orchestration',
        title: 'Extraction & Validation',
        detail:
          'Extracts structured fields, validates required values, and flags anomalies automatically.',
        highlight: true,
      },
      {
        num: '03',
        phase: 'Integration',
        title: 'Connected Business Systems',
        detail:
          'Pushes verified records into spreadsheets, databases, or ERP/accounting APIs.',
      },
      {
        num: '04',
        phase: 'Oversight',
        title: 'Human Review & Approval',
        detail: 'Staff review exceptions only—eliminating repetitive manual data entry.',
      },
    ],
  },
  {
    id: 'support-triage',
    label: 'Support & Enquiry Triage',
    steps: [
      {
        num: '01',
        phase: 'Input',
        title: 'Customer Enquiries',
        detail: 'Questions arrive across website forms, email inboxes, or chat channels.',
      },
      {
        num: '02',
        phase: 'AI Orchestration',
        title: 'Classification & Drafting',
        detail:
          'Identifies intent, references approved company policies, and drafts an accurate reply.',
        highlight: true,
      },
      {
        num: '03',
        phase: 'Integration',
        title: 'CRM & Ticket Routing',
        detail: 'Logs structured context in your CRM or helpdesk and assigns the right owner.',
      },
      {
        num: '04',
        phase: 'Oversight',
        title: 'Consistent Human Escalation',
        detail:
          'Routine queries resolve promptly while nuanced requests escalate cleanly to staff.',
      },
    ],
  },
  {
    id: 'internal-assistant',
    label: 'Internal AI Assistant',
    steps: [
      {
        num: '01',
        phase: 'Input',
        title: 'Team Questions',
        detail:
          'Staff ask about SOPs, onboarding steps, product details, or internal guidelines.',
      },
      {
        num: '02',
        phase: 'AI Orchestration',
        title: 'Grounded Retrieval',
        detail:
          'Searches only approved internal documents and synthesises clear, cited answers.',
        highlight: true,
      },
      {
        num: '03',
        phase: 'Integration',
        title: 'Role-Aware Access',
        detail: 'Connects cleanly to internal knowledge bases with explicit access boundaries.',
      },
      {
        num: '04',
        phase: 'Oversight',
        title: 'Shared Organisational Clarity',
        detail: 'Teams get reliable answers quickly without interrupting senior specialists.',
      },
    ],
  },
];

export function AIWorkflowDiagram() {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-blue">
            Workflow Blueprint
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-navy-900">
            How AI connects with everyday business systems
          </h2>
        </div>

        <div role="tablist" aria-label="AI workflow scenarios" className="flex flex-wrap gap-2">
          {SCENARIOS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className={`px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-300 bg-white text-brand-ink hover:border-navy-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {scenario.steps.map((step) => (
          <div
            key={step.num}
            className={`border-t-2 pt-5 ${
              step.highlight ? 'border-brand-blue' : 'border-slate-300'
            }`}
          >
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                step.highlight ? 'text-brand-blue' : 'text-brand-muted'
              }`}
            >
              {step.num} &middot; {step.phase}
            </p>
            <h3 className="mt-3 font-heading text-lg font-bold text-navy-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
