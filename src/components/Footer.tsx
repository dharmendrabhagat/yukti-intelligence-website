import React from 'react';
import Link from 'next/link';
import { Mail, Globe, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '@/lib/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-white/10">
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Yukti Intelligence — Home" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">
              {SITE_CONFIG.tagline} We partner with startups, SMEs, and growing organisations to
              build practical AI automation, modern websites, custom software, and dependable
              technology foundations.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-brand-cyan shrink-0" aria-hidden="true" />
                <span>Serving India &amp; International Clients</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-medium text-white transition-colors hover:text-brand-cyan"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-slate-300 transition-colors hover:text-brand-cyan"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/services/ai-automation"
                  className="transition-colors hover:text-brand-cyan"
                >
                  AI &amp; Intelligent Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-development"
                  className="transition-colors hover:text-brand-cyan"
                >
                  Website &amp; Web Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/software-development"
                  className="transition-colors hover:text-brand-cyan"
                >
                  Custom Software Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services/technology-consulting"
                  className="transition-colors hover:text-brand-cyan"
                >
                  Technology Consulting &amp; Support
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-brand-cyan hover:text-white transition-colors"
                >
                  All Services
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Company
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-brand-cyan">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="transition-colors hover:text-brand-cyan">
                  Solutions &amp; Industries
                </Link>
              </li>
              <li>
                <Link href="/insights" className="transition-colors hover:text-brand-cyan">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-brand-cyan">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Start a Conversation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-white">
              Start a Conversation
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-300/90">
              Have a workflow to automate, a website to build, or a technical challenge to think
              through? Share your goals and we will respond with a clear, practical perspective.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-slate-400">{SITE_CONFIG.supportingMessage}</p>
        </div>
      </div>
    </footer>
  );
}
