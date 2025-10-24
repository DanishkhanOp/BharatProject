import express from "express";
import DistrictData from "../models/DistrictData.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const districts = await DistrictData.distinct("districtName");
    res.json(districts.sort());
  } catch (err) { 
    console.error("Error fetching districts:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
