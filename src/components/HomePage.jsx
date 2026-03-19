import React from 'react';
import { BarChart2, Users, TrendingUp, Activity, ChevronRight, Calendar, Clock, RefreshCw } from 'lucide-react';

const navCards = [
  {
    id: 'executive',
    icon: BarChart2,
    title: 'Executive Summary',
    description: 'High-level KPIs across Enablement & Execution, Customer Experience, and Business Impact. Monitor MoM growth and Omni vs. Non-Omni comparisons at a glance.',
  },
  {
    id: 'enablement',
    icon: Activity,
    title: 'Enablement & Execution',
    description: 'Track HCP journey initiation and completion, touchpoint execution rates, time-gap analysis, cross-channel utilization, and message engagement by moment.',
  },
  {
    id: 'customer',
    icon: Users,
    title: 'Customer Experience',
    description: 'Measure NPS scores, HCP engagement rates, email click-through performance, and satisfaction metrics across Omni and Non-Omni cohorts.',
  },
  {
    id: 'business',
    icon: TrendingUp,
    title: 'Business Impact',
    description: 'Evaluate trialist conversion rates, TRx growth post first Rx, and new prescribing HCP counts driven by omnichannel engagement strategies.',
  },
];

const caveats = [
  'All HCP-level data is aggregated and de-identified. Individual HCP records are not accessible through this dashboard.',
  'Omni vs. Non-Omni segmentation is determined at the beginning of each measurement period and does not retroactively reclassify HCPs.',
  'MoM growth figures reflect the most recently completed calendar month compared to the prior month. Partial-month data is excluded.',
  'Touchpoint counts include all recorded interactions across Field Activity and Home Office (HO) Email channels only. Other digital channels are excluded from this version.',
];

const dataSpecs = [
  { label: 'Data Sources',      value: 'CRM, Email Platform, NPS Survey Tool' },
  { label: 'Time Period',        value: "Jan '26 – Jun '26 (LTD)" },
  { label: 'Refresh Frequency', value: 'Monthly' },
  { label: 'Metrics Tracked',   value: 'Journey Completion, Touchpoints, NPS, TRx, Engagement' },
  { label: 'HCP Segmentation',  value: 'High / Medium / Low Decile' },
  { label: 'Comparison Views',  value: 'Omni vs. Non-Omni, By Moment (3, 5, 6)' },
];

const TIME_PERIODS = [
  { value: 'Weekly',    label: 'Weekly',    desc: 'Week-over-week view' },
  { value: 'Monthly',   label: 'Monthly',   desc: 'Month-over-month view' },
  { value: 'Quarterly', label: 'Quarterly', desc: 'Quarter-over-quarter view' },
];

/** Returns the most recent Friday on or before today */
function getMostRecentFriday() {
  const today = new Date();
  const day = today.getDay(); // 0=Sun … 5=Fri … 6=Sat
  const daysAgo = day >= 5 ? day - 5 : day + 2;
  const friday = new Date(today);
  friday.setDate(today.getDate() - daysAgo);
  return friday.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function formatToday() {
  return new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function HomePage({ onNavigate, timePeriod, onTimePeriodChange, startDate, onStartDateChange }) {
  const lastUpdated    = formatToday();
  const dataUpdatedThrough = getMostRecentFriday();

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="max-w-7xl mx-auto">

        {/* Welcome Card */}
        <div className="bg-white rounded-xl shadow-sm border-l-4 border-[#2563EB] p-5 mb-6">
          <h2 className="text-lg font-semibold text-[#1B3A6B] mb-2">Welcome to the Omnichannel Measurement Dashboard</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            This dashboard provides a comprehensive view of omnichannel engagement performance across the Nexaflor launch program.
            It is designed to help brand, commercial, and field leadership track the effectiveness of omnichannel strategy execution,
            measure HCP journey progression, and quantify the business impact of coordinated multi-channel outreach.
          </p>
        </div>

        {/* ── Data Status + Global Filter row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">

          {/* Data Status Callout */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <h3 className="text-sm font-bold text-[#1B3A6B] mb-4 flex items-center gap-2">
              <RefreshCw size={15} className="text-[#0891B2]" />
              Data Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
                  <Clock size={15} className="text-[#2563EB]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Last Updated</p>
                  <p className="text-base font-bold text-[#1B3A6B]">{lastUpdated}</p>
                </div>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F0FDF4] flex items-center justify-center flex-shrink-0">
                  <Calendar size={15} className="text-[#10B981]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Data Updated Through</p>
                  <p className="text-base font-bold text-[#1B3A6B]">{dataUpdatedThrough}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Most recent complete week (Friday cut-off)</p>
                </div>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex items-center gap-2 pt-0.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-600 font-medium">Dashboard data is current</span>
              </div>
            </div>
          </div>

          {/* From-Date Filter */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <h3 className="text-sm font-bold text-[#1B3A6B] mb-1 flex items-center gap-2">
              <Calendar size={15} className="text-[#0891B2]" />
              Filter Dashboard Data From
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Select a start month and year. All charts across every tab will show data from this point onwards.
            </p>

            <div className="flex gap-3 mb-4">
              {/* Month selector */}
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium mb-1.5 block">Month</label>
                <div className="relative">
                  <select
                    value={startDate.month}
                    onChange={(e) => onStartDateChange({ ...startDate, month: Number(e.target.value) })}
                    className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 text-sm bg-white text-[#1B3A6B] font-semibold appearance-none cursor-pointer focus:outline-none focus:border-[#2563EB]"
                  >
                    {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => (
                      <option key={m} value={i + 1}>{m}</option>
                    ))}
                  </select>
                  <ChevronRight size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 rotate-90 text-[#1B3A6B] pointer-events-none" />
                </div>
              </div>
              {/* Year selector */}
              <div className="flex-1">
                <label className="text-xs text-gray-500 font-medium mb-1.5 block">Year</label>
                <div className="relative">
                  <select
                    value={startDate.year}
                    onChange={(e) => onStartDateChange({ ...startDate, year: Number(e.target.value) })}
                    className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 text-sm bg-white text-[#1B3A6B] font-semibold appearance-none cursor-pointer focus:outline-none focus:border-[#2563EB]"
                  >
                    {[2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                  <ChevronRight size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 rotate-90 text-[#1B3A6B] pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Active filter badge */}
            <div className="bg-[#EFF6FF] rounded-lg px-4 py-3 border border-blue-100 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#2563EB] flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#1B3A6B]">
                  Active: {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][startDate.month - 1]} {startDate.year} onwards
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">All charts and tabs reflect this start date</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <h3 className="text-base font-semibold text-[#1B3A6B] mb-3 uppercase tracking-wide">Dashboard Navigation Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {navCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                className="bg-[#1B3A6B] text-white rounded-xl p-5 text-left border-l-4 border-[#0891B2] hover:bg-[#2563EB] transition-colors duration-200 shadow-md group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-[#2563EB] group-hover:bg-[#1B3A6B] rounded-lg p-2 transition-colors duration-200">
                    <Icon size={20} className="text-[#93C5FD]" />
                  </div>
                  <ChevronRight size={16} className="text-[#93C5FD] group-hover:translate-x-1 transition-transform duration-200" />
                </div>
                <h4 className="font-semibold text-sm mb-1">{card.title}</h4>
                <p className="text-xs text-blue-200 leading-relaxed">{card.description}</p>
              </button>
            );
          })}
        </div>

        {/* Bottom: Caveats + Data Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1B3A6B] mb-4 border-b border-gray-100 pb-2">
              Important Data Caveats &amp; Considerations
            </h3>
            <ol className="space-y-3">
              {caveats.map((caveat, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1B3A6B] text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-gray-600 leading-relaxed">{caveat}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-sm font-semibold text-[#1B3A6B] mb-4 border-b border-gray-100 pb-2">
              Data Specifications
            </h3>
            <table className="w-full text-xs">
              <tbody>
                {dataSpecs.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-[#F8FAFC]' : 'bg-white'}>
                    <td className="py-2 px-3 font-semibold text-[#1B3A6B] rounded-l w-2/5">{spec.label}</td>
                    <td className="py-2 px-3 text-gray-600 rounded-r">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-400">
            Powered by <span className="font-semibold text-[#1B3A6B]">Bluematter</span> &mdash; Omnichannel Analytics Platform
          </p>
        </div>
      </div>
    </div>
  );
}
