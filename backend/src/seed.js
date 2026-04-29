import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Document from "./models/Document.js";
import Filing from "./models/Filing.js";
import Invoice from "./models/Invoice.js";
import Message from "./models/Message.js";
import Notification from "./models/Notification.js";
import Task from "./models/Task.js";
import User from "./models/User.js";

dotenv.config();
await connectDB();

await Promise.all([
  User.deleteMany({}),
  Document.deleteMany({}),
  Filing.deleteMany({}),
  Invoice.deleteMany({}),
  Message.deleteMany({}),
  Notification.deleteMany({}),
  Task.deleteMany({})
]);

const admin = await User.create({
  name: "WhiteCircle Admin",
  email: "admin@whitecircle.group",
  password: "password123",
  role: "admin",
  phone: "+91 90000 00001"
});

const accountant = await User.create({
  name: "Priya Sharma",
  email: "accountant@whitecircle.group",
  password: "password123",
  role: "accountant",
  phone: "+91 90000 00002"
});

const client = await User.create({
  name: "Aarav Mehta",
  email: "client@whitecircle.group",
  password: "password123",
  role: "client",
  phone: "+91 90000 00003",
  companyName: "Mehta Retail Pvt Ltd",
  gstin: "27ABCDE1234F1Z5",
  pan: "ABCDE1234F",
  assignedAccountant: accountant._id
});

const filings = await Filing.insertMany([
  {
    client: client._id,
    assignedTo: accountant._id,
    type: "GSTR-1",
    period: "April 2026",
    dueDate: new Date("2026-05-11"),
    status: "pending",
    priority: "high"
  },
  {
    client: client._id,
    assignedTo: accountant._id,
    type: "GSTR-3B",
    period: "April 2026",
    dueDate: new Date("2026-05-20"),
    status: "in_process",
    priority: "high"
  },
  {
    client: client._id,
    assignedTo: accountant._id,
    type: "ITR",
    period: "FY 2025-26",
    dueDate: new Date("2026-07-31"),
    status: "pending",
    priority: "medium"
  },
  {
    client: client._id,
    assignedTo: accountant._id,
    type: "TDS Challan",
    period: "Q4 FY 2025-26",
    dueDate: new Date("2026-05-31"),
    status: "filed",
    acknowledgementNo: "TDS-Q4-ACK-9021",
    priority: "low"
  }
]);

await Document.create({
  client: client._id,
  category: "GST",
  month: "April",
  financialYear: "2026-27",
  notes: "Sales register and purchase register uploaded for review.",
  files: [{ originalName: "sales-register-april.xlsx", filename: "demo-sales-register.xlsx", mimetype: "application/vnd.ms-excel", size: 42000, path: "uploads/demo-sales-register.xlsx" }],
  status: "reviewing"
});

await Invoice.create({
  client: client._id,
  invoiceNo: "WCG-2026-001",
  plan: "Full Compliance",
  items: [
    { description: "GST monthly filing", amount: 2500 },
    { description: "Bookkeeping support", amount: 4500 }
  ],
  amount: 7000,
  tax: 1260,
  total: 8260,
  dueDate: new Date("2026-05-10"),
  status: "issued"
});

await Task.create({
  title: "Review April GST purchase register",
  client: client._id,
  accountant: accountant._id,
  filing: filings[1]._id,
  status: "in_progress",
  dueDate: new Date("2026-05-05"),
  notes: "Check ITC mismatch before GSTR-3B."
});

await Notification.insertMany([
  {
    user: client._id,
    channel: "in_app",
    title: "GSTR-1 due soon",
    message: "Please upload pending April sales invoices before 8 May.",
    dueDate: new Date("2026-05-11"),
    status: "sent"
  },
  {
    user: client._id,
    channel: "whatsapp",
    title: "ITR document checklist",
    message: "Form 16 and bank statements are required for FY 2025-26 ITR preparation.",
    dueDate: new Date("2026-07-31"),
    status: "queued"
  }
]);

await Message.create({
  conversationId: `client-${client._id}`,
  sender: accountant._id,
  recipient: client._id,
  text: "Hi Aarav, please upload April purchase invoices when ready."
});

console.log("Seed complete");
console.log("Admin: admin@whitecircle.group / password123");
console.log("Accountant: accountant@whitecircle.group / password123");
console.log("Client: client@whitecircle.group / password123");
await mongoose.disconnect();
