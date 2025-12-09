import { db } from "../config/db.js";
import { ObjectId } from "mongodb";

export async function getSingleHistory(req, res) {
  try {
    const id = req.params.id;

    const item = await db.collection("trade_history").findOne({
      _id: new ObjectId(id)
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Report not found"
      });
    }

    return res.json({
      success: true,
      item
    });

  } catch (err) {
    console.error("History fetch error:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: err.message
    });
  }
}
