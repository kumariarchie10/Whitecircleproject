import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    accountant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filing: { type: mongoose.Schema.Types.ObjectId, ref: "Filing" },
    status: { type: String, enum: ["open", "in_progress", "done", "blocked"], default: "open" },
    dueDate: Date,
    notes: String
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
