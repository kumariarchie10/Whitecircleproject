import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    originalName: String,
    filename: String,
    mimetype: String,
    size: Number,
    path: String
  },
  { _id: false }
);

const documentSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    category: {
      type: String,
      enum: ["GST", "ITR", "TDS", "ROC/MCA", "Payroll", "Accounting", "Business Registration", "Other"],
      required: true
    },
    month: { type: String, required: true },
    financialYear: { type: String, required: true },
    notes: String,
    files: [fileSchema],
    status: { type: String, enum: ["uploaded", "reviewing", "accepted", "needs_changes"], default: "uploaded" },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Document", documentSchema);
