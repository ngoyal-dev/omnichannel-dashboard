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

const trialistConversionData = [
  { month: "Jan'26", nonOmniPct: 40, omniPct: 30 },
  { month: "Feb'26", nonOmniPct: 28, omniPct: 18 },
  { month: "Mar'26", nonOmniPct: 38, omniPct: 27 },
  { month: "Apr'26", nonOmniPct: 27, omniPct: 18 },
  { month: "May'26", nonOmniPct: 39, omniPct: 25 },
  { month: "Jun'26", nonOmniPct: 30, omniPct: 22 },
];

const trxVolumeData = [
  { month: "Jan'26", nonOmniAvg: 42, omniAvg: 30, pctDiff: 29 },
  { month: "Feb'26", nonOmniAvg: 37, omniAvg: 24, pctDiff: 34 },
  { month: "Mar'26", nonOmniAvg: 45, omniAvg: 20, pctDiff: 56 },
  { month: "Apr'26", nonOmniAvg: 41, omniAvg: 22, pctDiff: 49 },
  { month: "May'26", nonOmniAvg: 43, omniAvg: 22, pctDiff: 46 },
  { month: "Jun'26", nonOmniAvg: 32, omniAvg: 21, pctDiff: 35 },
];

const medianTimeToTrialData = [
  { month: "Jan'26", nonOmni: 26, omni: 19 },
  { month: "Feb'26", nonOmni: 25, omni: 15 },
  { month: "Mar'26", nonOmni: 35, omni: 25 },
  { month: "Apr'26", nonOmni: 34, omni: 16 },
  { month: "May'26", nonOmni: 30, omni: 17 },
  { month: "Jun'26", nonOmni: 32, omni: 24 },
];

const newPrescribersData = [
  { month: "Jan'26", newHCPs: 500, cumulative: 500 },
  { month: "Feb'26", newHCPs: 400, cumulative: 900 },
  { month: "Mar'26", newHCPs: 500, cumulative: 1400 },
  { month: "Apr'26", newHCPs: 500, cumulative: 1900 },
  { month: "May'26", newHCPs: 600, cumulative: 2500 },
  { month: "Jun'26", newHCPs: 600, cumulative: 3100 },
];

const intentToAdoptionData = [
  { month: "Jan'26", withIntent: 1700, converting: 900, pctConversion: 50 },
  { month: "Feb'26", withIntent: 2800, converting: 1400, pctConversion: 50 },
  { month: "Mar'26", withIntent: 2700, converting: 1300, pctConversion: 50 },
  { month: "Apr'26", withIntent: 2200, converting: 1100, pctConversion: 50 },
  { month: "May'26", withIntent: 2700, converting: 1300, pctConversion: 50 },
  { month: "Jun'26", withIntent: 2100, converting: 1000, pctConversion: 50 },
];

const adoptionTimeData = [
  { period: "Jan NonOmni", d015: 300, d1630: 400, d3160: 300, d60plus: 200, medianDays: 47, isOmni: false },
  { period: "Jan Omni",    d015: 300, d1630: 400, d3160: 300, d60plus: 100, medianDays: 40, isOmni: true },
  { period: "Feb NonOmni", d015: 600, d1630: 500, d3160: 400, d60plus: 300, medianDays: 49, isOmni: false },
  { period: "Feb Omni",    d015: 600, d1630: 500, d3160: 400, d60plus: 100, medianDays: 40, isOmni: true },
  { period: "Mar NonOmni", d015: 500, d1630: 400, d3160: 400, d60plus: 300, medianDays: 46, isOmni: false },
  { period: "Mar Omni",    d015: 500, d1630: 400, d3160: 300, d60plus: 100, medianDays: 45, isOmni: true },
  { period: "Apr NonOmni", d015: 400, d1630: 400, d3160: 300, d60plus: 200, medianDays: 47, isOmni: false },
  { period: "Apr Omni",    d015: 400, d1630: 400, d3160: 300, d60plus: 100, medianDays: 45, isOmni: true },
  { period: "May NonOmni", d015: 500, d1630: 400, d3160: 400, d60plus: 300, medianDays: 49, isOmni: false },
  { period: "May Omni",    d015: 500, d1630: 400, d3160: 300, d60plus: 100, medianDays: 47, isOmni: true },
  { period: "Jun NonOmni", d015: 400, d1630: 300, d3160: 300, d60plus: 200, medianDays: 47, isOmni: false },
  { period: "Jun Omni",    d015: 400, d1630: 300, d3160: 200, d60plus: 100, medianDays: 46, isOmni: true },
];

const newPatientStartsData = [
  { month: "Jan'26", patientStarts: 182, pctInfluenced: 38 },
  { month: "Feb'26", patientStarts: 172, pctInfluenced: 39 },
  { month: "Mar'26", patientStarts: 210, pctInfluenced: 29 },
  { month: "Apr'26", patientStarts: 196, pctInfluenced: 36 },
  { month: "May'26", patientStarts: 224, pctInfluenced: 32 },
  { month: "Jun'26", patientStarts: 226, pctInfluenced: 37 },
];

const engagedRetainedData = [
  { month: "Jan'26", newlyEngaged: 237, retained: 474, pctRetention: 33 },
  { month: "Feb'26", newlyEngaged: 223, retained: 446, pctRetention: 33 },
  { month: "Mar'26", newlyEngaged: 186, retained: 372, pctRetention: 33 },
  { month: "Apr'26", newlyEngaged: 225, retained: 449, pctRetention: 33 },
  { month: "May'26", newlyEngaged: 172, retained: 343, pctRetention: 33 },
  { month: "Jun'26", newlyEngaged: 229, retained: 457, pctRetention: 33 },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function BusinessImpact({ timePeriod = 'Monthly', onTimePeriodChange, startDate = { month: 1, year: 2026 }, onStartDateChange }) {
  const fp = (data) => filterByPeriod(filterFromDate(data, startDate), timePeriod);

  const chartMargin = { top: 18, right: 36, left: 0, bottom: 0 };
  const chartMarginAngled = { top: 18, right: 36, left: 0, bottom: 30 };
  const gridProps = { strokeDasharray: '3 3', vertical: false, stroke: '#f0f0f0' };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#1B3A6B]">Key Success Indicators — Business Impact</h2>
          <p className="text-xs text-gray-500">Trialist Conversion, TRx Growth &amp; New Prescribers — Nexaflor</p>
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

        {/* ── 1. Trialist Conversion + TRx Volume ──────────────────────────── */}
        <div className="grid grid-cols-2 gap-4 mb-4">

          <ChartCard
            title="HCP Trialist Conversion Rate — Omni vs Non-Omni"
            infoText="Monthly % of HCPs converting to trialists, split by Omni and Non-Omni cohorts."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(trialistConversionData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis unit="%" domain={[0, 60]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [val + '%', name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Line type="monotone" dataKey="nonOmniPct" name="Non-Omni %" stroke={LINE2}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v + '%' }} />
                <Line type="monotone" dataKey="omniPct" name="Omni %" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard
            title="Continued TRx Volume Post 1st Rx — Omni vs Non-Omni"
            infoText="Average TRx volume after first prescription, comparing Omni and Non-Omni cohorts, with % difference line."
          >
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={fp(trxVolumeData)} margin={chartMargin}>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="left" tick={{ fontSize: 9 }} />
                <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 80]} tick={{ fontSize: 9 }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="left" dataKey="nonOmniAvg" name="Non-Omni Avg TRx" fill={C3} maxBarSize={30}>
                  <LabelList dataKey="nonOmniAvg" position="inside" style={labelStyleDark} formatter={fmtNum} />
                </Bar>
                <Bar yAxisId="left" dataKey="omniAvg" name="Omni Avg TRx" fill={C1} maxBarSize={30}>
                  <LabelList dataKey="omniAvg" position="inside" style={labelStyle} formatter={fmtNum} />
                </Bar>
                <Line yAxisId="right" type="monotone" dataKey="pctDiff" name="% Difference" stroke={LINE1}
                  dot={{ r: 3 }} strokeWidth={2}
                  label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── 2. Median Time to Trial ───────────────────────────────────────── */}
        <SectionHeader text="Median Time to Trial — Omni vs Non-Omni" />
        <ChartCard
          title="Median Time to Trial (Days) — Omni vs Non-Omni"
          infoText="Median number of days from first touchpoint to trial Rx, comparing Omni and Non-Omni cohorts."
          className="mb-4"
        >
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={fp(medianTimeToTrialData)} margin={chartMargin}>
              <CartesianGrid {...gridProps} />
              <XAxis dataKey="month" tick={{ fontSize: 9 }} />
              <YAxis domain={[0, 45]} tick={{ fontSize: 9 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [val + ' days', name]} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
              <Line type="monotone" dataKey="nonOmni" name="Non-Omni (days)" stroke={LINE2}
                dot={{ r: 4 }} strokeWidth={2}
                label={{ position: 'top', fontSize: 9, fill: LINE2, formatter: (v) => v }} />
              <Line type="monotone" dataKey="omni" name="Omni (days)" stroke={LINE1}
                dot={{ r: 4 }} strokeWidth={2}
                label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v }} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── 3. New Prescribers Influenced ────────────────────────────────── */}
        <SectionHeader text="New Prescribers Influenced Through Omnichannel" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44">
            <KpiCallout label="Total Prescribing HCPs Influenced by Omni" value="3,456" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="New Prescribers — Monthly New and Cumulative Total">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={fp(newPrescribersData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 3500]} tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="newHCPs" name="New Prescribers" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="newHCPs" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="cumulative" name="Cumulative Total" stroke={LINE3}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE3, formatter: (v) => fmtNum(v) }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 4. HCP Intent-to-Adoption ────────────────────────────────────── */}
        <SectionHeader text="HCP Intent-to-Adoption Conversion Trend" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="% HCPs Converting to Adopters" value="50%" />
            <KpiCallout label="QoQ Growth Rate" value="8%" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="HCPs with Intent vs Converting to Adoption">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={fp(intentToAdoptionData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 100]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="withIntent" name="HCPs with Intent" fill={C3} maxBarSize={40}>
                    <LabelList dataKey="withIntent" position="inside" style={labelStyleDark} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="converting" name="Converting to Adoption" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="converting" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="pctConversion" name="% Conversion" stroke={LINE1}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 5. Median Time-to-Adoption ───────────────────────────────────── */}
        <SectionHeader text="Median Time-to-Adoption — Omni vs Non-Omni" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="Median Time to Adoption — Non Omni" value="60 days" />
            <KpiCallout label="Median Time to Adoption — Omni" value="45 days" />
            <KpiCallout label="QoQ Growth Rate" value="4 days" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="Time-to-Adoption by Day-Range Bucket — Omni vs Non-Omni">
              <ResponsiveContainer width="100%" height={260}>
                <ComposedChart data={adoptionTimeData} margin={chartMarginAngled}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="period" tick={{ fontSize: 8, angle: -30, textAnchor: 'end' }} interval={0} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 80]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="d015" name="0–15 days" stackId="adopt" fill={C1} maxBarSize={30}>
                    <LabelList dataKey="d015" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="d1630" name="16–30 days" stackId="adopt" fill={C2} maxBarSize={30}>
                    <LabelList dataKey="d1630" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="d3160" name="31–60 days" stackId="adopt" fill={C3} maxBarSize={30}>
                    <LabelList dataKey="d3160" position="inside" style={labelStyleDark} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="d60plus" name="60+ days" stackId="adopt" fill={C4} maxBarSize={30}>
                    <LabelList dataKey="d60plus" position="inside" style={labelStyleDark} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="medianDays" name="Median Days" stroke={LINE1}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 6. New Patient Starts ─────────────────────────────────────────── */}
        <SectionHeader text="New Patient Starts by Omni-Influenced HCPs" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="% New Patient Starts Influenced by Omni" value="36%" />
            <KpiCallout label="QoQ Growth Rate" value="6%" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="New Patient Starts — Monthly Volume and % Influenced by Omni">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={fp(newPatientStartsData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 60]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="patientStarts" name="New Patient Starts" fill={C1} maxBarSize={40}>
                    <LabelList dataKey="patientStarts" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="pctInfluenced" name="% Influenced by Omni" stroke={LINE1}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

        {/* ── 7. Newly Omni Engaged & Retained ─────────────────────────────── */}
        <SectionHeader text="Newly Omni Engaged &amp; Retained HCPs" />
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44 flex flex-col gap-2">
            <KpiCallout label="HCP Retention Rate" value="33%" />
            <KpiCallout label="QoQ Growth Rate" value="3%" />
          </div>
          <div className="flex-1 min-w-0">
            <ChartCard title="Newly Omni Engaged and Retained HCPs — Monthly Trend">
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={fp(engagedRetainedData)} margin={chartMargin}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="month" tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="left" tickFormatter={fmtNum} tick={{ fontSize: 9 }} />
                  <YAxis yAxisId="right" orientation="right" unit="%" domain={[0, 60]} tick={{ fontSize: 9 }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                  <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                  <Bar yAxisId="left" dataKey="newlyEngaged" name="Newly Engaged HCPs" fill={C1} maxBarSize={30}>
                    <LabelList dataKey="newlyEngaged" position="inside" style={labelStyle} formatter={fmtNum} />
                  </Bar>
                  <Bar yAxisId="left" dataKey="retained" name="Retained HCPs" fill={C3} maxBarSize={30}>
                    <LabelList dataKey="retained" position="inside" style={labelStyleDark} formatter={fmtNum} />
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="pctRetention" name="% Retention" stroke={LINE1}
                    dot={{ r: 3 }} strokeWidth={2}
                    label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                </ComposedChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </div>

      </div>
    </div>
  );
}
