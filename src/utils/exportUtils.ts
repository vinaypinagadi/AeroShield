/**
 * Export Utility Engine
 * Generates formatted Markdown reports and structured JSON for noticeboards and clinical records.
 */
import { CompleteSmogPlan } from '../types/smog';

/**
 * Generates a comprehensive, human-readable Markdown report from a CompleteSmogPlan
 */
export function generateMarkdownReport(plan: CompleteSmogPlan): string {
  const dateStr = new Date(plan.timestamp).toLocaleString();
  const sourceStr = plan.source === 'ai_generated'
    ? 'Google Gemini 2.5 Flash Structured Inference'
    : 'Verified Clinical Presets';

  return `# AeroShield Severe Winter Smog & Urban Air Pollution Mitigation Plan
**Target City / Region:** ${plan.context.cityName}  
**Persona:** ${plan.context.persona}  
**Ambient AQI:** ${plan.context.currentAQI} | **Calculated Exposure Score:** ${plan.deterministicAnalysis.exposureScore}/100 (${plan.deterministicAnalysis.vulnerabilityLevel})  
**Inhaled PM2.5 Dose:** ${plan.deterministicAnalysis.estimatedPm25InhaledMicrogramsPerDay} µg/day (${plan.deterministicAnalysis.baselineComparisonMultiple}x WHO Limit)  
**Optimal Ventilation Window:** ${plan.routine.optimalOutdoorWindow}  
**Plan Generation Timestamp:** ${dateStr}  
**Generation Source:** ${sourceStr}

---

## 1. Low-Emission Daily Routine (Module B)
**Key Health Benefit:** ${plan.routine.keyHealthBenefit}  
**Overall Exposure Inhalation Drop:** -${plan.routine.overallExposureReductionPct}%

| Time Block | Category | High-Exposure Habit | Optimized Routine | Inhalation Reduction |
| :--- | :--- | :--- | :--- | :--- |
${plan.routine.dailySchedule
  .map(
    (item) =>
      `| ${item.timeBlock} | ${item.category} | ${item.originalActivity} | ${item.optimizedActivity} | -${item.exposureReductionPct}% |`
  )
  .join('\n')}

---

## 2. Indoor Air Quality (IAQ) & DIY Mitigation Hacks (Module C)
### DIY Air Purifiers
${plan.iaq.diyHacks
  .map(
    (h) => `### ${h.title} (${h.difficulty} | Cost: ${h.estimatedCost} | Efficiency: ${h.pmReductionEfficiencyPct}% CADR)
- **Build Time:** ${h.buildTimeMinutes} minutes
- **Materials:** ${h.materials.join(', ')}
- **Assembly Steps:**
${h.steps.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}
- **Scientific Rationale:** ${h.scientificRationale}
`
  )
  .join('\n')}

### Room-By-Room IAQ Assessment
${plan.iaq.roomByRoomAssessment
  .map(
    (r) => `- **${r.room}** (${r.vulnerabilityLevel} Risk): Source: ${r.mainHazardSource}. Ventilation: ${r.ventilationTimingAdvice}. Action: ${r.immediateAction}`
  )
  .join('\n')}

### Critical Protocols
- **Kitchen Cooking:** ${plan.iaq.criticalCookingProtocol}
- **Inversion Window Sealing:** ${plan.iaq.inversionSealingGuide}

---

## 3. Sustainable Alternatives & Impact Modeling (Module D)
- **Total Daily PM2.5 Averted:** ${plan.impact.totalDailyPmAvertedGrams} grams/day
- **Total Monthly CO2e Averted:** ${plan.impact.totalMonthlyCo2eAvertedKg} kg CO2e
- **Equivalent Cigarettes Averted:** ~${plan.impact.equivalentCigarettesAvertedMonthly} cigs/month
- **Annual Pulmonary Risk Reduction:** -${plan.impact.annualHealthRiskDropPct}%

### Habit Interventions:
${plan.impact.comparisons
  .map(
    (c) => `- **[${c.category}]** Replace: *"${c.currentHabit}"* → Alternative: *"${c.sustainableAlternative}"*
  - Daily PM2.5 Averted: ${c.dailyPm25AvertedGrams}g | Monthly CO2e: ${c.monthlyCo2eAvertedKg}kg | Cost: ${c.estimatedCostImpact}
  - Health Benefit: ${c.healthBenefitSummary}`
  )
  .join('\n')}

---

## 4. Community Playbook & Crisis Simulation (Module E)
### Community Action Protocols:
${plan.crisis.communityPlaybook
  .map(
    (cp) => `### ${cp.targetAudience} (Trigger: ${cp.triggerCondition})
${cp.immediateActionProtocol.map((p) => `- ${p}`).join('\n')}
- **Long-Term Step:** ${cp.longTermResilienceStep}
`
  )
  .join('\n')}

### Crisis Scenarios Simulated:
${plan.crisis.crisisScenarios
  .map(
    (cs) => `### ${cs.scenarioName} (AQI Spike: ${cs.aqiSpike}+)
- **Trigger:** ${cs.triggerDesc}
- **Family Directive:** ${cs.emergencyFamilyGuideline}
- **Urgent Protocols:**
${cs.urgentProtocols.map((p) => `  - ${p}`).join('\n')}
- **Community Alert Broadcast:** "${cs.communityAlertMessage}"
`
  )
  .join('\n')}
`;
}

/**
 * Serializes a CompleteSmogPlan into pretty formatted JSON
 */
export function generateJsonReport(plan: CompleteSmogPlan): string {
  return JSON.stringify(plan, null, 2);
}
