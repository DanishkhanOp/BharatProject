import mongoose from "mongoose";

const districtDataSchema = new mongoose.Schema(
  {
    finYear: String,
    month: Number,
    monthLabel: String,
    stateCode: String,
    stateName: String,
    districtCode: String,
    districtName: String,
    approvedLabourBudget: Number,
    averageWageRate: Number,
    averageDaysEmployment: Number,
    differentlyAbledWorked: Number,
    materialAndSkilledWages: Number,
    completedWorks: Number,
    gpsWithNilExp: Number,
    ongoingWorks: Number,
    persondaysCentralLiability: Number,
    scPersondays: Number,
    scWorkersPercent: Number,
    stPersondays: Number,
    stWorkersPercent: Number,
    totalAdmExpenditure: Number,
    totalExp: Number,
    totalHouseholdsWorked: Number,
    totalIndividualsWorked: Number,
    activeJobCards: Number,
    activeWorkers: Number,
    hhCompleted100Days: Number,
    jobCardsIssued: Number,
    totalWorkers: Number,
    totalWorksTakenup: Number,
    wages: Number,
    womenPersondays: Number,
    percentCategoryBWorks: Number,
    percentExpAgriAllied: Number,
    percentNRMExp: Number,
    percentPayments15Days: Number,
    remarks: String,

    updatedAt: { type: Date, default: Date.now },
    rawPayload: mongoose.Schema.Types.Mixed,
  },
  { versionKey: false }
);

districtDataSchema.index(
  { stateName: 1, districtName: 1, finYear: 1, month: 1 },
  { unique: true }
);

const DistrictData =
  mongoose.models.DistrictData ||
  mongoose.model("DistrictData", districtDataSchema);

export default DistrictData;
