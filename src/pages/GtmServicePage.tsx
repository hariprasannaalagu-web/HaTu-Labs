import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../lib/router';
import { GTM_PILLARS, GTM_PLATFORMS, GTM_ENGAGEMENTS } from '../data/siteContent';
import { GtmEngineBlueprint } from '../components/dashboards/GtmEngineBlueprint';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function GtmServicePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-medium text-[#737373]">
              HaTu Labs Primary Service · GTM Strategy · Operations · Automation
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.1]">
              Build a predictable go-to-market engine.
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              We partner with B2B technology and SaaS teams to design, operationalize, and automate their full revenue system—combining sharp ICP and TAM intelligence, multi-source data enrichment, outbound and inbound demand workflows, and clean CRM governance.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact?interest=GTM+as+a+Service"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Build Your GTM Engine</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#gtm-blueprint"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#171717] bg-white border border-[#D4D4CE] hover:border-[#171717] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Inspect GTM Architecture
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three Service Pillars */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              Three Core Pillars
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Strategy, operations, and automation working as one system
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GTM_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-white border border-[#E5E5E0] rounded-lg p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs font-medium text-[#F26A21]">
                    Pillar {pillar.index}
                  </div>
                  <h3 className="text-2xl font-semibold text-[#171717]">
                    {pillar.name}
                  </h3>
                  <div className="text-sm font-medium text-[#171717]">
                    {pillar.headline}
                  </div>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-[#E5E5E0] space-y-2.5 text-sm text-[#171717]">
                  {pillar.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#F26A21] mt-0.5 shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive GTM Architecture */}
      <section id="gtm-blueprint" className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-[#F26A21]">
              Connected Execution
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              From raw market universe to structured pipeline reporting
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Explore each layer of our GTM engineering stack to see how intelligence, enrichment, automation, and CRM operations interlock.
            </p>
          </div>

          <GtmEngineBlueprint />
        </div>
      </section>

      {/* Practical Platform Capabilities */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-medium text-[#F26A21]">
                Stack Capabilities
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
                Hands-on fluency across modern GTM platforms
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm text-[#525252] leading-relaxed">
                We design and operate workflows directly inside your existing revenue stack. Platform references below describe practical implementation capabilities and do not imply official partnerships, certifications, or vendor endorsements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GTM_PLATFORMS.map((platform) => (
              <div
                key={platform.name}
                className="bg-white border border-[#E5E5E0] rounded-lg p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-semibold text-[#171717]">
                    {platform.name}
                  </h3>
                  <p className="text-xs text-[#525252] mt-1">{platform.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored Engagements */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              Engagement Models
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Tailored engagements scoped to your stage and stack
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Rather than forcing fixed cookie-cutter packages, we structure every engagement around your target market complexity, tooling, and internal team bandwidth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GTM_ENGAGEMENTS.map((eng) => (
              <div
                key={eng.title}
                className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="text-xs font-medium text-[#F26A21]">
                    {eng.tier} · Custom Scope
                  </div>
                  <h3 className="text-xl font-semibold text-[#171717]">
                    {eng.title}
                  </h3>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    <span className="font-semibold text-[#171717]">Best suited for: </span>
                    {eng.idealFor}
                  </p>
                </div>

                <div className="space-y-4">
                  <ul className="pt-4 border-t border-[#E5E5E0] space-y-2 text-xs text-[#171717]">
                    {eng.scope.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#F26A21] mt-0.5 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact?interest=GTM+as+a+Service"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#F26A21] rounded-md transition-colors"
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBand
        kicker="GTM as a Service"
        headline="Turn disconnected GTM tools into a disciplined growth engine."
        description="Share your current stack and target market goals with our team to scope a tailored GTM engagement."
        primaryLabel="Build Your GTM Engine"
        primaryTo="/contact?interest=GTM+as+a+Service"
      />
    </div>
  );
}
