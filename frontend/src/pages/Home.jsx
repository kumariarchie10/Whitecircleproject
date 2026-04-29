import React from "react";
import {
  ArrowRight,
  Bell,
  BriefcaseBusiness,
  CheckCircle2,
  CloudUpload,
  FileCheck2,
  FileText,
  LockKeyhole,
  MessageCircle,
  ReceiptIndianRupee,
  ShieldCheck,
  Sparkles,
  Star,
  Users
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  "GST Registration", "GST Filing", "ITR Filing", "TDS Filing", "Accounting & Bookkeeping",
  "Tax Audit", "ROC/MCA Compliance", "Payroll", "PAN/TAN", "Professional Tax",
  "Company Registration", "LLP Registration", "MSME", "Startup India", "Trademark", "FSSAI", "IEC",
  "Consulting", "Tax Advisory", "Internal Audit", "Litigation", "CFO Services", "Data Analytics"
];

const features = [
  ["100% Digital Workflow", CloudUpload],
  ["Auto Document Upload", FileText],
  ["Due Date Reminders", Bell],
  ["Filing History", FileCheck2],
  ["CA Support", MessageCircle],
  ["Secure Cloud Storage", LockKeyhole]
];

const plans = [
  { name: "GST", price: "₹1,499/mo", items: ["GSTR-1", "GSTR-3B", "Reminder support"] },
  { name: "ITR", price: "₹999", items: ["Salary/business ITR", "Tax computation", "Acknowledgement"] },
  { name: "TDS", price: "₹2,499/qtr", items: ["Challan review", "Quarterly return", "Correction support"] },
  { name: "Full Compliance", price: "₹7,999/mo", items: ["GST + TDS + ROC", "Bookkeeping", "Dedicated accountant"] }
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={16} /> Digital tax operations for growing Indian businesses</span>
          <h1>India's Most Trusted Tax & Compliance Platform</h1>
          <p>Manage GST, ITR, TDS, ROC/MCA, payroll, invoices, reminders, and advisor chat from one secure dashboard.</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/register">Get Started <ArrowRight size={18} /></Link>
            <Link className="btn secondary" to="/login">Login</Link>
            <a className="btn ghost" href="#consultation">Book Consultation</a>
          </div>
          <div className="quick-links">
            {["GST Filing", "ITR Filing", "TDS Filing", "Business Registration"].map((link) => <a href="#services" key={link}>{link}</a>)}
          </div>
        </div>
        <div className="dashboard-preview" aria-label="Dashboard preview">
          <div className="preview-header">
            <span>Compliance Overview</span>
            <strong>April 2026</strong>
          </div>
          <div className="preview-grid">
            <div><small>GSTR-1</small><strong>Pending</strong></div>
            <div><small>GSTR-3B</small><strong>In Process</strong></div>
            <div><small>ITR</small><strong>31 Jul</strong></div>
            <div><small>TDS</small><strong>Filed</strong></div>
          </div>
          <button className="btn primary full">Monthly Upload</button>
          <ul>
            <li><Bell size={16} /> Due date reminders</li>
            <li><ReceiptIndianRupee size={16} /> Payment history</li>
            <li><MessageCircle size={16} /> Chat with accountant</li>
          </ul>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-title">
          <span>Services</span>
          <h2>Everything your compliance desk needs</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <CheckCircle2 size={18} />
              <span>{service}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div>
          <span className="eyebrow">Smart Dashboard</span>
          <h2>Track filings, uploads, dues, invoices, and advisor conversations.</h2>
          <p>Clients get a live operating view while admins and accountants manage workload, acknowledgements, delays, and document review.</p>
        </div>
        <div className="mini-dashboard">
          <article><FileCheck2 /><strong>24</strong><span>Filed returns</span></article>
          <article><Bell /><strong>6</strong><span>Due this month</span></article>
          <article><Users /><strong>18</strong><span>Active clients</span></article>
          <article><BriefcaseBusiness /><strong>92%</strong><span>Compliance score</span></article>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <span>Key Features</span>
          <h2>Built for secure, repeatable compliance workflows</h2>
        </div>
        <div className="feature-grid">
          {features.map(([feature, Icon]) => (
            <article className="feature-card" key={feature}>
              <Icon />
              <h3>{feature}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section pricing-section">
        <div className="section-title">
          <span>Pricing</span>
          <h2>Transparent plans for every compliance stage</h2>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className="price-card" key={plan.name}>
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              {plan.items.map((item) => <p key={item}><CheckCircle2 size={16} /> {item}</p>)}
            </article>
          ))}
        </div>
        <form id="consultation" className="lead-form">
          <input placeholder="Name" />
          <input placeholder="Business email" />
          <select defaultValue="Full Compliance"><option>GST</option><option>ITR</option><option>TDS</option><option>Full Compliance</option></select>
          <button className="btn primary">Submit Enquiry</button>
        </form>
      </section>

      <section className="section trust-band">
        {[
          ["ISO Certified", ShieldCheck],
          ["Secure Encryption", LockKeyhole],
          ["Dedicated Accountant", Users],
          ["Transparent Pricing", ReceiptIndianRupee]
        ].map(([label, Icon]) => <div key={label}><Icon /><strong>{label}</strong></div>)}
      </section>

      <section className="section testimonials">
        <div className="section-title">
          <span>Testimonials</span>
          <h2>Trusted by founders, finance teams, and growing SMEs</h2>
        </div>
        <div className="testimonial-track">
          {["GST deadlines finally feel predictable.", "The upload workflow saved our finance team hours.", "Our accountant always has context before filing."].map((quote) => (
            <article className="testimonial" key={quote}>
              <div><Star /><Star /><Star /><Star /><Star /></div>
              <p>{quote}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section faq">
        <div className="section-title">
          <span>FAQ</span>
          <h2>Common questions</h2>
        </div>
        {[
          ["Can clients upload multiple files?", "Yes. GST, ITR, TDS, ROC, payroll, and custom documents can be uploaded with notes and period details."],
          ["Are reminders automated?", "The app includes a mock reminder engine for GST, ITR, and TDS due dates that can be connected to email, SMS, or WhatsApp providers."],
          ["Does it support role-based access?", "Yes. Client, admin, and accountant roles see different dashboards and API permissions."]
        ].map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>

      <footer className="footer">
        <strong>WhiteCircle Group - Tax & Compliance</strong>
        <nav><a>Privacy Policy</a><a>Terms</a><a>Refund Policy</a><a>Contact</a></nav>
      </footer>
    </div>
  );
}
