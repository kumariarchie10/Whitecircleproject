import express from "express";
import Filing from "../models/Filing.js";
import Notification from "../models/Notification.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

const reminderTemplates = [
  { title: "GST GSTR-1 Reminder", message: "GSTR-1 is generally due on the 11th of the month." },
  { title: "GST GSTR-3B Reminder", message: "GSTR-3B is generally due on the 20th or 24th based on state and turnover." },
  { title: "ITR Reminder", message: "ITR due dates commonly include 31 July and 30 September depending on audit applicability." },
  { title: "TDS Reminder", message: "Quarterly TDS filing is due soon. Please upload challans and salary/vendor details." }
];

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = req.user.role === "client" ? { user: req.user._id } : {};
    const reminders = await Notification.find(filter).sort("-createdAt");
    res.json(reminders);
  } catch (error) {
    next(error);
  }
});

router.post("/generate", protect, authorize("admin"), async (_req, res, next) => {
  try {
    const filings = await Filing.find({ status: { $ne: "filed" } }).populate("client", "name email");
    const notifications = await Notification.insertMany(
      filings.flatMap((filing) =>
        reminderTemplates.slice(0, 1).map((template) => ({
          user: filing.client._id,
          channel: "in_app",
          title: template.title,
          message: `${template.message} Filing: ${filing.type} for ${filing.period}.`,
          dueDate: filing.dueDate,
          status: "sent"
        }))
      )
    );
    res.json({ generated: notifications.length, notifications });
  } catch (error) {
    next(error);
  }
});

export default router;
