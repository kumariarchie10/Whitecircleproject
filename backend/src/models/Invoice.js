import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    invoiceNo: { type: String, required: true, unique: true },
    plan: { type: String, required: true },
    items: [
      {
        description: String,
        amount: Number
      }
    ],
    amount: { type: Number, required: true },
    tax: { type: Number, default: 0 },
    total: { type: Number, required: true },
    dueDate: Date,
    status: { type: String, enum: ["draft", "issued", "paid", "overdue"], default: "issued" },
    paymentRef: String,
    paidAt: Date
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);
