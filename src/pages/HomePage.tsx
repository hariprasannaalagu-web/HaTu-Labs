import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  UtensilsCrossed,
  Scissors,
  Layers,
  Check,
} from 'lucide-react';
import { Link } from '../lib/router';
import {
  BRAND,
  HOME_WHAT_WE_DO,
  GTM_PILLARS,
  GTM_PLATFORMS,
  INDUSTRIES_DATA,
  HOW_WE_WORK_STEPS,
  ILLUSTRATIVE_SCENARIOS,
  FAQ_ITEMS,
} from '../data/siteContent';
import { OperationsHeroPreview } from '../components/dashboards/OperationsHeroPreview';
import { ContactCtaBand } from '../components/ContactCtaBand';

export function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollToProducts = () => {
    const el = document.getElementById('our-products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white architectural-grid border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-medium text-[#737373]">
                {BRAND.name} · {BRAND.tagline}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#171717] leading-[1.08]">
                Build smarter. Operate better. Grow faster.
              </h1>

              <p className="text-base sm:text-lg text-[#525252] leading-relaxed max-w-xl">
                HaTu Labs builds focused software products and growth solutions that help businesses simplify operations, automate workflows and unlock new opportunities.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/services/gtm-as-a-service"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GTM as a Service</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={scrollToProducts}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#171717] hover:bg-[#333333] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#171717] bg-white border border-[#D4D4CE] hover:border-[#171717] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Talk to Our Team
                </Link>
              </div>

              <div className="pt-4 border-t border-[#E5E5E0] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="text-xs text-[#737373]">Product Focus</div>
                  <div className="text-sm font-semibold text-[#171717] mt-0.5">
                    Vertical SaaS
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#737373]">Growth Engine</div>
                  <div className="text-sm font-semibold text-[#171717] mt-0.5">
                    GTM as a Service
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#737373]">Engineering Hubs</div>
                  <div className="text-sm font-semibold text-[#171717] mt-0.5">
                    Madurai & Hyderabad
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OperationsHeroPreview />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">What We Do</div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
                Software and GTM systems built for real operations
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-base text-[#525252] leading-relaxed max-w-2xl">
                We are an independent product-led technology company. Rather than offering generic IT staffing or broad marketing retainers, we build focused software products and engineered go-to-market systems that eliminate manual bottlenecks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_WHAT_WE_DO.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-[#E5E5E0] rounded-lg p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="font-mono text-xs font-medium text-[#F26A21]">
                    {item.index}
                  </div>
                  <h3 className="text-xl font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <p className="text-xs text-[#666666] leading-relaxed pt-4 border-t border-[#F0F0EC]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section id="our-products" className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">Our Products</div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
              Focused vertical software designed around daily workflows
            </h2>
            <p className="text-base text-[#525252] leading-relaxed">
              Each HaTu Labs product replaces fragmented registers, spreadsheets, and chat threads with one structured operational workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Product 1 */}
            <div className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#171717] text-white flex items-center justify-center">
                    <UtensilsCrossed className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-[#666666]">
                    Restaurants · Hotels · Cafés · Bakeries
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-[#171717]">
                    Food Waste Tracker & Food Cost Intelligence
                  </h3>
                  <p className="text-base font-medium text-[#F26A21]">
                    Turn food waste into actionable business intelligence.
                  </p>
                  <p className="text-sm text-[#525252] leading-relaxed pt-1">
                    Connect opening inventory, vendor receiving, prep production, reason-coded waste logs, recipe costing, and demand forecasting in one operational loop.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E0] grid grid-cols-2 gap-2.5 text-xs text-[#171717]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Opening & closing stock</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Reason-coded waste logs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Recipe & dish costing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Demand & prep guidance</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E5E5E0]">
                <span className="text-xs font-mono text-[#525252]">
                  Track → Identify → Prevent → Improve Margins
                </span>
                <Link
                  to="/products/food-waste-tracker"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#F26A21] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Food Cost Intelligence</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#171717] text-white flex items-center justify-center">
                    <Scissors className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-[#666666]">
                    Tailors · Boutiques · Fashion Businesses
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-[#171717]">
                    Stitch Manager
                  </h3>
                  <p className="text-base font-medium text-[#F26A21]">
                    Bring every stitch, order and delivery under control.
                  </p>
                  <p className="text-sm text-[#525252] leading-relaxed pt-1">
                    Manage customer profiles, measurement history, garment specs, design references, tailor allocation, quality checks, delivery schedules, and payments from intake to pickup.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E0] grid grid-cols-2 gap-2.5 text-xs text-[#171717]">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Measurements & history</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Tailor workload allocation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Delivery & trial calendar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F26A21] shrink-0" />
                    <span>Stitch Network (Upcoming)</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E5E5E0]">
                <span className="text-xs font-mono text-[#525252]">
                  Customer → Measurements → Order → Delivery
                </span>
                <Link
                  to="/products/stitch-manager"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#F26A21] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Stitch Manager</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GTM as a Service */}
      <section className="bg-[#171717] text-white border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F26A21]">
                <Layers className="w-4 h-4" />
                <span>Primary Service Offering · GTM as a Service</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Build a predictable go-to-market engine.
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <p className="text-base text-[#B3B3B3] leading-relaxed">
                For B2B SaaS and technology companies, HaTu Labs combines ICP & TAM research, data enrichment, outbound and inbound demand generation, CRM operations, and workflow automation into one cohesive revenue system.
              </p>
              <Link
                to="/services/gtm-as-a-service"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#F26A21] hover:bg-[#DC5812] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Build Your GTM Engine</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GTM_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-[#202020] border border-[#303030] rounded-lg p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#F26A21]">
                    {pillar.index}
                  </span>
                  <span className="text-xs text-[#A3A3A3]">Service Pillar</span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {pillar.name}
                </h3>
                <p className="text-sm text-[#B3B3B3] leading-relaxed">
                  {pillar.description}
                </p>
                <ul className="pt-3 border-t border-[#303030] space-y-2 text-xs text-[#E5E5E5]">
                  {pillar.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="text-[#F26A21] mt-0.5">·</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#262626] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="text-xs text-[#A3A3A3]">
              Practical execution capabilities across leading GTM platforms (without implying official partnerships):
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white">
              {GTM_PLATFORMS.map((p) => (
                <span key={p.name}>{p.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-[#F26A21]">
                Industries We Serve
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
                Domain-specific solutions where operational precision matters
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171717] hover:text-[#F26A21] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View all industries</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES_DATA.map((ind) => (
              <div
                key={ind.id}
                className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="text-xs text-[#666666]">{ind.sublabel}</div>
                  <h3 className="text-xl font-semibold text-[#171717]">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {ind.approach}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E0] flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#171717] truncate">
                    {ind.solutionName}
                  </span>
                  <Link
                    to={ind.solutionPath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26A21] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why HaTu Labs & How We Work */}
      <section className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
          {/* Why HaTu Labs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-medium text-[#F26A21]">
                Why HaTu Labs
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
                Product-led discipline over generic software bloat
              </h2>
              <p className="text-sm text-[#525252] leading-relaxed pt-1">
                Businesses rarely fail from a lack of tools—they stall because spreadsheets, disconnected point solutions, and manual follow-ups create blind spots across teams.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171717]">
                  Built Around Operational Reality
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  We design software around the actual cadence of kitchens, tailoring ateliers, and B2B revenue teams—not abstract feature checklists.
                </p>
              </div>
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171717]">
                  Replace Fragmented Spreadsheets
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  Consolidate paper measurement books, manual stock sheets, and ad-hoc CSV lists into single sources of truth with clear ownership.
                </p>
              </div>
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171717]">
                  Thoughtful AI & Automation
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  We apply forecasting, enrichment, and workflow automation only where it saves real operator hours and improves decision quality.
                </p>
              </div>
              <div className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-2">
                <h3 className="text-base font-semibold text-[#171717]">
                  Transparent, Honest Engineering
                </h3>
                <p className="text-sm text-[#525252] leading-relaxed">
                  We scope engagements honestly, label upcoming roadmap concepts clearly, and focus on measurable workflow clarity rather than inflated promises.
                </p>
              </div>
            </div>
          </div>

          {/* How We Work */}
          <div className="pt-16 border-t border-[#E5E5E0]">
            <div className="max-w-2xl space-y-2 mb-10">
              <div className="text-xs font-medium text-[#F26A21]">
                How We Work
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
                Structured from discovery to daily execution
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW_WE_WORK_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-[#E5E5E0] rounded-lg p-5 space-y-3"
                >
                  <div className="font-mono text-xs font-medium text-[#F26A21]">
                    {item.step}
                  </div>
                  <h3 className="text-base font-semibold text-[#171717]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Solve Business Challenges (Illustrative Scenarios) */}
      <section id="scenarios" className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="text-xs font-medium text-[#F26A21]">
              How We Solve Business Challenges
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]">
              Illustrative operational workflows across our focus industries
            </h2>
            <p className="text-sm text-[#525252] leading-relaxed">
              The scenarios below are illustrative workflow models demonstrating how HaTu Labs products and GTM systems structure daily business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ILLUSTRATIVE_SCENARIOS.map((scenario) => (
              <div
                key={scenario.sector}
                className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="text-xs font-medium text-[#666666]">
                    {scenario.label} · {scenario.sector}
                  </div>
                  <h3 className="text-lg font-semibold text-[#171717] leading-snug">
                    {scenario.title}
                  </h3>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    <span className="font-semibold text-[#171717]">Challenge: </span>
                    {scenario.challenge}
                  </p>

                  <div className="pt-3 border-t border-[#E5E5E0] space-y-2">
                    <div className="text-xs font-semibold text-[#171717]">
                      Workflow Execution
                    </div>
                    <ol className="space-y-2 text-xs text-[#525252]">
                      {scenario.workflow.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-mono text-[#F26A21] shrink-0">
                            0{idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E5E0] text-xs text-[#171717] leading-relaxed">
                  <span className="font-semibold">Operational Result: </span>
                  {scenario.outcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-[#F7F7F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="space-y-2 mb-10">
            <div className="text-xs font-medium text-[#F26A21]">
              Frequently Asked Questions
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#171717]">
              Clear answers about our products, services, and engagement model
            </h2>
          </div>

          <div className="bg-white border border-[#E5E5E0] rounded-lg divide-y divide-[#E5E5E0]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#F7F7F5]/60 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#171717]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#737373] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#F26A21]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#525252] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCtaBand
        headline="Ready to simplify operations or build your GTM engine?"
        description="Speak directly with the HaTu Labs team about Food Cost Intelligence, Stitch Manager, or a tailored GTM as a Service engagement."
        primaryLabel="Talk to Our Team"
        primaryTo="/contact"
      />
    </div>
  );
}
