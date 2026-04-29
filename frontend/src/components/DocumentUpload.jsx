import React from "react";
import { UploadCloud } from "lucide-react";
import { useState } from "react";
import api from "../api/client";

export default function DocumentUpload({ onUploaded }) {
  const [form, setForm] = useState({ category: "GST", month: "April", financialYear: "2026-27", notes: "" });
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    Array.from(files).forEach((file) => payload.append("files", file));
    setSaving(true);
    try {
      await api.post("/documents", payload);
      setFiles([]);
      setForm((current) => ({ ...current, notes: "" }));
      onUploaded?.();
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="panel upload-panel" onSubmit={submit}>
      <div className="section-title compact">
        <h2>Upload Documents</h2>
        <UploadCloud />
      </div>
      <div className="form-grid">
        <label>Category
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {["GST", "ITR", "TDS", "ROC/MCA", "Payroll", "Accounting", "Business Registration", "Other"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Month
          <select value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })}>
            {["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>Financial Year
          <input value={form.financialYear} onChange={(e) => setForm({ ...form, financialYear: e.target.value })} />
        </label>
      </div>
      <label>Notes
        <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Add context for your accountant" />
      </label>
      <label className="file-input">Files
        <input multiple type="file" onChange={(e) => setFiles(e.target.files)} />
      </label>
      <button className="btn primary" disabled={saving || !files.length}>{saving ? "Uploading..." : "Upload Files"}</button>
    </form>
  );
}
