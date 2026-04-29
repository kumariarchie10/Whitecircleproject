import express from "express";
import Message from "../models/Message.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/:conversationId", protect, async (req, res, next) => {
  try {
    const messages = await Message.find({ conversationId: req.params.conversationId })
      .sort("createdAt")
      .populate("sender", "name role")
      .populate("recipient", "name role");
    res.json(messages);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, async (req, res, next) => {
  try {
    const message = await Message.create({
      conversationId: req.body.conversationId,
      sender: req.user._id,
      recipient: req.body.recipient,
      text: req.body.text
    });
    req.app.get("io")?.to(req.body.conversationId).emit("message:new", await message.populate("sender", "name role"));
    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
});

export default router;
