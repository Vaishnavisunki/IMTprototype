import { researcherAgent } from "../agents/researcher/researcherAgent.js";




export async function runResearcher(req, res) {
  try {
    const {
      fundamentalReport,
      sentimentReport,
      newsReport,
      technicalReport
    } = req.body;

    if (!fundamentalReport || !sentimentReport || !newsReport || !technicalReport) {
      return res.status(400).json({
        error: "Missing analyst reports. Provide all four reports."
      });
    }

    const result = await researcherAgent({
      fundamentalReport,
      sentimentReport,
      newsReport,
      technicalReport
    });

    res.status(200).json({
      success: true,
      researcherOutput: result
    });

  } catch (err) {
    console.error("Researcher Controller Error:", err);
    res.status(500).json({
      error: "Researcher failed",
      details: err.message
    });
  }
}
