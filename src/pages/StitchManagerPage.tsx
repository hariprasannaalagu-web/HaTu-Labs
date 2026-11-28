import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { STITCH_FEATURES, STITCH_LIFECYCLE } from '../data/siteContent';
import { StitchManagerDashboard } from '../components/dashboards/StitchManagerDashboard';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function StitchManagerPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-medium text-[#737373]">
              HaTu Labs Product · Tailors · Tailoring Shops · Boutiques · Fashion Businesses
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#171717] leading-[1.1]">
              Bring every stitch, order and delivery under control.
            </h1>
            <p className="text-base sm:text-lg text-[#525252] leading-relaxed">
              Stitch Manager replaces scattered measurement registers, paper job slips, and manual delivery calendars with a unified tailoring operations platform—from customer intake and master tailor allocation through quality checks and final payment.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/contact?interest=Stitch+Manager"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Stitch Manager</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#operations-dashboard"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#171717] bg-white border border-[#D4D4CE] hover:border-[#171717] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                View Operations Dashboard
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Order Lifecycle */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl space-y-2 mb-10">
            <div className="text-xs font-medium text-[#F26A21]">
              Sample Order Lifecycle
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Customer → Measurements → Order → Production → Quality Check → Delivery → Payment
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-6">
            {STITCH_LIFECYCLE.map((item, idx) => {
              const active = idx === activeStageIdx;
              return (
                <button
                  key={item.stage}
                  type="button"
                  onClick={() => setActiveStageIdx(idx)}
                  className={`text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-white text-[#171717] border-[#E5E5E0] hover:border-[#A3A3A3]'
                  }`}
                >
                  <div
                    className={`font-mono text-[11px] ${
                      active ? 'text-[#F26A21]' : 'text-[#737373]'
                    }`}
                  >
                    0{idx + 1}
                  </div>
                  <div className="text-sm font-semibold mt-1 truncate">
                    {item.stage}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-[#E5E5E0] rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="font-mono text-xs text-[#F26A21]">
                Stage 0{activeStageIdx + 1} · {STITCH_LIFECYCLE[activeStageIdx].stage}
              </div>
              <h3 className="text-xl font-semibold text-[#171717]">
                {STITCH_LIFECYCLE[activeStageIdx].detail}
              </h3>
            </div>
            <div className="lg:col-span-5 bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-4">
              <div className="text-xs text-[#737373]">Illustrative Stage Record</div>
              <div className="text-sm font-mono font-medium text-[#171717] mt-1">
                {STITCH_LIFECYCLE[activeStageIdx].record}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailoring Operations Dashboard */}
      <section id="operations-dashboard" className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-medium text-[#F26A21]">
              Tailoring Operations Workspace · Illustrative Demo Data
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Inspect order queues, measurements, and tailor workload in real time
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              Filter active orders by production stage or select any ticket to inspect customer measurements, stitching instructions, and payment status. All entries shown are illustrative demo data.
            </p>
          </div>

          <StitchManagerDashboard />
        </div>
      </section>

      {/* 12 Core Features */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-2 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              Platform Capabilities
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Built for bespoke ateliers, boutiques, and multi-tailor workshops
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {STITCH_FEATURES.map((feat, idx) => (
              <div
                key={feat.title}
                className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2"
              >
                <div className="font-mono text-xs text-[#F26A21]">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </div>
                <h3 className="text-base font-semibold text-[#171717]">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stitch Network - Upcoming Vision */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="bg-[#171717] text-white rounded-lg p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-medium text-[#F26A21]">
                Upcoming Vision · Not Currently Available
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Stitch Network: Elastic capacity for peak tailoring demand
              </h2>
              <p className="text-sm sm:text-base text-[#B3B3B3] leading-relaxed">
                Alongside core shop management, we are designing Stitch Network—a future-facing marketplace layer intended to connect boutiques and tailoring businesses with verified freelance tailors to distribute excess work and handle festive or seasonal capacity spikes without turning away orders.
              </p>
              <p className="text-xs text-[#8C8C8C]">
                Transparency note: Stitch Network is an upcoming product vision under active design and is not yet live in production.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#202020] border border-[#303030] rounded-md p-6 space-y-4">
              <div className="text-xs font-medium text-[#A3A3A3]">
                Planned Stitch Network Concept
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#303030]">
                  <span className="text-[#E5E5E5]">Overflow Order Routing</span>
                  <span className="text-xs text-[#F26A21] font-mono shrink-0">Planned</span>
                </div>
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#303030]">
                  <span className="text-[#E5E5E5]">Verified Tailor Profiles</span>
                  <span className="text-xs text-[#F26A21] font-mono shrink-0">Planned</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[#E5E5E5]">Standardized Spec Handoffs</span>
                  <span className="text-xs text-[#F26A21] font-mono shrink-0">Planned</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCtaBand
        kicker="Stitch Manager"
        headline="Organize your boutique orders, measurements, and tailor schedules."
        description="Talk to our team for a walkthrough of Stitch Manager or to share feedback on your tailoring workflow requirements."
        primaryLabel="Request a Stitch Manager Demo"
        primaryTo="/contact?interest=Stitch+Manager"
      />
    </div>
  );
}
