import React, { useState } from 'react';

type OrderStageFilter = 'All' | 'Cutting' | 'Stitching' | 'Quality Check' | 'Ready for Delivery';

interface DemoOrder {
  id: string;
  customer: string;
  garment: string;
  tailor: string;
  stage: Exclude<OrderStageFilter, 'All'>;
  dueDate: string;
  paymentStatus: string;
  measurements: { label: string; value: string }[];
  stitchingNotes: string;
}

const DEMO_ORDERS: DemoOrder[] = [
  {
    id: 'ORD-412',
    customer: 'Raghavendra K. (Illustrative)',
    garment: '3-Piece Bespoke Wool Suit',
    tailor: 'Master Karthik',
    stage: 'Stitching',
    dueDate: 'Due in 3 days',
    paymentStatus: '50% Advance Paid',
    measurements: [
      { label: 'Chest', value: '40.5"' },
      { label: 'Shoulder', value: '17.8"' },
      { label: 'Sleeve', value: '24.5"' },
      { label: 'Waist', value: '34.0"' },
    ],
    stitchingNotes: 'Notch lapel, Bemberg breathable lining, functional sleeve buttonholes.',
  },
  {
    id: 'ORD-418',
    customer: 'Nandini M. (Illustrative)',
    garment: 'Bridal Zari Blouse & Saree Drape',
    tailor: 'Master Meena',
    stage: 'Quality Check',
    dueDate: 'Trial tomorrow',
    paymentStatus: '70% Advance Paid',
    measurements: [
      { label: 'Bust', value: '36.0"' },
      { label: 'Underbust', value: '30.5"' },
      { label: 'Armhole', value: '15.2"' },
      { label: 'Length', value: '14.5"' },
    ],
    stitchingNotes: 'Deep U-back with custom tassel tie, double silk-cotton inner lining.',
  },
  {
    id: 'ORD-421',
    customer: 'Farhan A. (Illustrative)',
    garment: 'Bandhgala Jacket & Trouser',
    tailor: 'Master Anwar',
    stage: 'Cutting',
    dueDate: 'Due in 6 days',
    paymentStatus: '40% Advance Paid',
    measurements: [
      { label: 'Chest', value: '42.0"' },
      { label: 'Collar', value: '16.5"' },
      { label: 'Jacket Len', value: '29.5"' },
      { label: 'Inseam', value: '31.0"' },
    ],
    stitchingNotes: 'Structured mandarin collar, concealed horn buttons, slim taper trouser.',
  },
  {
    id: 'ORD-407',
    customer: 'Divya P. (Illustrative)',
    garment: 'Anarkali Gown & Dupatta Trim',
    tailor: 'Master Meena',
    stage: 'Ready for Delivery',
    dueDate: 'Pickup today',
    paymentStatus: 'Balance Cleared',
    measurements: [
      { label: 'Bust', value: '34.5"' },
      { label: 'Waist', value: '28.5"' },
      { label: 'Sleeve', value: '21.0"' },
      { label: 'Full Len', value: '56.0"' },
    ],
    stitchingNotes: '16-panel flare stitch, steamed and pressed after final fitting trial.',
  },
];

const WORKLOAD_BARS = [
  { name: 'Master Karthik', specialty: 'Suiting & Jackets', assigned: 8, pct: 80 },
  { name: 'Master Meena', specialty: 'Bridal & Ethnic', assigned: 9, pct: 90 },
  { name: 'Master Anwar', specialty: 'Trousers & Shirting', assigned: 6, pct: 60 },
];

export function StitchManagerDashboard() {
  const [stageFilter, setStageFilter] = useState<OrderStageFilter>('All');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(DEMO_ORDERS[0].id);

  const filteredOrders =
    stageFilter === 'All'
      ? DEMO_ORDERS
      : DEMO_ORDERS.filter((o) => o.stage === stageFilter);

  const activeOrder =
    filteredOrders.find((o) => o.id === selectedOrderId) ||
    filteredOrders[0] ||
    DEMO_ORDERS[0];

  const filters: OrderStageFilter[] = [
    'All',
    'Cutting',
    'Stitching',
    'Quality Check',
    'Ready for Delivery',
  ];

  return (
    <div className="bg-white border border-[#E5E5E0] rounded-lg overflow-hidden">
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-medium text-[#737373]">
            Illustrative Demo Data · Tailoring & Boutique Operations Workspace
          </div>
          <div className="text-sm font-semibold text-[#171717] mt-0.5">
            Active Production Board & Measurement Inspector
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-md border border-[#E5E5E0]">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStageFilter(filter)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                stageFilter === filter
                  ? 'bg-[#171717] text-white'
                  : 'text-[#525252] hover:text-[#171717]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span>Select any order row to inspect measurement & stitching specifications</span>
            <span className="tabular-nums">{filteredOrders.length} shown</span>
          </div>

          <div className="border border-[#E5E5E0] rounded-md divide-y divide-[#F0F0EC]">
            {filteredOrders.map((order) => {
              const isSelected = order.id === activeOrder.id;
              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => setSelectedOrderId(order.id)}
                  className={`w-full text-left px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#F7F7F5]' : 'bg-white hover:bg-[#F7F7F5]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-medium text-[#737373]">
                        {order.id}
                      </span>
                      <span className="text-sm font-semibold text-[#171717]">
                        {order.garment}
                      </span>
                    </div>
                    <div className="text-xs text-[#666666] mt-0.5">
                      {order.customer} · {order.tailor}
                    </div>
                  </div>

                  <div className="text-right tabular-nums">
                    <div
                      className={`text-xs font-semibold ${
                        order.stage === 'Quality Check' || order.stage === 'Stitching'
                          ? 'text-[#F26A21]'
                          : 'text-[#171717]'
                      }`}
                    >
                      {order.stage}
                    </div>
                    <div className="text-xs text-[#737373] mt-0.5">
                      {order.dueDate}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-[#171717]">
                Staff & Tailor Bench Allocation
              </h4>
              <span className="text-xs text-[#737373]">Active ticket load</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {WORKLOAD_BARS.map((staff) => (
                <div
                  key={staff.name}
                  className="p-3 bg-[#F7F7F5] border border-[#E5E5E0] rounded-md space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#171717] truncate">
                      {staff.name}
                    </span>
                    <span className="text-xs font-mono text-[#525252] tabular-nums shrink-0">
                      {staff.assigned} orders
                    </span>
                  </div>
                  <div className="text-[11px] text-[#737373]">{staff.specialty}</div>
                  <div className="h-1.5 bg-[#E5E5E0] rounded-sm overflow-hidden">
                    <div
                      className="h-full bg-[#F26A21]"
                      style={{ width: `${staff.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F7F7F5] border border-[#E5E5E0] rounded-md p-5 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E5E5E0]">
              <div>
                <div className="font-mono text-xs text-[#F26A21] font-medium">
                  {activeOrder.id} · {activeOrder.stage}
                </div>
                <h4 className="text-base font-semibold text-[#171717] mt-1">
                  {activeOrder.garment}
                </h4>
                <div className="text-xs text-[#666666] mt-0.5">
                  {activeOrder.customer}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-[#525252] mb-2">
                Measurement Record Snapshot
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {activeOrder.measurements.map((m) => (
                  <div
                    key={m.label}
                    className="bg-white border border-[#E5E5E0] rounded px-3 py-2 flex items-center justify-between"
                  >
                    <span className="text-xs text-[#666666]">{m.label}</span>
                    <span className="text-sm font-mono font-medium text-[#171717] tabular-nums">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-[#525252] mb-1.5">
                Garment & Stitching Specifications
              </div>
              <p className="text-xs text-[#171717] leading-relaxed bg-white border border-[#E5E5E0] rounded p-3">
                {activeOrder.stitchingNotes}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5E5E0] flex items-center justify-between text-xs">
            <span className="text-[#666666]">Payment & Delivery</span>
            <span className="font-medium text-[#171717] tabular-nums">
              {activeOrder.paymentStatus} · {activeOrder.dueDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
