import axios from "axios";
import DistrictData from "../models/DistrictData.js";
import dotenv from "dotenv";
dotenv.config();

const { API_URL, API_KEY } = process.env;

export async function fetchAndStoreDistrictData() {
  try {
    const url = `${API_URL}?api-key=${API_KEY}&format=json`;
    const res = await axios.get(url);
    console.log(res)
    if (!res.data.records) return;
    const records = res.data.records.map((r) => ({
      state: r.state_name,
      district: r.district_name,
      month: r.month,
      householdsWorked: parseInt(r.hh_employed || 0),
      personDays: parseInt(r.persondays_generated_total || 0),
      funds: parseFloat(r.expenditure_in_lakhs || 0) / 100, // ₹ in Cr
    }));

    await DistrictData.deleteMany({});
    await DistrictData.insertMany(records);

    console.log("✅ MGNREGA data updated successfully.");
  } catch (error) {
    console.error("❌ Error fetching MGNREGA data:", error.message);
  }
}
