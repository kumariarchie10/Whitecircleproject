import React from "react";
import { CheckCircle2, FileClock, MessageCircle, UploadCloud } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client";
import ChatBox from "../components/ChatBox.jsx";
import StatCard from "../components/StatCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function AccountantDashboard() {
  const [filings, setFilings] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    Promise.all([api.get("/filings"), api.get("/tasks"), api.get("/documents")]).then(([filingRes, taskRes, documentRes]) => {
      setFilings(filingRes.data);
      setTasks(taskRes.data);
      setDocuments(documentRes.data);
    });
  }, []);

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div><span className="eyebrow">Accountant Dashboard</span><h1>Assigned Compliance Desk</h1><p>Review uploads, complete assigned filings, support clients, and update filing progress.</p></div>
      </section>
      <section className="stats-grid">
        <StatCard label="Assigned Filings" value={filings.length} icon={<FileClock />} />
        <StatCard label="Open Tasks" value={tasks.filter((task) => task.status !== "done").length} icon={<UploadCloud />} tone="amber" />
        <StatCard label="Completed" value={filings.filter((filing) => filing.status === "filed").length} icon={<CheckCircle2 />} tone="green" />
        <StatCard label="Client Chats" value="Live" icon={<MessageCircle />} tone="blue" />
      </section>
      <section className="dashboard-grid">
        <div className="panel wide-panel">
          <div className="section-title compact"><h2>Assigned Filings</h2></div>
          <div className="table-wrap"><table><thead><tr><th>Client</th><th>Return</th><th>Due</th><th>Status</th></tr></thead><tbody>{filings.map((filing) => <tr key={filing._id}><td>{filing.client?.companyName || filing.client?.name}</td><td>{filing.type}</td><td>{new Date(filing.dueDate).toLocaleDateString()}</td><td><StatusBadge status={filing.status} /></td></tr>)}</tbody></table></div>
        </div>
        <div className="panel">
          <div className="section-title compact"><h2>Task List</h2></div>
          <div className="timeline">{tasks.map((task) => <article key={task._id}><strong>{task.title}</strong><p>{task.client?.companyName || task.client?.name} - {task.status}</p></article>)}</div>
        </div>
        <div className="panel">
          <div className="section-title compact"><h2>Documents To Review</h2></div>
          <div className="timeline">{documents.slice(0, 6).map((doc) => <article key={doc._id}><strong>{doc.category}</strong><p>{doc.client?.companyName || doc.client?.name} - {doc.month}</p></article>)}</div>
        </div>
        <ChatBox />
      </section>
    </div>
  );
}
