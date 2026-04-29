import express from "express";
import User from "../models/User.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, authorize("admin", "accountant"), async (req, res, next) => {
  try {
    const query = req.user.role === "accountant" ? { $or: [{ assignedAccountant: req.user._id }, { _id: req.user._id }] } : {};
    const users = await User.find(query).select("-password").populate("assignedAccountant", "name email");
    res.json(users);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", protect, authorize("admin"), async (req, res, next) => {
  try {
    const allowed = ["name", "phone", "companyName", "gstin", "pan", "role", "assignedAccountant", "isActive"];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
