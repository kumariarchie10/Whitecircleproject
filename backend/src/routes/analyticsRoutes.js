import express from "express";
import Document from "../models/Document.js";
import Filing from "../models/Filing.js";
import Invoice from "../models/Invoice.js";
import User from "../models/User.js";
import { authorize, protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, authorize("admin", "accountant"), async (_req, res, next) => {
  try {
    const [clients, pending, completed, delayed, uploads, revenue, withoutUploads] = await Promise.all([
      User.countDocuments({ role: "client" }),
      Filing.countDocuments({ status: { $in: ["pending", "in_process"] } }),
      Filing.countDocuments({ status: "filed" }),
      Filing.countDocuments({ status: "delayed" }),
      Document.countDocuments(),
      Invoice.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, total: { $sum: "$total" } } }]),
      User.aggregate([
        { $match: { role: "client" } },
        {
          $lookup: {
            from: "documents",
            localField: "_id",
            foreignField: "client",
            as: "documents"
          }
        },
        { $match: { documents: { $size: 0 } } },
        { $count: "count" }
      ])
    ]);

    const statusBreakdown = await Filing.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);

    res.json({
      clients,
      pending,
      completed,
      delayed,
      uploads,
      revenue: revenue[0]?.total || 0,
      clientsWithoutUploads: withoutUploads[0]?.count || 0,
      statusBreakdown
    });
  } catch (error) {
    next(error);
  }
});

export default router;
