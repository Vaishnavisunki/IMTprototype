console.log("server.js loaded");

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import qwenHFRoute from "./routes/qwenHFRoute.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import researcherRoute from "./routes/researcherRoute.js";
import traderRoute from "./routes/traderRoute.js";
import riskRoute from "./routes/riskRoute.js";
import fundManagerRoute from "./routes/fundManagerRoute.js";
import pipelineRoute from "./routes/pipelineRoute.js";
import historyRoutes from "./routes/historyRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Test root
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

// Qwen route
app.use("/api/qwenhf", qwenHFRoute);

// ⭐ IMPORTANT ⭐
// Analysis routes (fundamental + technical)
app.use("/api", analysisRoutes);

// researcher route
app.use("/api/researcher", researcherRoute);

//trader route
app.use("/api/trader", traderRoute);

//risk route
app.use("/api/risk", riskRoute);

//fund manager route
app.use("/api/fundmanager", fundManagerRoute);

//pipeline route
app.use("/api/pipeline", pipelineRoute);

//history page
app.use("/api/history", historyRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
