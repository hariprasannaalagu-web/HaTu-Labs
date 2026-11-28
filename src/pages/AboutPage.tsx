import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from '../lib/router';
import { BRAND } from '../data/siteContent';
import { ContactCtaBand } from '../components/ContactCtaBand';

const PHILOSOPHY_PRINCIPLES = [
  {
    index: '01',
    title: 'Simplify Complex Workflows',
    description:
      'Operational teams do not need forty configuration screens to log daily stock or assign a garment order. We strip workflows down to clear, fast steps that staff actually adopt.',
  },
  {
    index: '02',
    title: 'Replace Fragmented Spreadsheets',
    description:
      'When critical business data lives across paper registers, disconnected spreadsheets, and chat messages, errors compound. We unify those handoffs into one dependable workspace.',
  },
  {
    index: '03',
    title: 'Use Technology Thoughtfully',
    description:
      'Automation and AI are only valuable when they solve concrete operational bottlenecks—such as forecasting prep demand, enriching target accounts, or surfacing cost drift early.',
  },
  {
    index: '04',
    title: 'Build Around Actual Needs',
    description:
      'Every product decision starts on the operational floor: understanding how kitchens receive stock, how tailors manage measurements, and how GTM teams move leads from research to pipeline.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-medium text-[#737373]">
              About HaTu Labs · Independent SaaS Product & Technology Company
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.1]">
              {BRAND.tagline}
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              HaTu Labs is an independent product company building focused SaaS solutions and GTM systems for real-world business challenges. We design software that respects how operators actually work.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E5E0] rounded-lg p-8 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">Our Vision</div>
              <h2 className="text-2xl font-semibold text-[#171717]">
                Software clarity for everyday and high-growth businesses
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                To empower businesses of every scale—from independent kitchens and bespoke tailoring studios to growing B2B SaaS teams—with focused technology that turns daily operational complexity into calm, measurable control.
              </p>
            </div>

            <div className="bg-white border border-[#E5E5E0] rounded-lg p-8 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">Our Mission</div>
              <h2 className="text-2xl font-semibold text-[#171717]">
                Focused products and predictable growth systems
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                To engineer domain-specific SaaS products and repeatable GTM workflows that replace manual guesswork, eliminate operational waste, and give business leaders clear visibility into costs, capacity, and customer growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              Our Product Philosophy
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              How we decide what to build—and what to leave out
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHILOSOPHY_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-6 sm:p-7 space-y-3"
              >
                <div className="font-mono text-xs font-medium text-[#F26A21]">
                  {item.index}
                </div>
                <h3 className="text-xl font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations & Presence */}
      <section className="bg-[#F7F7F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">
                Where We Operate
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
                Rooted in Madurai and Hyderabad, collaborating globally
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                Our product engineering and go-to-market operations span two Indian technology hubs, working closely with hospitality operators, fashion ateliers, and B2B software teams wherever they operate.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F26A21] hover:underline"
                >
                  <span>Connect with our team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BRAND.locations.map((loc) => (
                <div
                  key={loc.city}
                  className="bg-white border border-[#E5E5E0] rounded-lg p-6 space-y-2"
                >
                  <MapPin className="w-5 h-5 text-[#F26A21]" />
                  <h3 className="text-lg font-semibold text-[#171717]">
                    {loc.city}
                  </h3>
                  <p className="text-sm text-[#525252]">{loc.region}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand
        kicker="Work With HaTu Labs"
        headline="Have an operational challenge worth solving?"
        description="Reach out directly to discuss our products or explore how we can structure your go-to-market engine."
        primaryLabel="Contact HaTu Labs"
        primaryTo="/contact"
      />
    </div>
  );
}
