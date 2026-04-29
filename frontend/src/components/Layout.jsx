import React from "react";
import { Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const dashboardPath = user?.role === "admin" ? "/admin" : user?.role === "accountant" ? "/accountant" : "/client";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand" aria-label="WhiteCircle home">
          <span className="brand-mark"><ShieldCheck size={22} /></span>
          <span><strong>WhiteCircle Group</strong><small>Tax & Compliance</small></span>
        </Link>
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav open" : "nav"}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          {user && <NavLink to={dashboardPath} onClick={() => setOpen(false)}>Dashboard</NavLink>}
          {!user ? (
            <>
              <NavLink to="/login" onClick={() => setOpen(false)}>Login</NavLink>
              <Link className="btn primary small" to="/register" onClick={() => setOpen(false)}>Get Started</Link>
            </>
          ) : (
            <button className="btn ghost small" onClick={handleLogout}>Logout</button>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
