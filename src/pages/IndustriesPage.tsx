import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { INDUSTRIES_DATA, ILLUSTRATIVE_SCENARIOS } from '../data/siteContent';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function IndustriesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-medium text-[#737373]">
              Industries We Serve · Domain-Focused Software & GTM Systems
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.1]">
              Built for industries running on daily operational precision.
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              Generic software leaves critical gaps on the kitchen line, tailoring workbench, and revenue desk. HaTu Labs focuses on three core verticals where structured workflows make an immediate operational difference.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Breakdowns */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-10">
          {INDUSTRIES_DATA.map((industry, idx) => (
            <div
              key={industry.id}
              className="bg-white border border-[#E5E5E0] rounded-lg p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="font-mono text-xs text-[#F26A21]">
                  0{idx + 1} · {industry.sublabel}
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#171717]">
                  {industry.name}
                </h2>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {industry.approach}
                </p>

                <div className="pt-2">
                  <Link
                    to={industry.solutionPath}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#F26A21] rounded-md transition-colors whitespace-nowrap"
                  >
                    <span>{industry.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E5E0]">
                  <span className="text-xs font-semibold text-[#171717]">
                    Operational Challenges Addressed
                  </span>
                  <span className="text-xs text-[#666666]">
                    Solution: {industry.solutionName}
                  </span>
                </div>
                <ul className="space-y-3 text-sm text-[#525252]">
                  {industry.problems.map((problem) => (
                    <li key={problem} className="flex items-start gap-2.5">
                      <span className="text-[#F26A21] font-semibold mt-0.5">·</span>
                      <span className="leading-relaxed">{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Illustrative Workflow Scenarios */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              How We Solve Business Challenges
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Illustrative workflow scenarios by sector
            </h2>
            <p className="text-sm text-[#525252]">
              Illustrative operational scenarios demonstrating workflow structure across each target industry.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ILLUSTRATIVE_SCENARIOS.map((sc) => (
              <div
                key={sc.sector}
                className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-6 space-y-4"
              >
                <div className="text-xs font-medium text-[#666666]">
                  {sc.label} · {sc.sector}
                </div>
                <h3 className="text-lg font-semibold text-[#171717]">
                  {sc.title}
                </h3>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {sc.challenge}
                </p>
                <div className="pt-3 border-t border-[#E5E5E0] text-xs text-[#171717] leading-relaxed">
                  <span className="font-semibold">Outcome: </span>
                  {sc.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBand
        kicker="Industry Solutions"
        headline="Exploring software or GTM systems for your team?"
        description="Tell us about your current operational workflow and our team will share a focused walkthrough."
        primaryLabel="Talk to Our Team"
        primaryTo="/contact"
      />
    </div>
  );
}
