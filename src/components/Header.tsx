'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-site">
        <div className="flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="Yukti Intelligence — Home"
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {SITE_CONFIG.navigation.map((item) => {
              if ('children' in item && item.children) {
                const active = isActive(item.href);
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 py-1 text-[13.5px] transition-colors ${
                        active
                          ? 'font-semibold text-navy-900'
                          : 'font-medium text-brand-muted hover:text-navy-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                          servicesOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {servicesOpen && (
                      <div className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-4">
                        <div className="border border-slate-200 bg-white shadow-xl">
                          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-3.5">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-muted">
                              Capabilities
                            </span>
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 transition-colors hover:text-brand-blue"
                            >
                              Overview
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                          <div className="divide-y divide-slate-100">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="group flex items-start justify-between gap-4 px-6 py-4 transition-colors hover:bg-brand-surface"
                              >
                                <div>
                                  <span className="font-heading text-sm font-semibold text-navy-900 group-hover:text-brand-blue">
                                    {child.label}
                                    {'badge' in child && child.badge && (
                                      <span className="ml-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                                        {child.badge}
                                      </span>
                                    )}
                                  </span>
                                  <p className="mt-0.5 text-xs text-brand-muted">
                                    {child.description}
                                  </p>
                                </div>
                                <ArrowUpRight
                                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 group-hover:text-brand-blue"
                                  aria-hidden="true"
                                />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 text-[13.5px] transition-colors ${
                    active
                      ? 'font-semibold text-navy-900'
                      : 'font-medium text-brand-muted hover:text-navy-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Executive Deep-Navy CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-navy-900 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-blue"
            >
              Discuss Your Project
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-slate-200 text-navy-900 transition-colors hover:bg-brand-surface lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="container-site max-h-[calc(100vh-4.75rem)] divide-y divide-slate-100 overflow-y-auto py-3"
          >
            {SITE_CONFIG.navigation.map((item) => {
              if ('children' in item && item.children) {
                return (
                  <div key={item.label} className="py-3 space-y-2">
                    <Link
                      href="/services"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Services Overview
                    </Link>
                    <div className="space-y-1.5 border-l border-slate-200 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block py-1 text-sm text-brand-ink hover:text-brand-blue"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-3 text-sm font-semibold text-navy-900"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="py-4">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
