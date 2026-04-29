import express from "express";
import Invoice from "../models/Invoice.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = req.user.role === "client" ? { client: req.user._id } : {};
    const invoices = await Invoice.find(filter).sort("-createdAt").populate("client", "name email companyName");
    res.json(invoices);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, authorize("admin"), async (req, res, next) => {
  try {
    const amount = req.body.items.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const tax = Math.round(amount * 0.18);
    const invoice = await Invoice.create({
      ...req.body,
      invoiceNo: req.body.invoiceNo || `WCG-${Date.now()}`,
      amount,
      tax,
      total: amount + tax
    });
    res.status(201).json(invoice);
  } catch (error) {
    next(error);
  }
});

router.post("/:id/pay", protect, async (req, res, next) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    if (req.user.role === "client" && invoice.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Cannot pay another client's invoice" });
    }
    invoice.status = "paid";
    invoice.paymentRef = `mock_razorpay_${Date.now()}`;
    invoice.paidAt = new Date();
    await invoice.save();
    res.json(invoice);
  } catch (error) {
    next(error);
  }
});

export default router;
