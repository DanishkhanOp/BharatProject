import express from "express";
import DistrictData from "../models/DistrictData.js";
const router = express.Router();
router.get("/:districtName", async (req, res) => {
  try {
    const { districtName } = req.params;
    const formattedName = decodeURIComponent(districtName).trim();

    const records = await DistrictData.find({
      districtName: new RegExp(`^${formattedName}$`, "i"),
    }).sort({ finYear: 1, month: 1 });

    if (!records || records.length === 0) {
      return res.status(404).json({ message: "District not found" });
    }

    res.json(records);
  } catch (err) {
    console.error("Error fetching district data:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
