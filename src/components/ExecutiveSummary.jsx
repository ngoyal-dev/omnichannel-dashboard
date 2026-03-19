import React, { useState } from 'react';
import { Info, TrendingUp, ChevronDown } from 'lucide-react';
import { execSummaryData } from '../data/dummyData';

function InfoTooltip({ text }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className="text-gray-400 hover:text-[#2563EB] transition-colors"
      >
        <Info size={14} />
      </button>
      {show && (
        <div className="absolute right-0 top-5 z-50 w-48 bg-gray-800 text-white text-xs rounded shadow-lg p-2 leading-relaxed">
          {text}
        </div>
      )}
    </div>
  );
}

function KpiCard({ title, children, infoText, momGrowth }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border-l-4 border-[#2563EB] p-4 flex flex-col justify-between min-h-[120px]">
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs text-gray-500 font-medium leading-tight pr-2">{title}</p>
        <InfoTooltip text={infoText || title} />
      </div>
      <div className="flex-1">{children}</div>
      {momGrowth !== undefined && (
        <div className="mt-2 flex items-center gap-1">
          <TrendingUp size={12} className="text-green-500" />
          <span className="text-xs text-green-600 font-semibold">MoM Growth: +{momGrowth}%</span>
        </div>
      )}
    </div>
  );
}

function OmniNonOmniCard({ title, omni, nonOmni, momGrowth, infoText }) {
  return (
    <KpiCard title={title} infoText={infoText} momGrowth={momGrowth}>
      <div className="flex gap-4 mt-1">
        <div>
          <span className="text-xs text-[#0891B2] font-semibold uppercase">Omni</span>
          <div className="text-2xl font-bold text-[#1B3A6B]">{omni}</div>
        </div>
        <div className="w-px bg-gray-200" />
        <div>
          <span className="text-xs text-gray-400 font-semibold uppercase">Non-Omni</span>
          <div className="text-2xl font-bold text-gray-500">{nonOmni}</div>
        </div>
      </div>
    </KpiCard>
  );
}

export default function ExecutiveSummary({ timePeriod = 'Monthly', onTimePeriodChange, startDate = { month: 1, year: 2026 }, onStartDateChange }) {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#1B3A6B]">Executive Summary</h2>
          <p className="text-xs text-gray-500">Key Performance Indicators &mdash; Nexaflor Launch Program</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium">Time Period:</span>
          <div className="relative">
            <select
              value={timePeriod}
              onChange={(e) => onTimePeriodChange(e.target.value)}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm bg-white text-[#1B3A6B] font-semibold appearance-none pr-8 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Quarterly</option>
            </select>
            <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-[#1B3A6B] pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto">

        {/* Section: Enablement & Execution */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-8 bg-[#2563EB] rounded-full flex-shrink-0" />
            <h3 className="text-xl font-bold text-[#1B3A6B] italic">Enablement &amp; Execution</h3>
            <div className="flex-1 h-px bg-blue-100" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* KPI 1 */}
            <KpiCard
              title="# HCPs Initiating Omni Journey"
              infoText="Total number of HCPs who have entered the omnichannel journey within the selected time period."
              momGrowth={execSummaryData.hcpsInitiatingJourney.momGrowth}
            >
              <div className="text-3xl font-bold text-[#1B3A6B]">
                {execSummaryData.hcpsInitiatingJourney.value.toLocaleString()}
              </div>
            </KpiCard>

            {/* KPI 2 */}
            <KpiCard
              title="% HCPs Completing Omni Journeys"
              infoText="Percentage of HCPs who have completed all required touchpoints in their assigned omnichannel journey."
              momGrowth={execSummaryData.hcpsCompletingJourney.momGrowth}
            >
              <div className="text-3xl font-bold text-[#1B3A6B]">
                {execSummaryData.hcpsCompletingJourney.value}
              </div>
            </KpiCard>

            {/* KPI 3 */}
            <KpiCard
              title="% Omni Alerts Acted Upon"
              infoText="Percentage of system-generated omnichannel alerts that were acted upon by Marketing and Field teams."
              momGrowth={execSummaryData.omniAlertsActedUpon.momGrowth}
            >
              <div className="flex gap-4 mt-1">
                <div>
                  <span className="text-xs text-[#0891B2] font-semibold uppercase">Marketing</span>
                  <div className="text-2xl font-bold text-[#1B3A6B]">{execSummaryData.omniAlertsActedUpon.marketing}</div>
                </div>
                <div className="w-px bg-gray-200" />
                <div>
                  <span className="text-xs text-gray-400 font-semibold uppercase">Field</span>
                  <div className="text-2xl font-bold text-gray-500">{execSummaryData.omniAlertsActedUpon.field}</div>
                </div>
              </div>
            </KpiCard>
          </div>
        </div>

        {/* Section: Customer Experience */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1.5 h-8 bg-[#0891B2] rounded-full flex-shrink-0" />
            <h3 className="text-xl font-bold text-[#1B3A6B] italic">Customer Experience</h3>
            <div className="flex-1 h-px bg-blue-100" />
          </div>
          <p className="text-xs text-gray-400 italic text-right mb-3">
            The MoM growth shown below refers specifically to Omni metrics
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <OmniNonOmniCard
              title="% HCPs with Positive NPS"
              omni={execSummaryData.hcpsPositiveNPS.omni}
              nonOmni={execSummaryData.hcpsPositiveNPS.nonOmni}
              momGrowth={execSummaryData.hcpsPositiveNPS.momGrowth}
              infoText="Percentage of HCPs who gave a promoter score (9-10) in the most recent NPS survey."
            />
            <OmniNonOmniCard
              title="% HCPs Engaged"
              omni={execSummaryData.hcpsEngaged.omni}
              nonOmni={execSummaryData.hcpsEngaged.nonOmni}
              momGrowth={execSummaryData.hcpsEngaged.momGrowth}
              infoText="Percentage of HCPs who had at least one meaningful interaction (call, email open, event) in the period."
            />
            <OmniNonOmniCard
              title="Email Click-Through %"
              omni={execSummaryData.emailClickThrough.omni}
              nonOmni={execSummaryData.emailClickThrough.nonOmni}
              momGrowth={execSummaryData.emailClickThrough.momGrowth}
              infoText="Percentage of HOs email recipients who clicked at least one link within the email."
            />
          </div>
        </div>

        {/* Section: Business Impact */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1.5 h-8 bg-[#1E40AF] rounded-full flex-shrink-0" />
            <h3 className="text-xl font-bold text-[#1B3A6B] italic">Business Impact</h3>
            <div className="flex-1 h-px bg-blue-100" />
          </div>
          <p className="text-xs text-gray-400 italic text-right mb-3">
            The MoM growth shown below refers specifically to Omni metrics
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <OmniNonOmniCard
              title="% HCPs Becoming Trialists"
              omni={execSummaryData.hcpsBecomingTrialists.omni}
              nonOmni={execSummaryData.hcpsBecomingTrialists.nonOmni}
              momGrowth={execSummaryData.hcpsBecomingTrialists.momGrowth}
              infoText="Percentage of targeted HCPs who wrote their first prescription for Nexaflor within the measurement window."
            />
            <OmniNonOmniCard
              title="% Increase in TRx Post First Rx"
              omni={execSummaryData.increaseTRxPostFirstRx.omni}
              nonOmni={execSummaryData.increaseTRxPostFirstRx.nonOmni}
              momGrowth={execSummaryData.increaseTRxPostFirstRx.momGrowth}
              infoText="Average percentage increase in total prescriptions written by HCPs after their first Nexaflor prescription."
            />
            <KpiCard
              title="# New Prescribing HCPs"
              infoText="Count of HCPs who wrote their first Nexaflor prescription in the selected time period."
              momGrowth={execSummaryData.newPrescribingHCPs.momGrowth}
            >
              <div className="flex gap-4 mt-1">
                <div>
                  <span className="text-xs text-[#0891B2] font-semibold uppercase">Omni</span>
                  <div className="text-2xl font-bold text-[#1B3A6B]">{execSummaryData.newPrescribingHCPs.omni.toLocaleString()}</div>
                </div>
                <div className="w-px bg-gray-200" />
                <div>
                  <span className="text-xs text-gray-400 font-semibold uppercase">Non-Omni</span>
                  <div className="text-2xl font-bold text-gray-500">{execSummaryData.newPrescribingHCPs.nonOmni.toLocaleString()}</div>
                </div>
              </div>
            </KpiCard>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-4 bg-[#EFF6FF] rounded-lg p-3 border border-blue-100">
          <p className="text-xs text-[#1B3A6B]">
            <strong>Note:</strong> All KPIs above represent Launch-to-Date (LTD) figures unless a different time period is selected.
            Omni cohort is defined as HCPs who received coordinated multi-channel outreach in the measurement period.
          </p>
        </div>
      </div>
    </div>
  );
}
