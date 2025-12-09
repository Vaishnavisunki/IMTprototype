import { llm } from "../../utils/llm.js";

/**
 * Fund Manager Agent WITH Final Report Generation
 *
 * Inputs:
 *  - riskAnalysis (3 personas)
 *  - traderDecision (baseline)
 *  - researcherOutput (finalSummary from Researcher)
 *  - userRiskPreference ("conservative" | "neutral" | "risky")
 *
 * Output:
 *  - final trading decision + full detailed report
 */

export async function fundManagerAgent(
  riskAnalysis,
  traderDecision,
  researcherOutput,
  userRiskPreference = "neutral"
) {
  const personas = riskAnalysis;
  const selectedPersona = personas[userRiskPreference] || personas.neutral;

  let { action, positionSize, confidence, reasoning, riskNotes } = selectedPersona;

  // ------------------------------
  // FUND MANAGER OVERRIDE RULES
  // ------------------------------

  if (positionSize > 1.5) {
    positionSize = 1.5;
    riskNotes += " | FM override: Position capped at 1.5.";
  }

  if (userRiskPreference === "conservative" && action === "BUY") {
    action = "HOLD";
    riskNotes += " | FM override: Conservative user cannot take aggressive BUY.";
  }

  if (confidence < 45 && action !== "HOLD") {
    action = "HOLD";
    riskNotes += " | FM override: Low confidence forces HOLD.";
  }

  // ------------------------------
  // GENERATE FINAL REPORT USING LLM
  // ------------------------------
  const reportPrompt = `
You are a Fund Manager generating a COMPLETE FINAL REPORT.

Include:
1. Brief summary of Analyst insights
2. Researcher's final summary
3. Trader's base plan
4. Risk Team debate (highlight diff between personas)
5. Why the user preference is applied
6. Why the Fund Manager made the final decision
7. A clean human-readable decision summary

STRUCTURE OUTPUT STRICTLY AS JSON:

{
  "analystInsights": "text",
  "researchSummary": "text",
  "traderPlan": "text",
  "riskTeamDebate": "text",
  "finalLogic": "text"
}

DATA YOU MUST USE:

Researcher Summary:
${JSON.stringify(researcherOutput.finalSummary, null, 2)}

Trader Plan:
${JSON.stringify(traderDecision, null, 2)}

Risk Personas:
${JSON.stringify(riskAnalysis, null, 2)}

Selected Persona: ${userRiskPreference}
Final Action: ${action}
Confidence: ${confidence}
PositionSize: ${positionSize}
  `;

  const fmReport = await llm.invoke(reportPrompt);

  // Parse final report JSON
  const match = fmReport.content.match(/\{[\s\S]*\}/);
  const fullReport = match ? JSON.parse(match[0]) : { report: fmReport.content };

  // ------------------------------
  // FINAL RETURN OBJECT
  // ------------------------------
  return {
    success: true,
    personaUsed: userRiskPreference,

    finalDecision: {
      action,
      positionSize,
      confidence,
      reason: reasoning,
      riskNotes
    },

    finalReport: fullReport
  };
}
