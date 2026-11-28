import React, { useState } from 'react';

interface LayerDetail {
  id: string;
  step: string;
  title: string;
  summary: string;
  inputs: string[];
  outputs: string[];
  platforms: string;
}

const GTM_LAYERS: LayerDetail[] = [
  {
    id: 'icp',
    step: '01',
    title: 'ICP, TAM & Account Intelligence',
    summary:
      'Define exact firmographic, technographic, and buying-trigger criteria so outreach focuses only on accounts with real problem fit.',
    inputs: ['Historical win/loss patterns', 'Market segment economics', 'Hiring & technology signals'],
    outputs: ['Prioritized TAM account universe', 'Tier A / B / C scoring rules', 'Persona messaging matrix'],
    platforms: 'ZoomInfo · Apollo · Clay',
  },
  {
    id: 'enrichment',
    step: '02',
    title: 'Multi-Source Enrichment & Contact Discovery',
    summary:
      'Replace stale single-vendor lists with waterfall enrichment workflows that verify decision-maker emails, roles, and account context.',
    inputs: ['Target domain lists', 'Inbound form captures', 'Conference & intent exports'],
    outputs: ['Verified contact records', 'Deduplicated CRM accounts', 'Custom personalization variables'],
    platforms: 'Clay · Apollo · ZoomInfo',
  },
  {
    id: 'automation',
    step: '03',
    title: 'Outbound & Inbound Workflow Automation',
    summary:
      'Orchestrate multi-channel outreach, inbound lead capture, and nurture sequences with clean sender hygiene and clear handoff triggers.',
    inputs: ['Segmented contact cohorts', 'Role-specific copy tracks', 'Inbound content & demo requests'],
    outputs: ['Automated email outreach ops', 'Behavioral nurture sequences', 'Instant SDR alert routing'],
    platforms: 'HubSpot · Marketo · Apollo',
  },
  {
    id: 'crm',
    step: '04',
    title: 'CRM Operations & Pipeline Reporting',
    summary:
      'Maintain clean lifecycle stages, lead SLAs, and conversion dashboards so leadership sees what drives qualified conversations.',
    inputs: ['Sequence engagement events', 'Inbound MQL/SQL activity', 'Sales stage updates'],
    outputs: ['Clean CRM object architecture', 'Stage conversion & attribution views', 'Weekly RevOps cadence'],
    platforms: 'Salesforce · HubSpot',
  },
];

export function GtmEngineBlueprint() {
  const [activeId, setActiveId] = useState<string>('icp');
  const active = GTM_LAYERS.find((l) => l.id === activeId) || GTM_LAYERS[0];

  return (
    <div className="bg-white border border-[#E5E5E0] rounded-lg overflow-hidden">
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-[#737373]">
            GTM System Architecture · Interactive Blueprint
          </div>
          <div className="text-sm font-semibold text-[#171717] mt-0.5">
            Four Connected Layers of a Predictable Go-To-Market Engine
          </div>
        </div>
        <span className="text-xs text-[#737373]">Select a stage to inspect</span>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-2">
          {GTM_LAYERS.map((layer) => {
            const isSelected = layer.id === active.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-[#F7F7F5] text-[#171717] border-[#E5E5E0] hover:border-[#A3A3A3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? 'text-[#F26A21]' : 'text-[#737373]'
                    }`}
                  >
                    {layer.step}
                  </span>
                  <span
                    className={`text-[11px] font-mono ${
                      isSelected ? 'text-[#A3A3A3]' : 'text-[#737373]'
                    }`}
                  >
                    {layer.platforms}
                  </span>
                </div>
                <div className="text-sm font-semibold mt-1">{layer.title}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E5E0]">
              <span className="text-xs font-mono font-medium text-[#F26A21]">
                Stage {active.step}
              </span>
              <span className="text-xs font-mono text-[#525252]">
                Tools Applied: {active.platforms}
              </span>
            </div>

            <h4 className="text-xl font-semibold text-[#171717]">
              {active.title}
            </h4>
            <p className="text-sm text-[#525252] leading-relaxed">
              {active.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#E5E5E0] rounded p-4 space-y-2">
                <div className="text-xs font-semibold text-[#171717]">
                  Operational Inputs
                </div>
                <ul className="space-y-1.5 text-xs text-[#525252]">
                  {active.inputs.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#A3A3A3] mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E5E5E0] rounded p-4 space-y-2">
                <div className="text-xs font-semibold text-[#171717]">
                  System Deliverables
                </div>
                <ul className="space-y-1.5 text-xs text-[#525252]">
                  {active.outputs.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#F26A21] mt-0.5">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-[#737373] pt-3 border-t border-[#E5E5E0]">
            Platform references indicate practical implementation capabilities without implying official vendor partnerships.
          </div>
        </div>
      </div>
    </div>
  );
}
