import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cron from "node-cron";
import { spawn } from "child_process";
import districtRoutes from "./routes/districts.js";
import dataRoutes from "./routes/data.js";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mgnrega";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: "mgnrega",
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));
app.get("/", (req, res) => {
  res.send("🚀 MGNREGA API is running successfully!");
});
app.use("/api/districts", districtRoutes); 
app.use("/api/district", dataRoutes); 
cron.schedule("0 2 * * *", () => {
  console.log("⏰ Running ETL worker job...");
  const worker = spawn("node", ["./backend/workers/etl.js"], {
    stdio: "inherit",
    shell: true,
  });

  worker.on("close", (code) => {
    if (code === 0) {
      console.log("ETL worker finished successfully.");
    } else {
      console.error(`⚠️ ETL worker exited with code ${code}`);
    }
  });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🌍 Server running at http://localhost:${PORT}`)
);
