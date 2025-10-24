import mongoose from "mongoose";
import axios from "axios";
import dotenv from "dotenv";
import DistrictData from "../models/DistrictData.js";
import process from 'process';
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;

function parseNumber(value) {
  if (!value || value === "NA" || value === "-") return null;
  const num = Number(String(value).replace(/,/g, "").trim());
  return isNaN(num) ? null : num;
}

async function fetchData() {
  console.log("🔄 Fetching MGNREGA district data...");
  const url = `${API_URL}?api-key=${API_KEY}&format=json&limit=10000`;

  try {
    const res = await axios.get(url);
    const records = res.data?.records || [];
    console.log(`Received ${records.length} records.`);

    if (!records.length) {
      console.warn("⚠️ No records found in API response.");
      return;
    }

    let count = 0;

    for (const r of records) {
      const doc = {
        finYear: r["fin_year"],
        month: r["String"],
        stateCode: r["state_code"],
        stateName: r["state_name"],
        districtCode: r["district_code"],
        districtName: r["district_name"],
        approvedLabourBudget: parseNumber(r["Approved_Labour_Budget"]),
        averageWageRate: parseNumber(r["Average_Wage_rate_per_day_per_person"]),
        averageDaysEmployment: parseNumber(r["Average_days_of_employment_provided_per_Household"]),
        differentlyAbledWorked: parseNumber(r["Differently_abled_persons_worked"]),
        materialAndSkilledWages: parseNumber(r["Material_and_skilled_Wages"]),
        completedWorks: parseNumber(r["Number_of_Completed_Works"]),
        gpsWithNilExp: parseNumber(r["Number_of_GPs_with_NIL_exp"]),
        ongoingWorks: parseNumber(r["Number_of_Ongoing_Works"]),
        persondaysCentralLiability: parseNumber(r["Persondays_of_Central_Liability_so_far"]),
        scPersondays: parseNumber(r["SC_persondays"]),
        scWorkersPercent: parseNumber(r["SC_workers_against_active_workers"]),
        stPersondays: parseNumber(r["ST_persondays"]),
        stWorkersPercent: parseNumber(r["ST_workers_against_active_workers"]),
        totalAdmExpenditure: parseNumber(r["Total_Adm_Expenditure"]),
        totalExp: parseNumber(r["Total_Exp"]),
        totalHouseholdsWorked: parseNumber(r["Total_Households_Worked"]),
        totalIndividualsWorked: parseNumber(r["Total_Individuals_Worked"]),
        activeJobCards: parseNumber(r["Total_No_of_Active_Job_Cards"]),
        activeWorkers: parseNumber(r["Total_No_of_Active_Workers"]),
        hhCompleted100Days: parseNumber(r["Total_No_of_HHs_completed_100_Days_of_Wage_Employment"]),
        jobCardsIssued: parseNumber(r["Total_No_of_JobCards_issued"]),
        totalWorkers: parseNumber(r["Total_No_of_Workers"]),
        totalWorksTakenup: parseNumber(r["Total_No_of_Works_Takenup"]),
        wages: parseNumber(r["Wages"]),
        womenPersondays: parseNumber(r["Women_Persondays"]),
        percentCategoryBWorks: parseNumber(r["percent_of_Category_B_Works"]),
        percentExpAgriAllied: parseNumber(r["percent_of_Expenditure_on_Agriculture_Allied_Works"]),
        percentNRMExp: parseNumber(r["percent_of_NRM_Expenditure"]),
        percentPayments15Days: parseNumber(r["percentage_payments_gererated_within_15_days"]),
        remarks: r["Remarks"] || "",

        updatedAt: new Date(),
        rawPayload: r,
      };

      if (!doc.districtName || !doc.stateName) continue;

      await DistrictData.findOneAndUpdate(
        {
          stateName: doc.stateName,
          districtName: doc.districtName,
          finYear: doc.finYear,
          month: doc.month,
        },
        { $set: doc },
        { upsert: true }
      );

      count++;
    }

    console.log(`ETL complete: ${count} records imported or updated.`);
  } catch (err) {
    console.error("ETL error:", err.message);
  }
}

async function main() {
  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGO_URI, { dbName: "mgnrega" });
  console.log("MongoDB connected.");

  await fetchData();

  await mongoose.disconnect();
  console.log("MongoDB disconnected.");
}

main();
