'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

type HeroLayerId = 'ai' | 'web' | 'software' | 'consulting';

const HERO_LAYERS: {
  id: HeroLayerId;
  num: string;
  label: string;
  caption: string;
  detail: string;
  image: string;
  imageAlt: string;
  href: string;
}[] = [
  {
    id: 'ai',
    num: '01',
    label: 'AI & Automation',
    caption: 'Flagship Practice',
    detail:
      'AI agents, knowledge assistants, and document pipelines connected directly to your operational tools.',
    image: '/images/service-ai.jpg',
    imageAlt: 'AI workflow automation interface displaying structured document extraction and human approval pipeline',
    href: '/services/ai-automation',
  },
  {
    id: 'web',
    num: '02',
    label: 'Web Platforms',
    caption: 'Digital Presence',
    detail:
      'High-clarity corporate websites, lead-generation sites, and responsive browser applications.',
    image: '/images/service-web.jpg',
    imageAlt: 'Responsive corporate website and web application displayed on desktop laptop and mobile device',
    href: '/services/web-development',
  },
  {
    id: 'software',
    num: '03',
    label: 'Custom Software',
    caption: 'Core Systems',
    detail:
      'Tailored internal tools, backend services, and clean API bridges replacing manual workarounds.',
    image: '/images/service-software.jpg',
    imageAlt: 'Custom software engineering and API integration dashboard on an executive workstation display',
    href: '/services/software-development',
  },
  {
    id: 'consulting',
    num: '04',
    label: 'Advisory & Cloud',
    caption: 'Technical Stewardship',
    detail:
      'Architecture reviews, infrastructure guidance, integration planning, and ongoing support.',
    image: '/images/service-consulting.jpg',
    imageAlt: 'Cloud architecture and technology consulting briefing display showing clean system topology',
    href: '/services/technology-consulting',
  },
];

export function Hero() {
  const [activeId, setActiveId] = useState<HeroLayerId>('ai');
  const prefersReducedMotion = useReducedMotion();

  const currentLayer =
    HERO_LAYERS.find((layer) => layer.id === activeId) ?? HERO_LAYERS[0];

  return (
    <section className="bg-navy-900 text-white">
      <div className="container-site pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-cyan">
                Practical Technology &middot; Intelligent Growth
              </p>

              <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                Build Smarter.
                <br />
                <span className="font-semibold text-slate-300">Move Forward.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300/90 sm:text-[1.08rem]">
                We help businesses transform ideas into practical digital solutions through AI,
                automation and modern software engineering.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50"
                >
                  Explore Our Services
                </Link>
              </div>

              <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-7">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    Flagship
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200">
                    AI &amp; Automation
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    Engineering
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200">
                    Web &amp; Custom Software
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    Reach
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-200">India &amp; Global</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Service Showcase Visuals + Quiet Hairline Switcher */}
          <div className="lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="overflow-hidden border border-white/10 bg-navy-950"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  key={currentLayer.id}
                  src={currentLayer.image}
                  alt={currentLayer.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-300"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-cyan">
                      {currentLayer.num} &middot; {currentLayer.caption}
                    </p>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-200">
                      {currentLayer.detail}
                    </p>
                  </div>
                  <Link
                    href={currentLayer.href}
                    aria-label={`Explore ${currentLayer.label}`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 bg-navy-900/80 text-white transition-colors hover:border-brand-cyan hover:text-brand-cyan"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {HERO_LAYERS.map((layer) => {
                  const active = activeId === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveId(layer.id)}
                      aria-pressed={active}
                      className={`px-4 py-3.5 text-left transition-colors ${
                        active
                          ? 'bg-white/[0.06] text-white'
                          : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                      }`}
                    >
                      <span
                        className={`block text-[10px] font-semibold tracking-[0.16em] ${
                          active ? 'text-brand-cyan' : 'text-slate-500'
                        }`}
                      >
                        {layer.num}
                      </span>
                      <span className="mt-0.5 block text-xs font-medium">{layer.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
