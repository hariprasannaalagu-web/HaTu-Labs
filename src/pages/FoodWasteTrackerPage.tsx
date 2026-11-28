import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../lib/router';
import { FOOD_WORKFLOWS, FOOD_JOURNEY, FOOD_BENEFITS } from '../data/siteContent';
import { FoodCostDashboard } from '../components/dashboards/FoodCostDashboard';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function FoodWasteTrackerPage() {
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-medium text-[#737373]">
              HaTu Labs Product · Restaurants · Hotels · Cafés · Bakeries
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.1]">
              Turn food waste into actionable business intelligence.
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              Food Waste Tracker & Food Cost Intelligence gives culinary and hospitality operators one disciplined system to track inventory movement, record kitchen waste with clear reasons, calculate live recipe costs, and align prep to real demand.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact?interest=Food+Waste+Tracker"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Product Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#conceptual-dashboard"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#171717] bg-white border border-[#D4D4CE] hover:border-[#171717] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Inspect Conceptual Dashboard
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Journey: Track -> Identify -> Prevent -> Improve Margins */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl space-y-2 mb-10">
            <div className="text-xs font-medium text-[#F26A21]">
              The Operational Journey
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Track → Identify → Prevent → Improve Margins
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {FOOD_JOURNEY.map((step, idx) => {
              const active = activeJourneyIdx === idx;
              return (
                <button
                  key={step.stage}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`text-left p-5 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-white text-[#171717] border-[#E5E5E0] hover:border-[#A3A3A3]'
                  }`}
                >
                  <div
                    className={`font-mono text-xs ${
                      active ? 'text-[#F26A21]' : 'text-[#737373]'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <div className="text-lg font-semibold mt-1">{step.stage}</div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#E5E5E0] rounded-lg p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="text-xs font-mono text-[#F26A21]">
                  Stage 0{activeJourneyIdx + 1} · {FOOD_JOURNEY[activeJourneyIdx].stage}
                </div>
                <h3 className="text-2xl font-semibold text-[#171717] mt-1">
                  {FOOD_JOURNEY[activeJourneyIdx].headline}
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-base text-[#525252] leading-relaxed">
                  {FOOD_JOURNEY[activeJourneyIdx].copy}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conceptual Dashboard */}
      <section id="conceptual-dashboard" className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-[#F26A21]">
              Conceptual Interface · Illustrative Demo Data
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Visibility from morning stock counts to dish-level cost trends
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Switch between kitchen views below to explore how inventory movement, reason-coded waste categories, ingredient cost trends, and opportunity indicators work together. All figures shown are illustrative demo data.
            </p>
          </div>

          <FoodCostDashboard />
        </div>
      </section>

      {/* 10 Core Workflows */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              End-to-End Kitchen Workflows
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Ten connected workflows across storage, prep, and analytics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {FOOD_WORKFLOWS.map((wf) => (
              <div
                key={wf.step}
                className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2.5"
              >
                <div className="font-mono text-xs font-medium text-[#F26A21]">
                  {wf.step}
                </div>
                <h3 className="text-sm font-semibold text-[#171717]">
                  {wf.title}
                </h3>
                <p className="text-xs text-[#525252] leading-relaxed">
                  {wf.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">
                Operational Benefits
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
                Designed for sharper purchasing, prep discipline, and cost clarity
              </h2>
              <p className="text-sm text-[#525252] leading-relaxed">
                Every food business operates with different menus, supplier terms, and kitchen layouts. Our focus is giving operators reliable daily data to act on—without overpromising fixed savings figures.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-6 sm:p-8 space-y-4">
              {FOOD_BENEFITS.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start gap-3 pb-4 last:pb-0 border-b last:border-b-0 border-[#E5E5E0]"
                >
                  <Check className="w-4 h-4 text-[#F26A21] mt-1 shrink-0" />
                  <span className="text-base font-medium text-[#171717]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand
        kicker="Food Waste Tracker & Food Cost Intelligence"
        headline="See how Food Cost Intelligence fits your kitchen workflow."
        description="Walk through the operational workflows with our product team and explore a structured demo tailored to your outlets."
        primaryLabel="Request a Product Demo"
        primaryTo="/contact?interest=Food+Waste+Tracker"
      />
    </div>
  );
}
