import { llm } from "../../utils/llm.js";
import dotenv from "dotenv";
dotenv.config();

export async function researcherAgent(analystReports) {
  const {
    fundamentalReport,
    sentimentReport,
    newsReport,
    technicalReport
  } = analystReports;

  try {
    // -----------------------------
    // 1️⃣ Generate Bullish View
    // -----------------------------
    const bullishPrompt = `
You are a Bullish Research Analyst.

You receive FOUR analyst reports:
1. FUNDAMENTALS:
${fundamentalReport}

2. SENTIMENT:
${sentimentReport}

3. NEWS:
${newsReport}

4. TECHNICALS:
${technicalReport}

TASK:
Write a structured **Bullish Argument** explaining why the stock is a good buy.
Highlight strengths, opportunities, growth signals, and positive sentiment.
Keep the tone optimistic but realistic.

Return ONLY the bullish analysis.
    `;

    const bullishResult = await llm.invoke(bullishPrompt);
    const bullishView = bullishResult.content;


    // -----------------------------
    // 2️⃣ Generate Bearish View
    // -----------------------------
    const bearishPrompt = `
You are a Bearish Research Analyst.

You receive FOUR analyst reports:
1. FUNDAMENTALS:
${fundamentalReport}

2. SENTIMENT:
${sentimentReport}

3. NEWS:
${newsReport}

4. TECHNICALS:
${technicalReport}

TASK:
Write a structured **Bearish Argument** explaining the risks, threats,
weaknesses, red flags, valuation concerns, and negative indicators.

Return ONLY the bearish analysis.
    `;

    const bearishResult = await llm.invoke(bearishPrompt);
    const bearishView = bearishResult.content;


    // -----------------------------
    // 3️⃣ Final Research Conclusion
    // -----------------------------
    const finalPrompt = `
You are a Senior Research Facilitator.

Two analysts debated:

BULLISH VIEW:
${bullishView}

BEARISH VIEW:
${bearishView}

TASK:
Write a final balanced **Research Conclusion** that compares both sides
and gives a neutral, rational output that the Trader Agent can use.

Structure the output as:

{
  "summary": "...",
  "tilt": "bullish | bearish | neutral",
  "confidence": "0–100%",
  "key_points": [ "...", "...", "..." ]
}

Make sure "tilt" is a single word.
    `;

    const finalResult = await llm.invoke(finalPrompt);
    let finalSummary;

try {
  const match = finalResult.content.match(/\{[\s\S]*\}/);  
  finalSummary = JSON.parse(match[0]);
} catch (e) {
  console.error("ResearcherAgent JSON Parse Error:", finalResult.content);
  throw new Error("LLM did not return valid JSON for finalSummary");
}


    // -----------------------------
    // Return structured object
    // -----------------------------
    return {
      bullishView,
      bearishView,
      finalSummary
    };

  } catch (err) {
    console.error("Researcher Agent Error:", err);
    throw err;
  }
}
