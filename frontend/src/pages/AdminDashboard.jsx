import React from "react";
import { AlertTriangle, BarChart3, CheckCircle2, FileStack, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import api from "../api/client";
import StatCard from "../components/StatCard.jsx";
import StatusBadge from "../components/StatusBadge.jsx";

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState({});
  const [users, setUsers] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [filings, setFilings] = useState([]);

  const load = async () => {
    const [analyticsRes, usersRes, documentsRes, filingsRes] = await Promise.all([
      api.get("/analytics"), api.get("/users"), api.get("/documents"), api.get("/filings")
    ]);
    setAnalytics(analyticsRes.data);
    setUsers(usersRes.data);
    setDocuments(documentsRes.data);
    setFilings(filingsRes.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div><span className="eyebrow">Admin Dashboard</span><h1>Operations Command Center</h1><p>Manage users, documents, task allocation, acknowledgements, payment status, and delay analytics.</p></div>
      </section>
      <section className="stats-grid">
        <StatCard label="Clients" value={analytics.clients || 0} icon={<Users />} />
        <StatCard label="Pending" value={analytics.pending || 0} icon={<FileStack />} tone="amber" />
        <StatCard label="Completed" value={analytics.completed || 0} icon={<CheckCircle2 />} tone="green" />
        <StatCard label="Delays" value={analytics.delayed || 0} icon={<AlertTriangle />} tone="red" />
      </section>
      <section className="dashboard-grid admin-grid">
        <div className="panel wide-panel">
          <div className="section-title compact"><h2>Analytics</h2><BarChart3 /></div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={(analytics.statusBreakdown || []).map((item) => ({ status: item._id, count: item.count }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#3A0CA3" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel">
          <div className="section-title compact"><h2>Manage Users</h2></div>
          <div className="timeline">{users.map((user) => <article key={user._id}><strong>{user.name}</strong><p>{user.role} - {user.companyName || user.email}</p></article>)}</div>
        </div>
        <div className="panel">
          <div className="section-title compact"><h2>Uploaded Documents</h2></div>
          <div className="timeline">{documents.map((doc) => <article key={doc._id}><strong>{doc.client?.companyName || doc.client?.name}</strong><p>{doc.category} - {doc.month} <StatusBadge status={doc.status} /></p></article>)}</div>
        </div>
        <div className="panel wide-panel">
          <div className="section-title compact"><h2>Filing Queue</h2></div>
          <div className="table-wrap"><table><thead><tr><th>Client</th><th>Type</th><th>Period</th><th>Assigned</th><th>Status</th></tr></thead><tbody>{filings.map((filing) => <tr key={filing._id}><td>{filing.client?.companyName || filing.client?.name}</td><td>{filing.type}</td><td>{filing.period}</td><td>{filing.assignedTo?.name || "Unassigned"}</td><td><StatusBadge status={filing.status} /></td></tr>)}</tbody></table></div>
        </div>
      </section>
    </div>
  );
}
