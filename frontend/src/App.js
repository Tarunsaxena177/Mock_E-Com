import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import "./app.css"; // 👈 New stylesheet

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-inner">
          <h1 className="logo">
            <Link to="/">Vibe<span>Commerce</span></Link>
          </h1>

          <button
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
            <Link to="/checkout" onClick={() => setMenuOpen(false)}>Checkout</Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2025 Vibe Commerce — Mock Project, No Real Payments</p>
      </footer>
    </div>
  );
}
