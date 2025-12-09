import { pipelineAgent } from "../pipeline/pipelineAgent.js";
import { db } from "../config/db.js";

export async function runPipeline(req, res) {
  try {
    const { ticker, date, riskPreference } = req.body;

    if (!ticker || !date) {
      return res.status(400).json({
        success: false,
        error: "ticker and date are required"
      });
    }

    // Run full pipeline
    const pipelineResult = await pipelineAgent(ticker, date, riskPreference);

    // Save to MongoDB trade_history
    const record = {
      ticker,
      date,
      ...pipelineResult.pipeline,
      createdAt: new Date()
    };

    const saved = await db.collection("trade_history").insertOne(record);

    return res.status(200).json({
      success: true,
      id: saved.insertedId,
      message: "Pipeline executed & saved successfully!",
      pipeline: pipelineResult.pipeline
    });

  } catch (err) {
    console.error("Pipeline Error:", err);
    return res.status(500).json({
      success: false,
      error: "Pipeline failed",
      details: err.message
    });
  }
}
