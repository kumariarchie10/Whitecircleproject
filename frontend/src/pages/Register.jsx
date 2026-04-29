import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", companyName: "", gstin: "", pan: "" });
  const [error, setError] = useState("");
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/client");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <section className="auth-page">
      <form className="auth-card wide" onSubmit={submit}>
        <span className="eyebrow">Client onboarding</span>
        <h1>Create your compliance account</h1>
        {error && <p className="form-error">{error}</p>}
        <div className="form-grid">
          {[
            ["name", "Name"], ["email", "Email"], ["password", "Password"], ["phone", "Phone"],
            ["companyName", "Company"], ["gstin", "GSTIN"], ["pan", "PAN"]
          ].map(([key, label]) => (
            <label key={key}>{label}
              <input type={key === "password" ? "password" : "text"} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required={["name", "email", "password"].includes(key)} />
            </label>
          ))}
        </div>
        <button className="btn primary full" disabled={loading}>{loading ? "Creating..." : "Get Started"}</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}
