import React from "react";
import { Bell, CalendarClock, CheckCircle2, FileClock, ReceiptIndianRupee } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client";
import ChatBox from "../components/ChatBox.jsx";
import DocumentUpload from "../components/DocumentUpload.jsx";
import StatCard from "../components/StatCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ClientDashboard() {
  const { user } = useAuth();
  const [filings, setFilings] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [reminders, setReminders] = useState([]);

  const load = async () => {
    const [filingRes, documentRes, invoiceRes, reminderRes] = await Promise.all([
      api.get("/filings"), api.get("/documents"), api.get("/invoices"), api.get("/reminders")
    ]);
    setFilings(filingRes.data);
    setDocuments(documentRes.data);
    setInvoices(invoiceRes.data);
    setReminders(reminderRes.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <span className="eyebrow">Client Dashboard</span>
          <h1>{user?.companyName || "Your Compliance Workspace"}</h1>
          <p>Track filing status, due dates, uploads, activity, chat, invoices, and payment history.</p>
        </div>
      </section>
      <section className="stats-grid">
        <StatCard label="Pending" value={filings.filter((f) => f.status === "pending").length} icon={<FileClock />} />
        <StatCard label="In Process" value={filings.filter((f) => f.status === "in_process").length} icon={<CalendarClock />} tone="blue" />
        <StatCard label="Filed" value={filings.filter((f) => f.status === "filed").length} icon={<CheckCircle2 />} tone="green" />
        <StatCard label="Invoices" value={invoices.length} icon={<ReceiptIndianRupee />} tone="amber" />
      </section>
      <section className="dashboard-grid">
        <div className="panel">
          <div className="section-title compact"><h2>Filing Status</h2></div>
          <div className="table-wrap">
            <table><thead><tr><th>Return</th><th>Period</th><th>Due Date</th><th>Status</th></tr></thead>
              <tbody>{filings.map((filing) => <tr key={filing._id}><td>{filing.type}</td><td>{filing.period}</td><td>{new Date(filing.dueDate).toLocaleDateString()}</td><td><StatusBadge status={filing.status} /></td></tr>)}</tbody>
            </table>
          </div>
        </div>
        <DocumentUpload onUploaded={load} />
        <div className="panel">
          <div className="section-title compact"><h2>Due Date Reminders</h2><Bell /></div>
          <div className="timeline">{reminders.map((item) => <article key={item._id}><strong>{item.title}</strong><p>{item.message}</p></article>)}</div>
        </div>
        <ChatBox />
        <div className="panel">
          <div className="section-title compact"><h2>Payment History</h2></div>
          {invoices.map((invoice) => <article className="invoice-row" key={invoice._id}><span>{invoice.invoiceNo}</span><strong>₹{invoice.total}</strong><StatusBadge status={invoice.status} /></article>)}
        </div>
        <div className="panel">
          <div className="section-title compact"><h2>Activity Timeline</h2></div>
          <div className="timeline">{documents.map((doc) => <article key={doc._id}><strong>{doc.category} uploaded</strong><p>{doc.month} {doc.financialYear} - {doc.notes}</p></article>)}</div>
        </div>
      </section>
    </div>
  );
}
