console.log("historyRoutes.js loaded");

import express from "express";
import { getSingleHistory } from "../controllers/historyController.js";

const router = express.Router();

router.get("/:id", getSingleHistory);

export default router;

