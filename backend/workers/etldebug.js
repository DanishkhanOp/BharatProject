import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const API_URL = process.env.API_URL;
const API_KEY = process.env.API_KEY;

async function debugFetch() {
  console.log("Fetching sample MGNREGA data for inspection...");

  const url = `${API_URL}?api-key=${API_KEY}&format=json&limit=5`;

  try {
    const res = await axios.get(url);
    const records = res.data?.records || [];

    console.log(`Received ${records.length} records.`);

    if (!records.length) {
      console.warn("No records returned. Check API key or URL.");
      return;
    }
    console.log("Keys in each record:");
    console.log(Object.keys(records[0]));
    console.log("\n🧾 Sample record:");
    console.log(JSON.stringify(records[0], null, 2));
  } catch (err) {
    console.error("Error fetching data:", err.message);
  }
}

debugFetch();
