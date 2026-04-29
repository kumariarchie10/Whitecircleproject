import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import { signToken } from "../utils/token.js";

const router = express.Router();

const sendAuth = (res, user) => {
  const safeUser = {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    companyName: user.companyName,
    gstin: user.gstin,
    pan: user.pan
  };
  res.json({ token: signToken(user), user: safeUser });
};

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, phone, companyName, gstin, pan } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered" });
    const user = await User.create({ name, email, password, phone, companyName, gstin, pan, role: "client" });
    sendAuth(res, user);
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    sendAuth(res, user);
  } catch (error) {
    next(error);
  }
});

router.get("/me", protect, (req, res) => {
  res.json({ user: req.user });
});

export default router;
