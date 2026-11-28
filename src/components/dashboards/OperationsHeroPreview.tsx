import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../../lib/router';

type PreviewTab = 'food' | 'stitch' | 'gtm';

export function OperationsHeroPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('food');

  return (
    <div className="bg-white border border-[#E5E5E0] rounded-lg shadow-[0_12px_36px_-12px_rgba(23,23,23,0.1)] overflow-hidden">
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-md border border-[#E5E5E0]">
          <button
            type="button"
            onClick={() => setActiveTab('food')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'food'
                ? 'bg-[#171717] text-white'
                : 'text-[#525252] hover:text-[#171717]'
            }`}
          >
            Food Cost Intelligence
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('stitch')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'stitch'
                ? 'bg-[#171717] text-white'
                : 'text-[#525252] hover:text-[#171717]'
            }`}
          >
            Stitch Manager
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('gtm')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'gtm'
                ? 'bg-[#171717] text-white'
                : 'text-[#525252] hover:text-[#171717]'
            }`}
          >
            GTM Engine
          </button>
        </div>

        <span className="text-[11px] font-medium text-[#737373] whitespace-nowrap">
          Illustrative Product Preview
        </span>
      </div>

      {activeTab === 'food' && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">
                Kitchen Operations · Central Prep & Grill Line
              </div>
              <div className="text-base font-semibold text-[#171717] mt-0.5">
                Daily Inventory Movement & Waste Drivers
              </div>
            </div>
            <Link
              to="/products/food-waste-tracker"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#F26A21] hover:underline whitespace-nowrap"
            >
              <span>Inspect product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">Theoretical Food Cost</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                28.4%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">Logged Waste Share</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#F26A21] tabular-nums mt-1">
                4.2%
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">Tracked Ingredients</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                148
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#737373] pb-1">
              <span>Ingredient Batch</span>
              <span>Logged Reason · Variance</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">Fresh Atlantic Salmon</div>
                <div className="text-xs text-[#737373]">Opened 14.0 kg · Used 11.4 kg</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#171717]">Prep Trim</div>
                <div className="text-xs text-[#737373]">0.8 kg logged</div>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">Artisan Sourdough Dough</div>
                <div className="text-xs text-[#737373]">Opened 22.0 kg · Used 18.5 kg</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#F26A21]">Over-production</div>
                <div className="text-xs text-[#737373]">1.9 kg logged</div>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">Baby Spinach & Greens</div>
                <div className="text-xs text-[#737373]">Opened 8.5 kg · Used 7.1 kg</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#171717]">Storage Spoilage</div>
                <div className="text-xs text-[#737373]">0.6 kg logged</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'stitch' && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">
                Atelier Operations · Order & Production Queue
              </div>
              <div className="text-base font-semibold text-[#171717] mt-0.5">
                Active Garment Lifecycles & Bench Allocation
              </div>
            </div>
            <Link
              to="/products/stitch-manager"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#F26A21] hover:underline whitespace-nowrap"
            >
              <span>Inspect product</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">Active Orders</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                64
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">In Quality Check</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#F26A21] tabular-nums mt-1">
                11
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">Trials This Week</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                18
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#737373] pb-1">
              <span>Order Ticket</span>
              <span>Stage · Due</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">
                  <span className="font-mono text-xs text-[#737373] mr-2">ORD-204</span>
                  3-Piece Raw Silk Sherwani
                </div>
                <div className="text-xs text-[#737373]">Master Tailor: Karthik R. · Measurements verified</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#F26A21]">Stitching</div>
                <div className="text-xs text-[#737373]">Trial in 3 days</div>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">
                  <span className="font-mono text-xs text-[#737373] mr-2">ORD-209</span>
                  Embroidered Organza Lehenga
                </div>
                <div className="text-xs text-[#737373]">Master Tailor: Meena S. · Lining attached</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#171717]">Quality Check</div>
                <div className="text-xs text-[#737373]">Delivery in 2 days</div>
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">
                  <span className="font-mono text-xs text-[#737373] mr-2">ORD-215</span>
                  Tailored Linen Blazer Set
                </div>
                <div className="text-xs text-[#737373]">Master Tailor: Anwar P. · Advance paid</div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-xs font-medium text-[#171717]">Cutting</div>
                <div className="text-xs text-[#737373]">Trial in 6 days</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'gtm' && (
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">
                GTM as a Service · Revenue Operations Architecture
              </div>
              <div className="text-base font-semibold text-[#171717] mt-0.5">
                ICP Discovery, Enrichment & Automated Routing
              </div>
            </div>
            <Link
              to="/services/gtm-as-a-service"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#F26A21] hover:underline whitespace-nowrap"
            >
              <span>Inspect service</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#F0F0EC]">
            <div>
              <div className="text-xs text-[#737373]">ICP Tiered Accounts</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                1,250
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">Enriched Contacts</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#F26A21] tabular-nums mt-1">
                3,420
              </div>
            </div>
            <div>
              <div className="text-xs text-[#737373]">Active Workflows</div>
              <div className="text-xl sm:text-2xl font-semibold text-[#171717] tabular-nums mt-1">
                9
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#737373] pb-1">
              <span>GTM Automation Stage</span>
              <span>Connected Stack</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">01. Account Tiering & Signal Scoring</div>
                <div className="text-xs text-[#737373]">Firmographic + tech-stack filters applied</div>
              </div>
              <div className="text-right text-xs font-mono text-[#525252]">
                ZoomInfo · Clay
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">02. Waterfall Contact Enrichment</div>
                <div className="text-xs text-[#737373]">Verified buyer emails & role normalization</div>
              </div>
              <div className="text-right text-xs font-mono text-[#F26A21]">
                Apollo · Clay
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F0F0EC] text-sm">
              <div>
                <div className="font-medium text-[#171717]">03. Outbound & CRM Lead Routing</div>
                <div className="text-xs text-[#737373]">Sequence triggers synced to pipeline stages</div>
              </div>
              <div className="text-right text-xs font-mono text-[#525252]">
                HubSpot · Salesforce
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
