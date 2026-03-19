export const months = ['Jan\'26', 'Feb\'26', 'Mar\'26', 'Apr\'26', 'May\'26', 'Jun\'26'];

// Executive Summary KPIs
export const execSummaryData = {
  hcpsInitiatingJourney: { value: 10000, momGrowth: 10 },
  hcpsCompletingJourney: { value: '50%', momGrowth: 5 },
  omniAlertsActedUpon: { marketing: '80%', field: '60%', momGrowth: 5 },
  hcpsPositiveNPS: { omni: '80%', nonOmni: '72%', momGrowth: 15 },
  hcpsEngaged: { omni: '65%', nonOmni: '55%', momGrowth: 15 },
  emailClickThrough: { omni: '25%', nonOmni: '15%', momGrowth: 15 },
  hcpsBecomingTrialists: { omni: '35%', nonOmni: '20%', momGrowth: 15 },
  increaseTRxPostFirstRx: { omni: '30%', nonOmni: '25%', momGrowth: 15 },
  newPrescribingHCPs: { omni: 500, nonOmni: 200, momGrowth: 15 },
};

// Enablement & Execution data
export const hcpJourneyData = [
  { month: 'Jan\'26', initiating: 5900, completing: 25 },
  { month: 'Feb\'26', initiating: 3200, completing: 25 },
  { month: 'Mar\'26', initiating: 4000, completing: 25 },
  { month: 'Apr\'26', initiating: 5900, completing: 25 },
  { month: 'May\'26', initiating: 3200, completing: 25 },
  { month: 'Jun\'26', initiating: 4000, completing: 25 },
];

export const touchpointsFieldData = [
  { month: 'Jan\'26', tpActed: 2000, tpGenerated: 3900, pctActed: 51 },
  { month: 'Feb\'26', tpActed: 1100, tpGenerated: 2100, pctActed: 52 },
  { month: 'Mar\'26', tpActed: 1300, tpGenerated: 2600, pctActed: 50 },
  { month: 'Apr\'26', tpActed: 2000, tpGenerated: 3900, pctActed: 51 },
  { month: 'May\'26', tpActed: 1100, tpGenerated: 2100, pctActed: 52 },
  { month: 'Jun\'26', tpActed: 1300, tpGenerated: 2600, pctActed: 50 },
];

export const touchpointsEmailData = [
  { month: 'Jan\'26', tpActed: 2000, tpGenerated: 3900, pctActed: 51 },
  { month: 'Feb\'26', tpActed: 1100, tpGenerated: 2100, pctActed: 52 },
  { month: 'Mar\'26', tpActed: 1300, tpGenerated: 2600, pctActed: 50 },
  { month: 'Apr\'26', tpActed: 2000, tpGenerated: 3900, pctActed: 51 },
  { month: 'May\'26', tpActed: 1100, tpGenerated: 2100, pctActed: 52 },
  { month: 'Jun\'26', tpActed: 1300, tpGenerated: 2600, pctActed: 50 },
];

export const hcpPipelineData = [
  { month: 'Jan\'26', continuing: 3000, momentChanging: 700, newHCPs: 2600, total: 6400 },
  { month: 'Feb\'26', continuing: 2800, momentChanging: 600, newHCPs: 2400, total: 7100 },
  { month: 'Mar\'26', continuing: 3300, momentChanging: 700, newHCPs: 2900, total: 5900 },
  { month: 'Apr\'26', continuing: 3300, momentChanging: 700, newHCPs: 3000, total: 7000 },
  { month: 'May\'26', continuing: 3200, momentChanging: 700, newHCPs: 2800, total: 6700 },
  { month: 'Jun\'26', continuing: 3400, momentChanging: 700, newHCPs: 3000, total: 7000 },
];

export const hcpPipelineHighDecile = [
  { month: 'Jan\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1100 },
  { month: 'Feb\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1000 },
  { month: 'Mar\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'Apr\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1000 },
  { month: 'May\'26', continuing: 500, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'Jun\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'Jul\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1100 },
];

export const hcpPipelineMediumDecile = [
  { month: 'Jan\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1100 },
  { month: 'Feb\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1200 },
  { month: 'Mar\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1000 },
  { month: 'Apr\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'May\'26', continuing: 500, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'Jun\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1100 },
];

export const hcpPipelineLowDecile = [
  { month: 'Jan\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1100 },
  { month: 'Feb\'26', continuing: 500, momentChanging: 100, newHCPs: 400, total: 1200 },
  { month: 'Mar\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1000 },
  { month: 'Apr\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'May\'26', continuing: 500, momentChanging: 100, newHCPs: 500, total: 1200 },
  { month: 'Jun\'26', continuing: 600, momentChanging: 100, newHCPs: 500, total: 1100 },
];

export const hcpsByMomentData = [
  { month: 'Jan\'26', moment3: 900, moment5: 900, moment6: 900 },
  { month: 'Feb\'26', moment3: 900, moment5: 900, moment6: 900 },
  { month: 'Mar\'26', moment3: 1100, moment5: 1100, moment6: 1100 },
  { month: 'Apr\'26', moment3: 900, moment5: 900, moment6: 900 },
  { month: 'May\'26', moment3: 1100, moment5: 1100, moment6: 1100 },
  { month: 'Jun\'26', moment3: 1100, moment5: 1100, moment6: 1100 },
];

export const hcpsByMomentHighDecile = [
  { month: 'Jan\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Feb\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Mar\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Apr\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'May\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Jun\'26', moment3: 400, moment5: 400, moment6: 400 },
];

export const hcpsByMomentMediumDecile = [
  { month: 'Jan\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Feb\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Mar\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Apr\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'May\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Jun\'26', moment3: 400, moment5: 400, moment6: 400 },
];

export const hcpsByMomentLowDecile = [
  { month: 'Jan\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Feb\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'Mar\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Apr\'26', moment3: 300, moment5: 300, moment6: 300 },
  { month: 'May\'26', moment3: 400, moment5: 400, moment6: 400 },
  { month: 'Jun\'26', moment3: 400, moment5: 400, moment6: 400 },
];

export const hcpJourneyByMomentData = {
  all: [
    { month: 'Jan\'26', completing: 700, starting: 2700, pctCompletion: 25 },
    { month: 'Feb\'26', completing: 700, starting: 2700, pctCompletion: 25 },
    { month: 'Mar\'26', completing: 800, starting: 3300, pctCompletion: 25 },
    { month: 'Apr\'26', completing: 700, starting: 2800, pctCompletion: 25 },
    { month: 'May\'26', completing: 800, starting: 3200, pctCompletion: 25 },
    { month: 'Jun\'26', completing: 800, starting: 3300, pctCompletion: 25 },
  ],
  moment3: [
    { month: 'Jan\'26', completing: 250, starting: 900, pctCompletion: 28 },
    { month: 'Feb\'26', completing: 230, starting: 880, pctCompletion: 26 },
    { month: 'Mar\'26', completing: 280, starting: 1100, pctCompletion: 25 },
    { month: 'Apr\'26', completing: 240, starting: 950, pctCompletion: 25 },
    { month: 'May\'26', completing: 270, starting: 1050, pctCompletion: 26 },
    { month: 'Jun\'26', completing: 280, starting: 1100, pctCompletion: 25 },
  ],
  moment5: [
    { month: 'Jan\'26', completing: 230, starting: 900, pctCompletion: 26 },
    { month: 'Feb\'26', completing: 240, starting: 900, pctCompletion: 27 },
    { month: 'Mar\'26', completing: 260, starting: 1100, pctCompletion: 24 },
    { month: 'Apr\'26', completing: 220, starting: 900, pctCompletion: 24 },
    { month: 'May\'26', completing: 270, starting: 1100, pctCompletion: 25 },
    { month: 'Jun\'26', completing: 260, starting: 1100, pctCompletion: 24 },
  ],
  moment6: [
    { month: 'Jan\'26', completing: 220, starting: 900, pctCompletion: 24 },
    { month: 'Feb\'26', completing: 230, starting: 920, pctCompletion: 25 },
    { month: 'Mar\'26', completing: 260, starting: 1100, pctCompletion: 24 },
    { month: 'Apr\'26', completing: 240, starting: 950, pctCompletion: 25 },
    { month: 'May\'26', completing: 260, starting: 1050, pctCompletion: 25 },
    { month: 'Jun\'26', completing: 260, starting: 1100, pctCompletion: 24 },
  ],
};

export const touchpointsByMoment3 = [
  { month: 'Jan\'26', tpActed: 3900, tpGenerated: 7800, pctActed: 50 },
  { month: 'Feb\'26', tpActed: 2100, tpGenerated: 4200, pctActed: 50 },
  { month: 'Mar\'26', tpActed: 2600, tpGenerated: 5200, pctActed: 50 },
  { month: 'Apr\'26', tpActed: 3900, tpGenerated: 7800, pctActed: 50 },
  { month: 'May\'26', tpActed: 2100, tpGenerated: 4200, pctActed: 50 },
  { month: 'Jun\'26', tpActed: 2600, tpGenerated: 5200, pctActed: 50 },
];

export const touchpointsByMoment5 = [
  { month: 'Jan\'26', tpActed: 3500, tpGenerated: 7000, pctActed: 50 },
  { month: 'Feb\'26', tpActed: 1900, tpGenerated: 3800, pctActed: 50 },
  { month: 'Mar\'26', tpActed: 2400, tpGenerated: 4800, pctActed: 50 },
  { month: 'Apr\'26', tpActed: 3500, tpGenerated: 7000, pctActed: 50 },
  { month: 'May\'26', tpActed: 1900, tpGenerated: 3800, pctActed: 50 },
  { month: 'Jun\'26', tpActed: 2400, tpGenerated: 4800, pctActed: 50 },
];

export const touchpointsByMoment6 = [
  { month: 'Jan\'26', tpActed: 3200, tpGenerated: 6400, pctActed: 50 },
  { month: 'Feb\'26', tpActed: 1800, tpGenerated: 3600, pctActed: 50 },
  { month: 'Mar\'26', tpActed: 2200, tpGenerated: 4400, pctActed: 50 },
  { month: 'Apr\'26', tpActed: 3200, tpGenerated: 6400, pctActed: 50 },
  { month: 'May\'26', tpActed: 1800, tpGenerated: 3600, pctActed: 50 },
  { month: 'Jun\'26', tpActed: 2200, tpGenerated: 4400, pctActed: 50 },
];

export const touchpointsChannelByMoment = {
  moment3: {
    field: touchpointsByMoment3,
    email: touchpointsByMoment3.map(d => ({ ...d, tpActed: Math.round(d.tpActed * 0.9), tpGenerated: Math.round(d.tpGenerated * 0.85) })),
  },
  moment5: {
    field: touchpointsByMoment5,
    email: touchpointsByMoment5.map(d => ({ ...d, tpActed: Math.round(d.tpActed * 0.85), tpGenerated: Math.round(d.tpGenerated * 0.8) })),
  },
  moment6: {
    field: touchpointsByMoment6,
    email: touchpointsByMoment6.map(d => ({ ...d, tpActed: Math.round(d.tpActed * 0.88), tpGenerated: Math.round(d.tpGenerated * 0.82) })),
  },
};

export const timeGapFieldData = [
  { month: 'Jan\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 11, benchmark: 7 },
  { month: 'Feb\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 9, benchmark: 7 },
  { month: 'Mar\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 15, benchmark: 7 },
  { month: 'Apr\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 10, benchmark: 7 },
  { month: 'May\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 12, benchmark: 7 },
  { month: 'Jun\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 7, benchmark: 7 },
];

export const timeGapEmailData = [
  { month: 'Jan\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 7, benchmark: 7 },
  { month: 'Feb\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 7, benchmark: 7 },
  { month: 'Mar\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 7, benchmark: 7 },
  { month: 'Apr\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 11, benchmark: 7 },
  { month: 'May\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 9, benchmark: 7 },
  { month: 'Jun\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 15, benchmark: 7 },
];

export const timeBetweenAlertsData = [
  { month: 'Jan\'26', d02: 3700, d35: 3700, d610: 5500, d10plus: 5500, median: 9 },
  { month: 'Feb\'26', d02: 2800, d35: 2800, d610: 4200, d10plus: 4200, median: 8 },
  { month: 'Mar\'26', d02: 2200, d35: 2200, d610: 3300, d10plus: 3300, median: 13 },
  { month: 'Apr\'26', d02: 3500, d35: 3500, d610: 5200, d10plus: 5200, median: 6 },
  { month: 'May\'26', d02: 3900, d35: 3900, d610: 5900, d10plus: 5900, median: 8 },
  { month: 'Jun\'26', d02: 3500, d35: 3500, d610: 5200, d10plus: 5200, median: 10 },
];

export const followUpTpsFieldData = [
  { month: 'Jan\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
  { month: 'Feb\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
  { month: 'Mar\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
  { month: 'Apr\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
  { month: 'May\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
  { month: 'Jun\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
];

export const followUpTpsEmailData = [
  { month: 'Jan\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
  { month: 'Feb\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
  { month: 'Mar\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
  { month: 'Apr\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
  { month: 'May\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
  { month: 'Jun\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
];

export const crossChannelUtilizationData = [
  { month: 'Jan\'26', actedTP: 700, transitionedTP: 2300, pctActed: 30 },
  { month: 'Feb\'26', actedTP: 500, transitionedTP: 1000, pctActed: 32 },
  { month: 'Mar\'26', actedTP: 300, transitionedTP: 1000, pctActed: 53 },
  { month: 'Apr\'26', actedTP: 700, transitionedTP: 2300, pctActed: 30 },
  { month: 'May\'26', actedTP: 500, transitionedTP: 1000, pctActed: 53 },
  { month: 'Jun\'26', actedTP: 300, transitionedTP: 1000, pctActed: 32 },
];

export const messageEngagementData = {
  type1: [
    { month: 'Jan\'26', messages: 1300, engagementRate: 41 },
    { month: 'Feb\'26', messages: 1400, engagementRate: 47 },
    { month: 'Mar\'26', messages: 1300, engagementRate: 70 },
    { month: 'Apr\'26', messages: 1300, engagementRate: 70 },
    { month: 'May\'26', messages: 1400, engagementRate: 57 },
    { month: 'Jun\'26', messages: 1300, engagementRate: 69 },
  ],
  type2: [
    { month: 'Jan\'26', messages: 1200, engagementRate: 38 },
    { month: 'Feb\'26', messages: 1350, engagementRate: 44 },
    { month: 'Mar\'26', messages: 1250, engagementRate: 65 },
    { month: 'Apr\'26', messages: 1300, engagementRate: 68 },
    { month: 'May\'26', messages: 1380, engagementRate: 55 },
    { month: 'Jun\'26', messages: 1280, engagementRate: 67 },
  ],
  type3: [
    { month: 'Jan\'26', messages: 1100, engagementRate: 35 },
    { month: 'Feb\'26', messages: 1300, engagementRate: 42 },
    { month: 'Mar\'26', messages: 1200, engagementRate: 62 },
    { month: 'Apr\'26', messages: 1250, engagementRate: 66 },
    { month: 'May\'26', messages: 1320, engagementRate: 53 },
    { month: 'Jun\'26', messages: 1220, engagementRate: 64 },
  ],
};

// Moment-specific time gap data for Field Activity
export const timeGapFieldByMoment = {
  all: [
    { month: 'Jan\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 11, benchmark: 7 },
    { month: 'Feb\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 9, benchmark: 7 },
    { month: 'Mar\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 15, benchmark: 7 },
    { month: 'Apr\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 10, benchmark: 7 },
    { month: 'May\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 12, benchmark: 7 },
    { month: 'Jun\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 7, benchmark: 7 },
  ],
  moment3: [
    { month: 'Jan\'26', d02: 700, d35: 650, d610: 600, d10plus: 1200, median: 12, benchmark: 7 },
    { month: 'Feb\'26', d02: 380, d35: 360, d610: 340, d10plus: 700, median: 10, benchmark: 7 },
    { month: 'Mar\'26', d02: 450, d35: 420, d610: 400, d10plus: 850, median: 16, benchmark: 7 },
    { month: 'Apr\'26', d02: 700, d35: 650, d610: 600, d10plus: 1200, median: 11, benchmark: 7 },
    { month: 'May\'26', d02: 380, d35: 360, d610: 340, d10plus: 700, median: 13, benchmark: 7 },
    { month: 'Jun\'26', d02: 450, d35: 420, d610: 400, d10plus: 850, median: 8, benchmark: 7 },
  ],
  moment5: [
    { month: 'Jan\'26', d02: 650, d35: 700, d610: 700, d10plus: 1350, median: 10, benchmark: 7 },
    { month: 'Feb\'26', d02: 350, d35: 380, d610: 380, d10plus: 740, median: 8, benchmark: 7 },
    { month: 'Mar\'26', d02: 420, d35: 450, d610: 450, d10plus: 880, median: 14, benchmark: 7 },
    { month: 'Apr\'26', d02: 650, d35: 700, d610: 700, d10plus: 1350, median: 9, benchmark: 7 },
    { month: 'May\'26', d02: 350, d35: 380, d610: 380, d10plus: 740, median: 11, benchmark: 7 },
    { month: 'Jun\'26', d02: 420, d35: 450, d610: 450, d10plus: 880, median: 7, benchmark: 7 },
  ],
  moment6: [
    { month: 'Jan\'26', d02: 650, d35: 650, d610: 700, d10plus: 1350, median: 11, benchmark: 7 },
    { month: 'Feb\'26', d02: 370, d35: 360, d610: 380, d10plus: 660, median: 9, benchmark: 7 },
    { month: 'Mar\'26', d02: 430, d35: 430, d610: 450, d10plus: 870, median: 15, benchmark: 7 },
    { month: 'Apr\'26', d02: 650, d35: 650, d610: 700, d10plus: 1350, median: 10, benchmark: 7 },
    { month: 'May\'26', d02: 370, d35: 360, d610: 380, d10plus: 660, median: 12, benchmark: 7 },
    { month: 'Jun\'26', d02: 430, d35: 430, d610: 450, d10plus: 870, median: 6, benchmark: 7 },
  ],
};

// Moment-specific time gap data for HO Emails
export const timeGapEmailByMoment = {
  all: [
    { month: 'Jan\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 7, benchmark: 7 },
    { month: 'Feb\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 7, benchmark: 7 },
    { month: 'Mar\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 7, benchmark: 7 },
    { month: 'Apr\'26', d02: 2000, d35: 2000, d610: 2000, d10plus: 3900, median: 11, benchmark: 7 },
    { month: 'May\'26', d02: 1100, d35: 1100, d610: 1100, d10plus: 2100, median: 9, benchmark: 7 },
    { month: 'Jun\'26', d02: 1300, d35: 1300, d610: 1300, d10plus: 2600, median: 15, benchmark: 7 },
  ],
  moment3: [
    { month: 'Jan\'26', d02: 700, d35: 680, d610: 620, d10plus: 1300, median: 7, benchmark: 7 },
    { month: 'Feb\'26', d02: 380, d35: 370, d610: 340, d10plus: 710, median: 7, benchmark: 7 },
    { month: 'Mar\'26', d02: 450, d35: 440, d610: 410, d10plus: 860, median: 7, benchmark: 7 },
    { month: 'Apr\'26', d02: 700, d35: 680, d610: 620, d10plus: 1300, median: 12, benchmark: 7 },
    { month: 'May\'26', d02: 380, d35: 370, d610: 340, d10plus: 710, median: 10, benchmark: 7 },
    { month: 'Jun\'26', d02: 450, d35: 440, d610: 410, d10plus: 860, median: 16, benchmark: 7 },
  ],
  moment5: [
    { month: 'Jan\'26', d02: 680, d35: 680, d610: 700, d10plus: 1300, median: 7, benchmark: 7 },
    { month: 'Feb\'26', d02: 370, d35: 370, d610: 380, d10plus: 710, median: 7, benchmark: 7 },
    { month: 'Mar\'26', d02: 440, d35: 440, d610: 450, d10plus: 870, median: 7, benchmark: 7 },
    { month: 'Apr\'26', d02: 680, d35: 680, d610: 700, d10plus: 1300, median: 10, benchmark: 7 },
    { month: 'May\'26', d02: 370, d35: 370, d610: 380, d10plus: 710, median: 8, benchmark: 7 },
    { month: 'Jun\'26', d02: 440, d35: 440, d610: 450, d10plus: 870, median: 14, benchmark: 7 },
  ],
  moment6: [
    { month: 'Jan\'26', d02: 620, d35: 640, d610: 680, d10plus: 1300, median: 7, benchmark: 7 },
    { month: 'Feb\'26', d02: 350, d35: 360, d610: 380, d10plus: 680, median: 7, benchmark: 7 },
    { month: 'Mar\'26', d02: 410, d35: 420, d610: 440, d10plus: 870, median: 7, benchmark: 7 },
    { month: 'Apr\'26', d02: 620, d35: 640, d610: 680, d10plus: 1300, median: 9, benchmark: 7 },
    { month: 'May\'26', d02: 350, d35: 360, d610: 380, d10plus: 680, median: 9, benchmark: 7 },
    { month: 'Jun\'26', d02: 410, d35: 420, d610: 440, d10plus: 870, median: 15, benchmark: 7 },
  ],
};

// Moment-specific follow-up TPs for Field Activity
export const followUpTpsFieldByMoment = {
  all: [
    { month: 'Jan\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
    { month: 'Feb\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
    { month: 'Apr\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
    { month: 'May\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
  ],
  moment3: [
    { month: 'Jan\'26', tpsGenerated: 3800, tpsActed: 2700, pctActed: 71 },
    { month: 'Feb\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
    { month: 'Apr\'26', tpsGenerated: 3800, tpsActed: 2700, pctActed: 71 },
    { month: 'May\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
  ],
  moment5: [
    { month: 'Jan\'26', tpsGenerated: 3700, tpsActed: 2600, pctActed: 70 },
    { month: 'Feb\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
    { month: 'Apr\'26', tpsGenerated: 3700, tpsActed: 2600, pctActed: 70 },
    { month: 'May\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
  ],
  moment6: [
    { month: 'Jan\'26', tpsGenerated: 3500, tpsActed: 2400, pctActed: 69 },
    { month: 'Feb\'26', tpsGenerated: 3000, tpsActed: 2100, pctActed: 70 },
    { month: 'Mar\'26', tpsGenerated: 1500, tpsActed: 1100, pctActed: 73 },
    { month: 'Apr\'26', tpsGenerated: 3500, tpsActed: 2400, pctActed: 69 },
    { month: 'May\'26', tpsGenerated: 3000, tpsActed: 2100, pctActed: 70 },
    { month: 'Jun\'26', tpsGenerated: 1500, tpsActed: 1100, pctActed: 73 },
  ],
};

// Moment-specific follow-up TPs for HO Emails
export const followUpTpsEmailByMoment = {
  all: [
    { month: 'Jan\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
    { month: 'Feb\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
    { month: 'Apr\'26', tpsGenerated: 11000, tpsActed: 7700, pctActed: 70 },
    { month: 'May\'26', tpsGenerated: 9200, tpsActed: 6500, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 4700, tpsActed: 3300, pctActed: 70 },
  ],
  moment3: [
    { month: 'Jan\'26', tpsGenerated: 3700, tpsActed: 2600, pctActed: 70 },
    { month: 'Feb\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
    { month: 'Apr\'26', tpsGenerated: 3700, tpsActed: 2600, pctActed: 70 },
    { month: 'May\'26', tpsGenerated: 3100, tpsActed: 2200, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 1600, tpsActed: 1100, pctActed: 69 },
  ],
  moment5: [
    { month: 'Jan\'26', tpsGenerated: 3600, tpsActed: 2550, pctActed: 71 },
    { month: 'Feb\'26', tpsGenerated: 3050, tpsActed: 2150, pctActed: 70 },
    { month: 'Mar\'26', tpsGenerated: 1550, tpsActed: 1080, pctActed: 70 },
    { month: 'Apr\'26', tpsGenerated: 3600, tpsActed: 2550, pctActed: 71 },
    { month: 'May\'26', tpsGenerated: 3050, tpsActed: 2150, pctActed: 70 },
    { month: 'Jun\'26', tpsGenerated: 1550, tpsActed: 1080, pctActed: 70 },
  ],
  moment6: [
    { month: 'Jan\'26', tpsGenerated: 3700, tpsActed: 2550, pctActed: 69 },
    { month: 'Feb\'26', tpsGenerated: 3050, tpsActed: 2150, pctActed: 71 },
    { month: 'Mar\'26', tpsGenerated: 1550, tpsActed: 1120, pctActed: 72 },
    { month: 'Apr\'26', tpsGenerated: 3700, tpsActed: 2550, pctActed: 69 },
    { month: 'May\'26', tpsGenerated: 3050, tpsActed: 2150, pctActed: 71 },
    { month: 'Jun\'26', tpsGenerated: 1550, tpsActed: 1120, pctActed: 72 },
  ],
};

// ─── Time Period Utility ──────────────────────────────────────────────────────

// Fields that should be AVERAGED (not summed) when aggregating to quarterly
const AVG_FIELDS = new Set([
  'completing','pctActed','pctProductive','omniOpenRate','nonOmniOpenRate',
  'omniCTR','nonOmniCTR','pctDiff','pctConversion','pctRetention','pctInfluenced',
  'pctCompletion','engagementRate','median','benchmark','avg','threshold',
  'medianDays','nonOmniAvg','omniAvg','nonOmni','omni','omniPct','nonOmniPct',
  'engaged','unengaged','trialistPct',
]);

function isAvgField(key) {
  if (AVG_FIELDS.has(key)) return true;
  const lower = key.toLowerCase();
  return lower.includes('pct') || lower.includes('rate') || lower.includes('median') ||
         lower.includes('avg') || lower.includes('benchmark') || lower.includes('threshold');
}

function aggregateGroup(items, label) {
  const result = { month: label };
  const numericKeys = Object.keys(items[0]).filter(k =>
    k !== 'month' && k !== 'wave' && k !== 'quarter' && k !== 'period' && k !== 'group' &&
    typeof items[0][k] === 'number'
  );
  numericKeys.forEach(key => {
    const vals = items.map(d => d[key]);
    result[key] = isAvgField(key)
      ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
      : vals.reduce((a, b) => a + b, 0);
  });
  // preserve non-numeric, non-month keys
  Object.keys(items[0]).forEach(k => {
    if (!(k in result) && k !== 'month') result[k] = items[0][k];
  });
  return result;
}

/**
 * Transform monthly data for the selected time period.
 * Monthly → returns data as-is
 * Quarterly → aggregates into Q1'26 / Q2'26
 * Weekly → returns 4 synthetic weekly points derived from last 2 months
 */
export function filterByPeriod(data, period) {
  if (!data || data.length === 0) return data;
  if (period === 'Monthly') return data;

  if (period === 'Quarterly') {
    const groups = [
      { label: "Q1'26", items: data.slice(0, 3).filter(Boolean) },
      { label: "Q2'26", items: data.slice(3, 6).filter(Boolean) },
    ].filter(g => g.items.length > 0);
    return groups.map(({ label, items }) => aggregateGroup(items, label));
  }

  if (period === 'Weekly') {
    // Take last 2 months and split into 4 weeks with slight variation
    const base = data.length >= 2 ? data.slice(-2) : data.slice(-1);
    return [0, 1, 2, 3].map(i => {
      const src = base[Math.floor(i / 2)];
      const result = { month: `Wk ${i + 1}` };
      Object.keys(src).forEach(k => {
        if (k === 'month') return;
        if (typeof src[k] === 'number') {
          // deterministic variation using sine
          const factor = 1 + Math.sin(i * 1.7 + k.charCodeAt(0) * 0.05) * 0.07;
          result[k] = isAvgField(k)
            ? Math.round(src[k] * factor)
            : Math.round(src[k] * factor);
        } else {
          result[k] = src[k];
        }
      });
      return result;
    });
  }

  return data;
}

// ─── From-Date Filter Utility ─────────────────────────────────────────────────
const MONTH_IDX = { Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12 };

/**
 * Filters monthly data to only include rows on or after startDate.
 * startDate = { month: 1-12, year: e.g. 2026 }
 * Rows whose 'month' key doesn't match the "Mon'YY" pattern are passed through unchanged.
 */
export function filterFromDate(data, startDate) {
  if (!data || data.length === 0) return data;
  if (!startDate) return data;
  const { month: sm, year: sy } = startDate;
  return data.filter(row => {
    if (!row.month) return true;
    const m = row.month.match(/^([A-Za-z]+)'(\d{2})$/);
    if (!m) return true; // wave, quarter, week labels — keep as-is
    const rowMonth = MONTH_IDX[m[1]] ?? 1;
    const rowYear  = 2000 + parseInt(m[2], 10);
    return (rowYear > sy) || (rowYear === sy && rowMonth >= sm);
  });
}
