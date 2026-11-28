import React, { useState } from 'react';

type KitchenScope = 'all' | 'main';

interface InventoryRow {
  ingredient: string;
  category: string;
  opening: string;
  received: string;
  used: string;
  waste: string;
  closing: string;
  wasteReason: string;
}

const INVENTORY_BY_SCOPE: Record<
  KitchenScope,
  {
    periodLabel: string;
    foodCostPct: string;
    wasteRatePct: string;
    potentialSavingsNote: string;
    unexplainedVariance: string;
    rows: InventoryRow[];
    wasteCategories: { label: string; share: number; kg: string }[];
    costTrend: number[];
  }
> = {
  all: {
    periodLabel: 'All Kitchens · 7-Day Illustrative View',
    foodCostPct: '29.2%',
    wasteRatePct: '4.6%',
    potentialSavingsNote: '18.4 kg avoidable prep & over-production flagged',
    unexplainedVariance: '1.1%',
    rows: [
      {
        ingredient: 'Paneer & Fresh Dairy',
        category: 'Dairy',
        opening: '24.0 kg',
        received: '45.0 kg',
        used: '52.4 kg',
        waste: '3.2 kg',
        closing: '13.4 kg',
        wasteReason: 'Spoilage',
      },
      {
        ingredient: 'Boneless Chicken Thigh',
        category: 'Poultry',
        opening: '32.0 kg',
        received: '80.0 kg',
        used: '94.5 kg',
        waste: '4.1 kg',
        closing: '13.4 kg',
        wasteReason: 'Prep Trim',
      },
      {
        ingredient: 'Basmati Rice (Aged)',
        category: 'Dry Store',
        opening: '90.0 kg',
        received: '100.0 kg',
        used: '138.0 kg',
        waste: '5.4 kg',
        closing: '46.6 kg',
        wasteReason: 'Over-production',
      },
      {
        ingredient: 'Roma Tomatoes & Produce',
        category: 'Produce',
        opening: '18.5 kg',
        received: '60.0 kg',
        used: '62.2 kg',
        waste: '4.8 kg',
        closing: '11.5 kg',
        wasteReason: 'Spoilage',
      },
    ],
    wasteCategories: [
      { label: 'Over-production', share: 38, kg: '7.0 kg' },
      { label: 'Storage Spoilage', share: 29, kg: '5.3 kg' },
      { label: 'Prep & Trim Loss', share: 21, kg: '3.9 kg' },
      { label: 'Plate Return', share: 12, kg: '2.2 kg' },
    ],
    costTrend: [31.2, 30.8, 30.1, 29.9, 29.5, 29.4, 29.2],
  },
  main: {
    periodLabel: 'Main Kitchen · Today Shift View',
    foodCostPct: '27.8%',
    wasteRatePct: '3.4%',
    potentialSavingsNote: '4.2 kg avoidable batch surplus identified',
    unexplainedVariance: '0.6%',
    rows: [
      {
        ingredient: 'Fresh Salmon Fillet',
        category: 'Seafood',
        opening: '12.0 kg',
        received: '10.0 kg',
        used: '16.8 kg',
        waste: '0.9 kg',
        closing: '4.3 kg',
        wasteReason: 'Prep Trim',
      },
      {
        ingredient: 'Sourdough Boule Mix',
        category: 'Bakery',
        opening: '16.0 kg',
        received: '20.0 kg',
        used: '26.5 kg',
        waste: '1.8 kg',
        closing: '7.7 kg',
        wasteReason: 'Over-production',
      },
      {
        ingredient: 'Avocados & Herbs',
        category: 'Produce',
        opening: '6.5 kg',
        received: '8.0 kg',
        used: '10.9 kg',
        waste: '0.9 kg',
        closing: '2.7 kg',
        wasteReason: 'Spoilage',
      },
      {
        ingredient: 'Heavy Cream 35%',
        category: 'Dairy',
        opening: '9.0 L',
        received: '12.0 L',
        used: '15.8 L',
        waste: '0.6 L',
        closing: '4.6 L',
        wasteReason: 'Line Spill',
      },
    ],
    wasteCategories: [
      { label: 'Over-production', share: 43, kg: '1.8 kg' },
      { label: 'Prep & Trim Loss', share: 24, kg: '1.0 kg' },
      { label: 'Storage Spoilage', share: 21, kg: '0.9 kg' },
      { label: 'Line Spill', share: 12, kg: '0.5 kg' },
    ],
    costTrend: [29.4, 29.0, 28.6, 28.4, 28.1, 27.9, 27.8],
  },
};

export function FoodCostDashboard() {
  const [scope, setScope] = useState<KitchenScope>('all');
  const data = INVENTORY_BY_SCOPE[scope];

  const minVal = Math.min(...data.costTrend) - 1;
  const maxVal = Math.max(...data.costTrend) + 1;
  const svgPoints = data.costTrend
    .map((val, idx) => {
      const x = (idx / (data.costTrend.length - 1)) * 280;
      const y = 70 - ((val - minVal) / (maxVal - minVal)) * 56;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="bg-white border border-[#E5E5E0] rounded-lg overflow-hidden">
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#737373]">
            Illustrative Demo Data · Conceptual Food Cost Intelligence Workspace
          </div>
          <div className="text-sm font-semibold text-[#171717] mt-0.5">
            {data.periodLabel}
          </div>
        </div>

        <div className="flex items-center gap-1 bg-white p-1 rounded-md border border-[#E5E5E0]">
          <button
            type="button"
            onClick={() => setScope('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              scope === 'all'
                ? 'bg-[#171717] text-white'
                : 'text-[#525252] hover:text-[#171717]'
            }`}
          >
            All Kitchens (7D)
          </button>
          <button
            type="button"
            onClick={() => setScope('main')}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              scope === 'main'
                ? 'bg-[#171717] text-white'
                : 'text-[#525252] hover:text-[#171717]'
            }`}
          >
            Main Kitchen (Today)
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-[#E5E5E0]">
          <div className="p-4 bg-[#F7F7F5] rounded-md border border-[#E5E5E0]">
            <div className="text-xs text-[#666666]">Computed Food Cost</div>
            <div className="text-2xl font-semibold text-[#171717] tabular-nums mt-1">
              {data.foodCostPct}
            </div>
            <div className="text-xs text-[#737373] mt-1">Based on live recipe costs</div>
          </div>
          <div className="p-4 bg-[#F7F7F5] rounded-md border border-[#E5E5E0]">
            <div className="text-xs text-[#666666]">Recorded Waste Rate</div>
            <div className="text-2xl font-semibold text-[#F26A21] tabular-nums mt-1">
              {data.wasteRatePct}
            </div>
            <div className="text-xs text-[#737373] mt-1">Reason-coded discards</div>
          </div>
          <div className="p-4 bg-[#F7F7F5] rounded-md border border-[#E5E5E0]">
            <div className="text-xs text-[#666666]">Unexplained Variance</div>
            <div className="text-2xl font-semibold text-[#171717] tabular-nums mt-1">
              {data.unexplainedVariance}
            </div>
            <div className="text-xs text-[#737373] mt-1">Closing vs. theoretical usage</div>
          </div>
          <div className="p-4 bg-[#F7F7F5] rounded-md border border-[#E5E5E0]">
            <div className="text-xs text-[#666666]">Potential Savings Opportunity</div>
            <div className="text-sm font-semibold text-[#171717] mt-1.5 leading-snug">
              {data.potentialSavingsNote}
            </div>
            <div className="text-xs text-[#737373] mt-1">Illustrative opportunity indicator</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-[#171717]">
                Inventory Movement & Waste Log
              </h4>
              <span className="text-xs text-[#737373]">Opening + Received − Used − Waste = Closing</span>
            </div>

            <div className="overflow-x-auto border border-[#E5E5E0] rounded-md">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F7F5] border-b border-[#E5E5E0] text-[11px] font-medium text-[#525252]">
                    <th className="py-2.5 px-3">Ingredient</th>
                    <th className="py-2.5 px-3 text-right">Opening</th>
                    <th className="py-2.5 px-3 text-right">Received</th>
                    <th className="py-2.5 px-3 text-right">Used</th>
                    <th className="py-2.5 px-3 text-right">Waste</th>
                    <th className="py-2.5 px-3 text-right">Closing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F0EC] text-xs">
                  {data.rows.map((row) => (
                    <tr key={row.ingredient} className="hover:bg-[#F7F7F5]/60 transition-colors">
                      <td className="py-2.5 px-3">
                        <div className="font-medium text-[#171717]">{row.ingredient}</div>
                        <div className="text-[11px] text-[#737373]">
                          {row.category} · Top reason: {row.wasteReason}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[#525252]">
                        {row.opening}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[#525252]">
                        {row.received}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[#171717] font-medium">
                        {row.used}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[#F26A21] font-medium">
                        {row.waste}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-[#171717]">
                        {row.closing}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#171717]">
                  Waste Categories by Volume
                </h4>
                <span className="text-xs text-[#737373]">Share %</span>
              </div>
              <div className="space-y-2.5">
                {data.wasteCategories.map((cat) => (
                  <div key={cat.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#171717] font-medium">{cat.label}</span>
                      <span className="tabular-nums text-[#525252]">
                        {cat.kg} ({cat.share}%)
                      </span>
                    </div>
                    <div className="h-2 bg-[#F0F0EC] rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-[#F26A21] transition-all duration-300"
                        style={{ width: `${cat.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E5E0] space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#171717]">
                  Ingredient & Food Cost Trend
                </h4>
                <span className="text-xs text-[#737373] tabular-nums">
                  {data.costTrend[0]}% → {data.costTrend[data.costTrend.length - 1]}%
                </span>
              </div>
              <div className="bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-3">
                <svg
                  viewBox="0 0 280 76"
                  className="w-full h-20 overflow-visible"
                  role="img"
                  aria-label="Illustrative food cost trend line"
                >
                  <line x1="0" y1="18" x2="280" y2="18" stroke="#E5E5E0" strokeDasharray="3 3" />
                  <line x1="0" y1="45" x2="280" y2="45" stroke="#E5E5E0" strokeDasharray="3 3" />
                  <polyline
                    fill="none"
                    stroke="#F26A21"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={svgPoints}
                  />
                  {data.costTrend.map((val, idx) => {
                    const x = (idx / (data.costTrend.length - 1)) * 280;
                    const y = 70 - ((val - minVal) / (maxVal - minVal)) * 56;
                    return (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="#FFFFFF"
                        stroke="#F26A21"
                        strokeWidth="2"
                      />
                    );
                  })}
                </svg>
                <div className="flex items-center justify-between text-[11px] text-[#737373] mt-1 tabular-nums">
                  <span>Day 1</span>
                  <span>Day 3</span>
                  <span>Day 5</span>
                  <span>Day 7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
