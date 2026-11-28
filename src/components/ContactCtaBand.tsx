import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { BRAND } from '../data/siteContent';

interface ContactCtaBandProps {
  kicker?: string;
  headline: string;
  description: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function ContactCtaBand({
  kicker = 'Start a Conversation',
  headline,
  description,
  primaryLabel = 'Talk to Our Team',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: ContactCtaBandProps) {
  return (
    <section className="bg-[#171717] text-white border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-medium text-[#F26A21] tracking-wide">
              {kicker}
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white max-w-2xl">
              {headline}
            </h2>
            <p className="text-base text-[#B3B3B3] max-w-xl leading-relaxed">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3">
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {secondaryLabel && secondaryTo ? (
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white border border-[#404040] hover:border-[#737373] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {secondaryLabel}
              </Link>
            ) : (
              <a
                href={BRAND.emailHref}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white border border-[#404040] hover:border-[#737373] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {BRAND.email}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
