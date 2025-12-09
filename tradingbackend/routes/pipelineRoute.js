import express from "express";
import { runPipeline } from "../controllers/pipelineController.js";

const router = express.Router();

// POST /api/pipeline → runs ENTIRE multi-agent system
router.post("/", runPipeline);

export default router;
