import express from "express";
import Document from "../models/Document.js";
import { authorize, protect } from "../middleware/auth.js";
import { upload } from "../config/upload.js";

const router = express.Router();

router.post("/", protect, upload.array("files", 10), async (req, res, next) => {
  try {
    const { category, month, financialYear, notes, clientId } = req.body;
    const client = req.user.role === "client" ? req.user._id : clientId;
    const files = req.files.map((file) => ({
      originalName: file.originalname,
      filename: file.filename,
      mimetype: file.mimetype,
      size: file.size,
      path: file.path
    }));
    const document = await Document.create({ client, category, month, financialYear, notes, files });
    res.status(201).json(await document.populate("client", "name email companyName"));
  } catch (error) {
    next(error);
  }
});

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = {};
    if (req.user.role === "client") filter.client = req.user._id;
    if (req.query.client) filter.client = req.query.client;
    if (req.query.category) filter.category = req.query.category;
    const documents = await Document.find(filter).sort("-createdAt").populate("client", "name email companyName");
    res.json(documents);
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", protect, authorize("admin", "accountant"), async (req, res, next) => {
  try {
    const document = await Document.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, reviewedBy: req.user._id },
      { new: true }
    ).populate("client", "name email companyName");
    if (!document) return res.status(404).json({ message: "Document not found" });
    res.json(document);
  } catch (error) {
    next(error);
  }
});

export default router;
