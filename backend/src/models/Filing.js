import mongoose from "mongoose";

const proofSchema = new mongoose.Schema(
  {
    label: String,
    filename: String,
    path: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

const filingSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    type: {
      type: String,
      enum: ["GSTR-1", "GSTR-3B", "ITR", "TDS Challan", "ROC/MCA", "Payroll", "Other"],
      required: true
    },
    period: { type: String, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["pending", "in_process", "filed", "delayed"], default: "pending" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    acknowledgementNo: String,
    remarks: String,
    proofs: [proofSchema]
  },
  { timestamps: true }
);

export default mongoose.model("Filing", filingSchema);
