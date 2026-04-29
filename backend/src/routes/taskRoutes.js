import express from "express";
import Task from "../models/Task.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = req.user.role === "accountant" ? { accountant: req.user._id } : {};
    const tasks = await Task.find(filter).sort("dueDate").populate("client", "name companyName").populate("accountant", "name");
    res.json(tasks);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, authorize("admin"), async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", protect, authorize("admin", "accountant"), async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (error) {
    next(error);
  }
});

export default router;
