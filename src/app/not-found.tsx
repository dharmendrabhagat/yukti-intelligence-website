import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-site">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card sm:p-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-brand-cyan">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
            Error 404
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">
            The page you are looking for may have been moved, renamed, or does not exist. You can
            return to the homepage or explore our core services below.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary w-full sm:w-auto">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link href="/services" className="btn-secondary-light w-full sm:w-auto">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-100 pt-6 text-sm font-medium text-brand-muted">
            <Link href="/about" className="hover:text-brand-blue transition-colors">
              About Us
            </Link>
            <Link href="/solutions" className="hover:text-brand-blue transition-colors">
              Solutions
            </Link>
            <Link href="/insights" className="hover:text-brand-blue transition-colors">
              Insights
            </Link>
            <Link href="/contact" className="hover:text-brand-blue transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
