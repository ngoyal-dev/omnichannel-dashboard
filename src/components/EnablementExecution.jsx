import React, { useState } from 'react';
import { Info, ChevronDown } from 'lucide-react';
import {
  ComposedChart, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, LabelList,
} from 'recharts';

import {
  hcpJourneyData,
  touchpointsFieldData,
  touchpointsEmailData,
  hcpPipelineData,
  hcpPipelineHighDecile,
  hcpPipelineMediumDecile,
  hcpPipelineLowDecile,
  hcpsByMomentData,
  hcpsByMomentHighDecile,
  hcpsByMomentMediumDecile,
  hcpsByMomentLowDecile,
  hcpJourneyByMomentData,
  touchpointsByMoment3,
  touchpointsByMoment5,
  touchpointsByMoment6,
  touchpointsChannelByMoment,
  timeBetweenAlertsData,
  crossChannelUtilizationData,
  messageEngagementData,
  timeGapFieldByMoment,
  timeGapEmailByMoment,
  followUpTpsFieldByMoment,
  followUpTpsEmailByMoment,
  filterByPeriod,
  filterFromDate,
} from '../data/dummyData';

const C1 = '#1E40AF';
const C2 = '#3B82F6';
const C3 = '#93C5FD';
const C4 = '#BFDBFE';
const LINE1 = '#F59E0B';
const LINE2 = '#EF4444';

function fmtNum(val) {
  if (typeof val !== 'number') return val;
  if (val >= 1000000) return (val / 1000000).toFixed(1) + 'M';
  if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
  return val;
}

const tooltipStyle = { fontSize: 11, backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: 6 };

function InfoTooltip({ text }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-block">
      <button onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
        className="text-gray-300 hover:text-[#93C5FD] transition-colors">
        <Info size={13} />
      </button>
      {show && (
        <div className="absolute right-0 top-5 z-50 w-52 bg-gray-800 text-white text-xs rounded shadow-lg p-2 leading-relaxed">
          {text}
        </div>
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

function SectionHeader({ text }) {
  return (
    <div className="bg-[#1B3A6B] text-white px-4 py-2.5 rounded text-xs font-semibold my-4">
      {text}
    </div>
  );
}

function SubHeader({ text }) {
  return (
    <div className="text-xs font-semibold text-[#1B3A6B] bg-[#EFF6FF] border border-blue-100 rounded px-3 py-1.5 mb-3 mt-2">
      {text}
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

const momentOptions = [
  { value: 'all', label: 'All' },
  { value: 'moment3', label: 'Moment 3' },
  { value: 'moment5', label: 'Moment 5' },
  { value: 'moment6', label: 'Moment 6' },
];

const labelStyle = { fontSize: 9, fill: '#fff' };
const labelStyleDark = { fontSize: 9, fill: '#1B3A6B' };

function HcpJourneyChart() {
  return (
    <ChartCard title="# HCPs Initiating & Completing Omni Journey"
      infoText="Monthly count of HCPs who initiated an omnichannel journey, and the % who completed all touchpoints.">
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={hcpJourneyData} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 50]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="initiating" fill={C1} name="# Initiating Journey" maxBarSize={40}>
            <LabelList dataKey="initiating" position="insideTop" formatter={fmtNum} style={labelStyle} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="completing" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Completing"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function TouchpointsComboChart({ title, data, infoText }) {
  return (
    <ChartCard title={title} infoText={infoText}>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 80]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="tpActed" fill={C1} name="TP Acted" maxBarSize={35}>
            <LabelList dataKey="tpActed" position="insideTop" formatter={fmtNum} style={labelStyle} />
          </Bar>
          <Bar yAxisId="left" dataKey="tpGenerated" fill={C3} name="TP Generated" maxBarSize={35}>
            <LabelList dataKey="tpGenerated" position="insideTop" formatter={fmtNum} style={labelStyleDark} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctActed" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Acted"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function PipelineChart({ title, data, height = 220 }) {
  return (
    <ChartCard title={title} infoText="HCPs in the omnichannel pipeline, segmented by type and tracked against total pipeline volume.">
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 9 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="continuing" stackId="a" fill={C1} name="Continuing" maxBarSize={32}>
            <LabelList dataKey="continuing" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="momentChanging" stackId="a" fill={C2} name="Moment Changing" maxBarSize={32}>
            <LabelList dataKey="momentChanging" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="newHCPs" stackId="a" fill={C3} name="New HCPs" maxBarSize={32}>
            <LabelList dataKey="newHCPs" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="total" stroke={LINE1} strokeWidth={2} dot={{ r: 2 }} name="Total"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: fmtNum }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function HcpsByMomentChart({ title, data, height = 220 }) {
  return (
    <ChartCard title={title} infoText="HCPs segmented by their current journey moment (Moment 3, 5, or 6).">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} margin={{ top: 18, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 9 }} />
          <YAxis tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar dataKey="moment3" stackId="a" fill={C1} name="Moment 3" maxBarSize={32}>
            <LabelList dataKey="moment3" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar dataKey="moment5" stackId="a" fill={C2} name="Moment 5" maxBarSize={32}>
            <LabelList dataKey="moment5" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar dataKey="moment6" stackId="a" fill={C3} name="Moment 6" maxBarSize={32}>
            <LabelList dataKey="moment6" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function JourneyByMomentChart({ timePeriod }) {
  const [moment, setMoment] = useState('all');
  const data = filterByPeriod(hcpJourneyByMomentData[moment], timePeriod);
  return (
    <ChartCard title="# HCPs Starting & Completing Journeys — by Moment"
      infoText="Number of HCPs starting vs completing journeys, filterable by moment.">
      <div className="flex justify-end mb-1">
        <Dropdown value={moment} onChange={setMoment} options={momentOptions} />
      </div>
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 40]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="starting" fill={C1} name="Starting Journey" maxBarSize={38}>
            <LabelList dataKey="starting" position="insideTop" formatter={fmtNum} style={labelStyle} />
          </Bar>
          <Bar yAxisId="left" dataKey="completing" fill={C3} name="Completing Journey" maxBarSize={38}>
            <LabelList dataKey="completing" position="insideTop" formatter={fmtNum} style={labelStyleDark} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctCompletion" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Completion"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function TpByMomentChart({ title, data }) {
  return (
    <ChartCard title={title} infoText="Touchpoints generated and acted upon for this moment, with % acted upon rate.">
      <ResponsiveContainer width="100%" height={210}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 9 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 9 }} domain={[0, 80]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="tpActed" fill={C1} name="TP Acted" maxBarSize={30}>
            <LabelList dataKey="tpActed" position="insideTop" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="tpGenerated" fill={C3} name="TP Generated" maxBarSize={30}>
            <LabelList dataKey="tpGenerated" position="insideTop" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctActed" stroke={LINE1} strokeWidth={2} dot={{ r: 2 }} name="% Acted"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function ChannelTpByMomentChart({ channelLabel, channelKey, timePeriod }) {
  const [moment, setMoment] = useState('moment3');
  const data = filterByPeriod(touchpointsChannelByMoment[moment][channelKey], timePeriod);
  const opts = [
    { value: 'moment3', label: 'Moment 3' },
    { value: 'moment5', label: 'Moment 5' },
    { value: 'moment6', label: 'Moment 6' },
  ];
  return (
    <ChartCard title={`# Touchpoints Generated & % Acted Upon — ${channelLabel}`}
      infoText={`Touchpoints generated and acted upon for ${channelLabel}, filterable by moment.`}>
      <div className="flex justify-end mb-1">
        <Dropdown value={moment} onChange={setMoment} options={opts} />
      </div>
      <ResponsiveContainer width="100%" height={210}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 9 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 9 }} domain={[0, 80]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="tpActed" fill={C1} name="TP Acted" maxBarSize={30}>
            <LabelList dataKey="tpActed" position="insideTop" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="tpGenerated" fill={C3} name="TP Generated" maxBarSize={30}>
            <LabelList dataKey="tpGenerated" position="insideTop" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctActed" stroke={LINE1} strokeWidth={2} dot={{ r: 2 }} name="% Acted"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function TimeGapChart({ title, data }) {
  return (
    <ChartCard title={title} infoText="Distribution of time gap between alert generation and touchpoint execution, vs benchmark.">
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} domain={[0, 20]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="d02" stackId="a" fill={C1} name="0-2 Days" maxBarSize={38}>
            <LabelList dataKey="d02" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d35" stackId="a" fill={C2} name="3-5 Days" maxBarSize={38}>
            <LabelList dataKey="d35" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d610" stackId="a" fill={C3} name="6-10 Days" maxBarSize={38}>
            <LabelList dataKey="d610" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d10plus" stackId="a" fill={C4} name="10+ Days" maxBarSize={38}>
            <LabelList dataKey="d10plus" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="median" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="Median (days)"
            label={{ position: 'top', fontSize: 9, fill: LINE1 }} />
          <Line yAxisId="right" type="monotone" dataKey="benchmark" stroke={LINE2} strokeWidth={2} strokeDasharray="4 4" dot={false} name="Benchmark" />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function TimeBetweenAlertsChart({ data }) {
  return (
    <ChartCard title="Time Between Consequent Touchpoint Alerts"
      infoText="Distribution of time between consecutive alert generations for the same HCP, with median trend.">
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} domain={[0, 20]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="d02" stackId="a" fill={C1} name="0-2 Days" maxBarSize={48}>
            <LabelList dataKey="d02" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d35" stackId="a" fill={C2} name="3-5 Days" maxBarSize={48}>
            <LabelList dataKey="d35" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d610" stackId="a" fill={C3} name="6-10 Days" maxBarSize={48}>
            <LabelList dataKey="d610" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Bar yAxisId="left" dataKey="d10plus" stackId="a" fill={C4} name="10+ Days" maxBarSize={48}>
            <LabelList dataKey="d10plus" position="center" formatter={fmtNum} style={{ fontSize: 8, fill: '#1B3A6B' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="median" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="Median (days)"
            label={{ position: 'top', fontSize: 9, fill: LINE1 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function FollowUpTpsChart({ title, data }) {
  return (
    <ChartCard title={title} infoText="Follow-up touchpoints generated and acted upon, with the overall rate.">
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 100]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="tpsGenerated" fill={C1} name="TPs Generated" maxBarSize={38}>
            <LabelList dataKey="tpsGenerated" position="insideTop" formatter={fmtNum} style={labelStyle} />
          </Bar>
          <Bar yAxisId="left" dataKey="tpsActed" fill={C3} name="TPs Acted" maxBarSize={38}>
            <LabelList dataKey="tpsActed" position="insideTop" formatter={fmtNum} style={labelStyleDark} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctActed" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Acted"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function CrossChannelChart({ data }) {
  return (
    <ChartCard title="Cross-Channel Utilization — # and % Follow-up TPs Transitioned to a Different Channel"
      infoText="Touchpoints acted upon via a different channel than originally alerted, showing cross-channel execution rate.">
      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 80]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
          <Bar yAxisId="left" dataKey="actedTP" fill={C1} name="Acted TP" maxBarSize={42}>
            <LabelList dataKey="actedTP" position="insideTop" formatter={fmtNum} style={labelStyle} />
          </Bar>
          <Bar yAxisId="left" dataKey="transitionedTP" fill={C3} name="Transitioned TP" maxBarSize={42}>
            <LabelList dataKey="transitionedTP" position="insideTop" formatter={fmtNum} style={labelStyleDark} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="pctActed" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Transitioned"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

function MessageEngagementChart({ title, data }) {
  return (
    <ChartCard title={title} infoText="Number of messages sent and the engagement rate for this message type.">
      <ResponsiveContainer width="100%" height={210}>
        <ComposedChart data={data} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 9 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 9 }} tickFormatter={fmtNum} />
          <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 9 }} domain={[0, 100]} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
          <Legend iconSize={9} wrapperStyle={{ fontSize: 9 }} />
          <Bar yAxisId="left" dataKey="messages" fill={C1} name="Messages Sent" maxBarSize={30}>
            <LabelList dataKey="messages" position="insideTop" formatter={fmtNum} style={{ fontSize: 8, fill: '#fff' }} />
          </Bar>
          <Line yAxisId="right" type="monotone" dataKey="engagementRate" stroke={LINE1} strokeWidth={2} dot={{ r: 2 }} name="Engagement Rate %"
            label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

export default function EnablementExecution({ timePeriod = 'Monthly', onTimePeriodChange, startDate = { month: 1, year: 2026 }, onStartDateChange }) {
  const fp = (data) => filterByPeriod(filterFromDate(data, startDate), timePeriod);
  const [timeGapMoment, setTimeGapMoment] = useState('all');
  const [followUpMomentField, setFollowUpMomentField] = useState('all');
  const [followUpMomentEmail, setFollowUpMomentEmail] = useState('all');

  const timePeriodOptions = [
    { value: 'Monthly', label: 'Monthly' },
    { value: 'Quarterly', label: 'Quarterly' },
    { value: 'Weekly', label: 'Weekly' },
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#1B3A6B]">Key Success Indicators — Enablement &amp; Execution</h2>
          <p className="text-xs text-gray-500">Nexaflor Launch Program — Touchpoint &amp; Journey Analytics</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium">Time Period:</span>
          <Dropdown value={timePeriod} onChange={(v) => onTimePeriodChange(v)} options={timePeriodOptions} />
        </div>
      </div>

      <div className="p-4 max-w-screen-2xl mx-auto">

        {/* Section 1: Top Charts — flex layout (journey left stretches, 2 TP charts stacked right) */}
        <div className="flex flex-col md:flex-row gap-3 mb-4 md:items-stretch">
          {/* Left: Journey chart — stretches to full height of right column */}
          <div className="flex-1 flex flex-col">
            <div className="bg-white rounded-lg shadow-sm p-3 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xs font-semibold text-[#1B3A6B] leading-tight pr-2">
                  # HCPs Initiating &amp; Completing Omni Journey
                </h4>
                <InfoTooltip text="Monthly count of HCPs who initiated an omnichannel journey, and the % who completed all touchpoints." />
              </div>
              <div className="flex-1 min-h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={fp(hcpJourneyData)} margin={{ top: 18, right: 36, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 10 }} tickFormatter={fmtNum} />
                    <YAxis yAxisId="right" orientation="right" unit="%" tick={{ fontSize: 10 }} domain={[0, 50]} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(val, name) => [fmtNum(val), name]} />
                    <Legend iconSize={10} wrapperStyle={{ fontSize: 10 }} />
                    <Bar yAxisId="left" dataKey="initiating" fill={C1} name="# Initiating Journey" maxBarSize={40}>
                      <LabelList dataKey="initiating" position="insideTop" formatter={fmtNum} style={{ fontSize: 9, fill: '#fff' }} />
                    </Bar>
                    <Line yAxisId="right" type="monotone" dataKey="completing" stroke={LINE1} strokeWidth={2} dot={{ r: 3 }} name="% Completing"
                      label={{ position: 'top', fontSize: 9, fill: LINE1, formatter: (v) => v + '%' }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          {/* Right: two TP charts stacked */}
          <div className="flex-1 flex flex-col gap-3">
            <TouchpointsComboChart
              title="# Touchpoints Acted Upon (Field Activity)"
              data={fp(touchpointsFieldData)}
              infoText="Field rep touchpoints generated by alerts vs. those acted upon, with monthly % rate."
            />
            <TouchpointsComboChart
              title="# Touchpoints Acted Upon (HO Emails)"
              data={fp(touchpointsEmailData)}
              infoText="Home Office email touchpoints generated by alerts vs. those acted upon, with monthly % rate."
            />
          </div>
        </div>

        {/* Section 2: Right HCPs, Moments, Touchpoints */}
        <SectionHeader text="Are we targeting the right HCPs at right moments with the right Touchpoints?" />

        {/* Pipeline full-width with KPI */}
        <div className="flex gap-3 mb-4 items-start">
          <div className="flex-shrink-0 w-44">
            <KpiCallout label="Total # HCPs in Pipeline" value="3,690" />
          </div>
          <div className="flex-1 min-w-0">
            <PipelineChart title="# HCPs in Pipeline" data={fp(hcpPipelineData)} height={240} />
          </div>
        </div>

        {/* Decile Pipeline Charts - 3 col */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <PipelineChart title="High Decile HCPs in Pipeline" data={fp(hcpPipelineHighDecile)} />
          <PipelineChart title="Medium Decile HCPs in Pipeline" data={fp(hcpPipelineMediumDecile)} />
          <PipelineChart title="Low Decile HCPs in Pipeline" data={fp(hcpPipelineLowDecile)} />
        </div>

        {/* HCPs by Moment full-width */}
        <div className="mb-4">
          <HcpsByMomentChart title="# HCPs by Moment" data={fp(hcpsByMomentData)} height={240} />
        </div>

        {/* Decile Moment Charts - 3 col */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <HcpsByMomentChart title="High Decile HCPs by Moment" data={fp(hcpsByMomentHighDecile)} />
          <HcpsByMomentChart title="Medium Decile HCPs by Moment" data={fp(hcpsByMomentMediumDecile)} />
          <HcpsByMomentChart title="Low Decile HCPs by Moment" data={fp(hcpsByMomentLowDecile)} />
        </div>

        {/* Journey completion by moment - full width */}
        <div className="mb-4">
          <JourneyByMomentChart timePeriod={timePeriod} />
        </div>

        <SubHeader text="# Touchpoints Generated and % Acted Upon — By Moment" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <TpByMomentChart title="TPs Generated & % Acted Upon — Moment 3" data={fp(touchpointsByMoment3)} />
          <TpByMomentChart title="TPs Generated & % Acted Upon — Moment 5" data={fp(touchpointsByMoment5)} />
          <TpByMomentChart title="TPs Generated & % Acted Upon — Moment 6" data={fp(touchpointsByMoment6)} />
        </div>

        <SubHeader text="# Touchpoints Generated and % Acted Upon — By Channel and Moment" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
          <ChannelTpByMomentChart channelLabel="Field Activity" channelKey="field" timePeriod={timePeriod} />
          <ChannelTpByMomentChart channelLabel="HO Emails" channelKey="email" timePeriod={timePeriod} />
        </div>

        {/* Section 3: Timeframes */}
        <SectionHeader text="Are touchpoints being executed & followed-up within the expected timeframes?" />

        <div className="mb-2 flex items-center gap-3">
          <p className="text-xs font-semibold text-[#1B3A6B]">
            Touchpoint Execution — Expected vs Real Time Gap Between Alert and Execution
          </p>
          <Dropdown value={timeGapMoment} onChange={setTimeGapMoment} options={momentOptions} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <TimeGapChart
            title="Time Gap Between Alert & Execution (Field Activity)"
            data={fp(timeGapFieldByMoment[timeGapMoment])}
          />
          <TimeGapChart
            title="Time Gap Between Alert & Execution (HO Emails)"
            data={fp(timeGapEmailByMoment[timeGapMoment])}
          />
        </div>

        <div className="flex gap-3 mb-5 items-start">
          <div className="flex-shrink-0 w-44">
            <KpiCallout label="Average time b/w consequent Touchpoint alerts" value="10 days" />
          </div>
          <div className="flex-1 min-w-0">
            <TimeBetweenAlertsChart data={fp(timeBetweenAlertsData)} />
          </div>
        </div>

        {/* Section 4: Acting on Alerts */}
        <SectionHeader text="Are we acting upon Omnichannel alerts effectively?" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#1B3A6B]">Follow Up TPs Acted Upon (Field Activity)</span>
              <Dropdown value={followUpMomentField} onChange={setFollowUpMomentField} options={momentOptions} />
            </div>
            <FollowUpTpsChart
              title="Follow Up TPs Acted Upon — Field Activity"
              data={fp(followUpTpsFieldByMoment[followUpMomentField])}
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#1B3A6B]">Follow Up TPs Acted Upon (HO Emails)</span>
              <Dropdown value={followUpMomentEmail} onChange={setFollowUpMomentEmail} options={momentOptions} />
            </div>
            <FollowUpTpsChart
              title="Follow Up TPs Acted Upon — HO Emails"
              data={fp(followUpTpsEmailByMoment[followUpMomentEmail])}
            />
          </div>
        </div>

        {/* Cross-Channel */}
        <div className="flex gap-3 mb-5 items-start">
          <div className="flex-shrink-0 w-44 space-y-2">
            <KpiCallout label="Cross Channel Execution Rate" value="45%" />
            <KpiCallout label="MoM Change" value="+8%" />
          </div>
          <div className="flex-1 min-w-0">
            <CrossChannelChart data={fp(crossChannelUtilizationData)} />
          </div>
        </div>

        {/* Message Engagement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          <MessageEngagementChart title="Messages Sent & Engagement Rate — Message Type 1" data={fp(messageEngagementData.type1)} />
          <MessageEngagementChart title="Messages Sent & Engagement Rate — Message Type 2" data={fp(messageEngagementData.type2)} />
          <MessageEngagementChart title="Messages Sent & Engagement Rate — Message Type 3" data={fp(messageEngagementData.type3)} />
        </div>

      </div>
    </div>
  );
}
