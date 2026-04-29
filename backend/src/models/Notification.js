import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    channel: { type: String, enum: ["email", "sms", "whatsapp", "in_app"], default: "in_app" },
    title: { type: String, required: true },
    message: { type: String, required: true },
    dueDate: Date,
    status: { type: String, enum: ["queued", "sent", "failed", "read"], default: "queued" }
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
