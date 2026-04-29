import express from "express";
import Filing from "../models/Filing.js";
import { authorize, protect } from "../middleware/auth.js";
import { upload } from "../config/upload.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === "client") filter.client = req.user._id;
    if (req.user.role === "accountant") filter.assignedTo = req.user._id;
    if (req.query.client) filter.client = req.query.client;
    const filings = await Filing.find(filter)
      .sort({ dueDate: 1 })
      .populate("client", "name email companyName")
      .populate("assignedTo", "name email");
    res.json(filings);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, authorize("admin"), async (req, res, next) => {
  try {
    const filing = await Filing.create(req.body);
    res.status(201).json(await filing.populate(["client", "assignedTo"]));
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", protect, authorize("admin", "accountant"), async (req, res, next) => {
  try {
    const allowed = ["assignedTo", "status", "priority", "acknowledgementNo", "remarks", "dueDate"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const filing = await Filing.findByIdAndUpdate(req.params.id, updates, { new: true }).populate("client", "name email");
    if (!filing) return res.status(404).json({ message: "Filing not found" });
    res.json(filing);
  } catch (error) {
    next(error);
  }
});

router.post("/:id/proofs", protect, authorize("admin", "accountant"), upload.single("proof"), async (req, res, next) => {
  try {
    const filing = await Filing.findById(req.params.id);
    if (!filing) return res.status(404).json({ message: "Filing not found" });
    filing.proofs.push({
      label: req.body.label || "Acknowledgement",
      filename: req.file.filename,
      path: req.file.path,
      uploadedBy: req.user._id
    });
    filing.status = req.body.status || "filed";
    await filing.save();
    res.json(filing);
  } catch (error) {
    next(error);
  }
});

export default router;
