import React, { useState } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import {
  ComposedChart, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, LabelList,
} from 'recharts';
import { filterByPeriod, filterFromDate } from '../data/dummyData';

// ─── Shared helpers ───────────────────────────────────────────────────────────

function fmtNum(val) {
  if (typeof val !== 'number') return val;
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
  if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
  return val;
}

const tooltipStyle = { fontSize: 11, backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: 6 };

function InfoTooltip({ text }) {
  const [show, setShow] = React.useState(false);
  return (
    <div className="relative inline-block">
      <button onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
        className="text-gray-300 hover:text-[#93C5FD] transition-colors">
        <Info size={13} />
      </button>
      {show && (
        <div className="absolute right-0 top-5 z-50 w-52 bg-gray-800 text-white text-xs rounded shadow-lg p-2 leading-relaxed">{text}</div>
      )}
    </div>
  );
}

function ChartCard({ title, infoText, children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-sm p-3 ${className}`}>
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-xs font-semibold text-[#1B3A6B] leading-tight pr-2">{title}</h4>
        {infoText && <InfoTooltip text={infoText} />}
      </div>
      {children}
    </div>
  );
}

function KpiCallout({ label, value, sub }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-3 border-l-4 border-[#1B3A6B]">
      <div className="text-xs text-gray-500 leading-snug">{label}</div>
      <div className="text-2xl font-bold text-[#1B3A6B] mt-1">{value}</div>
      {sub && <div className="text-xs text-gray-400 mt-0.5">{sub}</div>}
    </div>
  );
}

function Dropdown({ value, onChange, options }) {
  return (
    <div className="relative inline-block">
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded px-2 py-1 text-xs bg-white text-[#1B3A6B] font-semibold appearance-none pr-6 cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#2563EB]">
        {options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
      </select>
      <ChevronDown size={11} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#1B3A6B] pointer-events-none" />
    </div>
  );
}

function SectionHeader({ text }) {
  return <div className="bg-[#1B3A6B] text-white px-4 py-2.5 rounded text-xs font-semibold my-4">{text}</div>;
}

// ─── Color constants ──────────────────────────────────────────────────────────

const C1 = '#1E40AF', C2 = '#3B82F6', C3 = '#93C5FD', C4 = '#BFDBFE';
const LINE1 = '#F59E0B', LINE2 = '#EF4444', LINE3 = '#10B981';
const labelStyle = { fontSize: 9, fill: '#fff' };
const labelStyleDark = { fontSize: 9, fill: '#1B3A6B' };

// ─── Inline data ─────────────────────────────────────────────────────────────

const npsData = [
  { wave: "Wave 1 Non-Omni", detractors: 400, passives: 800, promoters: 1200, group: 'Non Omni' },
  { wave: "Wave 1 Omni",     detractors: 600, passives: 1100, promoters: 1700, group: 'Omni' },
  { wave: "Wave 2 Non-Omni", detractors: 500, passives: 1000, promoters: 1500, group: 'Non Omni' },
  { wave: "Wave 2 Omni",     detractors: 700, passives: 1300, promoters: 2000, group: 'Omni' },
  { wave: "Wave 3 Non-Omni", detractors: 600, passives: 1200, promoters: 1700, group: 'Non Omni' },
  { wave: "Wave 3 Omni",     detractors: 800, passives: 1400, promoters: 2200, group: 'Omni' },
  { wave: "Wave 4 Non-Omni", detractors: 800, passives: 1400, promoters: 2000, group: 'Non Omni' },
  { wave: "Wave 4 Omni",     detractors: 1000, passives: 1700, promoters: 2500, group: 'Omni' },
];

const satisfactionData = [
  { wave: 'Wave 1', low: 600, medium: 1000, high: 1100, veryHigh: 1300, avg: 7.5, threshold: 7.0 },
  { wave: 'Wave 2', low: 700, medium: 1300, high: 1000, veryHigh: 1500, avg: 8.0, threshold: 7.0 },
  { wave: 'Wave 3', low: 700, medium: 1300, high: 1000, veryHigh: 1500, avg: 8.5, threshold: 7.0 },
  { wave: 'Wave 4', low: 600, medium: 1300, high: 1100, veryHigh: 1300, avg: 6.5, threshold: 7.0 },
];

const advocacyData = [
  { wave: 'Wave 1', low: 600, neutral: 1100, promoter: 1100, avg: 7.2, threshold: 7.0 },
  { wave: 'Wave 2', low: 700, neutral: 1000, promoter: 1300, avg: 8.1, threshold: 7.0 },
  { wave: 'Wave 3', low: 700, neutral: 1000, promoter: 1500, avg: 8.4, threshold: 7.0 },
  { wave: 'Wave 4', low: 600, neutral: 1300, promoter: 1300, avg: 6.6, threshold: 7.0 },
];

const fieldConversationsData = [
  { month: "Jan'26", total: 14600, productive: 8000, pctProductive: 55 },
  { month: "Feb'26", total: 14200, productive: 10500, pctProductive: 62 },
  { month: "Mar'26", total: 15800, productive: 8800, pctProductive: 74 },
  { month: "Apr'26", total: 17500, productive: 11700, pctProductive: 56 },
  { month: "May'26", total: 14400, productive: 9800, pctProductive: 67 },
  { month: "Jun'26", total: 12300, productive: 7600, pctProductive: 68 },
];

const openRateData = [
  { month: "Jan'26", omniSent: 4600, nonOmniSent: 7700, omniOpenRate: 30, nonOmniOpenRate: 18 },
  { month: "Feb'26", omniSent: 4400, nonOmniSent: 7400, omniOpenRate: 30, nonOmniOpenRate: 18 },
  { month: "Mar'26", omniSent: 4200, nonOmniSent: 7000, omniOpenRate: 30, nonOmniOpenRate: 18 },
  { month: "Apr'26", omniSent: 4100, nonOmniSent: 6800, omniOpenRate: 30, nonOmniOpenRate: 18 },
  { month: "May'26", omniSent: 4700, nonOmniSent: 7900, omniOpenRate: 30, nonOmniOpenRate: 18 },
  { month: "Jun'26", omniSent: 4500, nonOmniSent: 7500, omniOpenRate: 30, nonOmniOpenRate: 18 },
];

const clickRateData = [
  { month: "Jan'26", omniClick: 200, nonOmniClick: 500, omniCTR: 7, nonOmniCTR: 4 },
  { month: "Feb'26", omniClick: 200, nonOmniClick: 500, omniCTR: 7, nonOmniCTR: 4 },
  { month: "Mar'26", omniClick: 200, nonOmniClick: 500, omniCTR: 7, nonOmniCTR: 4 },
  { month: "Apr'26", omniClick: 200, nonOmniClick: 500, omniCTR: 7, nonOmniCTR: 4 },
  { month: "May'26", omniClick: 200, nonOmniClick: 600, omniCTR: 7, nonOmniCTR: 4 },
  { month: "Jun'26", omniClick: 200, nonOmniClick: 500, omniCTR: 7, nonOmniCTR: 4 },
];

const engagedEmailData = [
  { month: "Jan'26", engaged: 75, unengaged: 25 },
  { month: "Feb'26", engaged: 72, unengaged: 28 },
  { month: "Mar'26", engaged: 61, unengaged: 39 },
  { month: "Apr'26", engaged: 66, unengaged: 34 },
  { month: "May'26", engaged: 65, unengaged: 35 },
  { month: "Jun'26", engaged: 68, unengaged: 32 },
];

const engagedFieldData = [
  { month: "Jan'26", engaged: 49, unengaged: 51 },
  { month: "Feb'26", engaged: 41, unengaged: 59 },
  { month: "Mar'26", engaged: 54, unengaged: 46 },
  { month: "Apr'26", engaged: 53, unengaged: 47 },
  { month: "May'26", engaged: 46, unengaged: 54 },
  { month: "Jun'26", engaged: 63, unengaged: 37 },
];

const unsubscribeData = [
  { month: "Jan'26", omniUnsub: 101, nonOmniUnsub: 67, omniPct: 8, nonOmniPct: 5 },
  { month: "Feb'26", omniUnsub: 119, nonOmniUnsub: 79, omniPct: 5, nonOmniPct: 1 },
  { month: "Mar'26", omniUnsub: 92, nonOmniUnsub: 61, omniPct: 8, nonOmniPct: 11 },
  { month: "Apr'26", omniUnsub: 86, nonOmniUnsub: 57, omniPct: 7, nonOmniPct: 1 },
  { month: "May'26", omniUnsub: 68, nonOmniUnsub: 45, omniPct: 4, nonOmniPct: 7 },
  { month: "Jun'26", omniUnsub: 117, nonOmniUnsub: 78, omniPct: 5, nonOmniPct: 4 },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function CustomerExperience({ timePeriod = 'Monthly', onTimePeriodChange, startDate = { month: 1, year: 2026 }, onStartDateChange }) {
  const fp = (data) => filterByPeriod(filterFromDate(data, startDate), timePeriod);
  const [decileFilter, setDecileFilter] = useState('All');

  const chartMargin = { top: 18, right: 36, left: 0, bottom: 0 };
  const gridProps = { strokeDasharray: '3 3', vertical: false, stroke: '#f0f0f0' };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#1B3A6B]">Key Success Indicators — Customer Experience</h2>
          <p className="text-xs text-gray-500">NPS, Engagement &amp; Email Performance — Nexaflor Launch Program</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium">Time Period:</span>
          <Dropdown
            value={timePeriod}
            onChange={(v) => onTimePeriodChange(v)}
            options={[
              { value: 'Monthly', label: 'Monthly' },
              { value: 'Quarterly', label: 'Quarterly' },
              { value: 'Weekly', label: 'Weekly' },
            ]}
          />
        </div>
      </div>

      <div className="p-4 max-w-screen-2xl mx-auto">

        {/* ── 1. NPS Score Buckets ──────────────────────────────────────────── */}
        <ChartCard
          title="NPS Score Buckets — Omni vs Non-Omni by Wave"
          infoText="Stacked count of Detractors, Passives and Promoters across survey waves, split by Omni and Non-Omni cohorts."
          className="mb-4"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={npsData} margin={chartMargin} barCategoryGap="20%" barGap={2}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="wave" tick={{ fontSize: 9 }} />
              <YAxis tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar dataKey="detractors" name="Detractors" stackId="nps" fill={C1} maxBarSize={40}>
                <LabelList dataKey="detractors" position="inside" style={labelStyle} formatter={fmtNum} />
              </Bar>
              <Bar dataKey="passives" name="Passives" stackId="nps" fill={C2} maxBarSize={40}>
                <LabelList dataKey="passives" position="inside" style={labelStyle} formatter={fmtNum} />
              </Bar>
              <Bar dataKey="promoters" name="Promoters" stackId="nps" fill={C3} maxBarSize={40}>
                <LabelList dataKey="promoters" position="inside" style={labelStyleDark} formatter={fmtNum} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── 2. Satisfaction & Advocacy ────────────────────────────────────── */}
        <SectionHeader text="HCPs Satisfaction &amp; Advocacy Scores" />
        <div className="grid grid-cols-2 gap-4 mb-4">
          <ChartCard
            title="HCP Satisfaction Scores by Wave"
            infoText="Distribution of satisfaction score buckets per wave, with average score line and 7.0 threshold."
          >
            <ResponsiveContainer width="100%" height={230}>
              <ComposedChart data={satisfactionData} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="wave" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 12]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="low" name="Low" stackId="sat" fill={C4} maxBarSize={40} />
                <Bar yAxisId="left" dataKey="medium" name="Medium" stackId="sat" fill={C3} maxBarSize={40} />
                <Bar yAxisId="left" dataKey="high" name="High" stackId="sat" fill={C2} maxBarSize={40} />
                <Bar yAxisId="left" dataKey="veryHigh" name="Very High" stackId="sat" fill={C1} maxBarSize={40} />
                <Line yAxisId="right" type="monotone" dataKey="avg" name="Avg Score" stroke={LINE1} dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v }} />
                <Line yAxisId="right" type="monotone" dataKey="threshold" name="Threshold (7.0)" stroke={LINE2}
                  strokeDasharray="4 3" dot={false} strokeWidth={1.5} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="HCP Advocacy Scores by Wave"
            infoText="Distribution of advocacy score buckets per wave, with average score line and 7.0 threshold."
          >
            <ResponsiveContainer width="100%" height={230}>
              <ComposedChart data={advocacyData} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="wave" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 12]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="low" name="Low" stackId="adv" fill={C4} maxBarSize={40} />
                <Bar yAxisId="left" dataKey="neutral" name="Neutral" stackId="adv" fill={C3} maxBarSize={40} />
                <Bar yAxisId="left" dataKey="promoter" name="Promoter" stackId="adv" fill={C1} maxBarSize={40} />
                <Line yAxisId="right" type="monotone" dataKey="avg" name="Avg Score" stroke={LINE1} dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v }} />
                <Line yAxisId="right" type="monotone" dataKey="threshold" name="Threshold (7.0)" stroke={LINE2}
                  strokeDasharray="4 3" dot={false} strokeWidth={1.5} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── 3. Field Conversations ────────────────────────────────────────── */}
        <SectionHeader text="Field Conversations — Total vs Productive" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="Average % Productive Conversation — MTD" value="70%" />
            <KpiCallout label="MoM Growth Rate" value="5%" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="Field Conversations — Total vs Productive by Month">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={fp(fieldConversationsData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 100]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="total" name="Total Conversations" fill={C3} maxBarSize={40}>
                    <LabelList dataKey="total" position="inside" style={labelStyleDark} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="productive" name="Productive Conversations" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="productive" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="pctProductive" name="% Productive" stroke={LINE1}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 4. Email Open Rate & Click-Through Rate ───────────────────────── */}
        <SectionHeader text="Email Open Rate and Click-Through Rate" />
        <div className="grid grid-cols-2 gap-4 mb-4">

          {/* Open Rate — Field Activity */}
          <ChartCard
            title="Open Rate — Field Activity (Omni vs Non-Omni)"
            infoText="Number of emails sent by cohort and corresponding open rate % over time."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(openRateData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 50]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="omniSent" name="Omni Sent" fill={C1} maxBarSize={30} />
                <Bar yAxisId="left" dataKey="nonOmniSent" name="Non-Omni Sent" fill={C3} maxBarSize={30} />
                <Line yAxisId="right" type="monotone" dataKey="omniOpenRate" name="Omni Open Rate %" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                <Line yAxisId="right" type="monotone" dataKey="nonOmniOpenRate" name="Non-Omni Open Rate %" stroke={LINE2}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Open Rate — HO Emails */}
          <ChartCard
            title="Open Rate — HO Emails (Omni vs Non-Omni)"
            infoText="Number of HO emails sent by cohort and corresponding open rate % over time."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(openRateData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 50]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="omniSent" name="Omni Sent" fill={C1} maxBarSize={30} />
                <Bar yAxisId="left" dataKey="nonOmniSent" name="Non-Omni Sent" fill={C3} maxBarSize={30} />
                <Line yAxisId="right" type="monotone" dataKey="omniOpenRate" name="Omni Open Rate %" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                <Line yAxisId="right" type="monotone" dataKey="nonOmniOpenRate" name="Non-Omni Open Rate %" stroke={LINE2}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Click-through Rate — Field Activity */}
          <ChartCard
            title="Click-Through Rate — Field Activity (Omni vs Non-Omni)"
            infoText="Number of clicks by cohort and corresponding CTR % over time."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(clickRateData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 15]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="omniClick" name="Omni Clicks" fill={C1} maxBarSize={30} />
                <Bar yAxisId="left" dataKey="nonOmniClick" name="Non-Omni Clicks" fill={C3} maxBarSize={30} />
                <Line yAxisId="right" type="monotone" dataKey="omniCTR" name="Omni CTR %" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                <Line yAxisId="right" type="monotone" dataKey="nonOmniCTR" name="Non-Omni CTR %" stroke={LINE2}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Click-through Rate — HO Emails */}
          <ChartCard
            title="Click-Through Rate — HO Emails (Omni vs Non-Omni)"
            infoText="Number of HO email clicks by cohort and corresponding CTR % over time."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(clickRateData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 15]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="omniClick" name="Omni Clicks" fill={C1} maxBarSize={30} />
                <Bar yAxisId="left" dataKey="nonOmniClick" name="Non-Omni Clicks" fill={C3} maxBarSize={30} />
                <Line yAxisId="right" type="monotone" dataKey="omniCTR" name="Omni CTR %" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                <Line yAxisId="right" type="monotone" dataKey="nonOmniCTR" name="Non-Omni CTR %" stroke={LINE2}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── 5. % of HCPs Engaged by Channel and Decile ───────────────────── */}
        <div className="flex items-center justify-between">
          <SectionHeader text="% of HCPs Engaged by Channel and Decile" />
          <div className="flex items-center gap-2 ml-4 mt-1">
            <span className="text-xs text-gray-500 font-medium">Decile:</span>
            <Dropdown
              value={decileFilter}
              onChange={setDecileFilter}
              options={[
                { value: 'All', label: 'All' },
                { value: 'High', label: 'High' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Low', label: 'Low' },
              ]}
            />
          </div>
        </div>
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="Overall % Engaged — MTD" value="51%" />
            <KpiCallout label="MoM Growth Rate — Overall" value="8%" sub="Field 7% | Email 6%" />
          </div>
          <div className="flex-1 min-w-0 grid grid-cols-2 gap-4">

            {/* HO Emails */}
            <ChartCard
              title="% of HCPs Engaged — HO Emails"
              infoText="Proportion of HCPs who opened or clicked at least one HO email each month."
            >
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={fp(engagedEmailData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis unit="%" domain={[0, 100]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [val + '%', name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="engaged" name="Engaged %" stackId="email" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="engaged" position="inside" style={labelStyle} formatter={(v) => v + '%'} />
                  </Bar>
                  <Bar dataKey="unengaged" name="Unengaged %" stackId="email" fill={C3} maxBarSize={40}>
                    <LabelList dataKey="unengaged" position="inside" style={labelStyleDark} formatter={(v) => v + '%'} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* Field Activity */}
            <ChartCard
              title="% of HCPs Engaged — Field Activity"
              infoText="Proportion of HCPs who had at least one productive field conversation each month."
            >
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={fp(engagedFieldData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis unit="%" domain={[0, 100]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [val + '%', name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="engaged" name="Engaged %" stackId="field" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="engaged" position="inside" style={labelStyle} formatter={(v) => v + '%'} />
                  </Bar>
                  <Bar dataKey="unengaged" name="Unengaged %" stackId="field" fill={C3} maxBarSize={40}>
                    <LabelList dataKey="unengaged" position="inside" style={labelStyleDark} formatter={(v) => v + '%'} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 6. Unsubscribe Trend ──────────────────────────────────────────── */}
        <SectionHeader text="Unsubscribe Trend Comparison — Omni vs Non-Omni" />
        <ChartCard
          title="Unsubscribe Trend — Omni vs Non-Omni"
          infoText="Monthly unsubscribe count and percentage for Omni and Non-Omni cohorts."
          className="mb-4"
        >
          <ResponsiveContainer width="100%" height={230}>
            <ComposedChart data={fp(unsubscribeData)} margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="month" tick={{ fontSize: 9 }} />
              <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
              <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 20]} tick={{ fontSize: 9 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Bar yAxisId="left" dataKey="omniUnsub" name="Omni Unsubscribes" fill={C1} maxBarSize={30}>
                <LabelList dataKey="omniUnsub" position="inside" style={labelStyle} formatter={fmtNum} />
              </Bar>
              <Bar yAxisId="left" dataKey="nonOmniUnsub" name="Non-Omni Unsubscribes" fill={C3} maxBarSize={30}>
                <LabelList dataKey="nonOmniUnsub" position="inside" style={labelStyleDark} formatter={fmtNum} />
              </Bar>
              <Line yAxisId="right" type="monotone" dataKey="omniPct" name="Omni Unsub %" stroke={LINE1}
                dot={{ r: 3 }} strokeWidth={2}
                label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
              <Line yAxisId="right" type="monotone" dataKey="nonOmniPct" name="Non-Omni Unsub %" stroke={LINE2}
                dot={{ r: 3 }} strokeWidth={2}
                label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
