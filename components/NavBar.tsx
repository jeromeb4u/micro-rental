"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #fde68a",
        boxShadow: "0 1px 3px rgba(217, 119, 6, 0.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: "2rem",
              height: "2rem",
              backgroundColor: "#d97706",
              borderRadius: "0.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontWeight: "800", fontSize: "1.1rem" }}>M</span>
          </div>
          <span
            style={{
              fontWeight: "800",
              fontSize: "1.25rem",
              color: "#1c1917",
            }}
          >
            MicroRental
          </span>
        </div>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="desktop-nav"
        >
          <a
            href="#features"
            style={{ color: "#78716c", textDecoration: "none", fontWeight: "500", fontSize: "0.9rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#d97706")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#78716c")}
          >
            Features
          </a>
          <a
            href="#pricing"
            style={{ color: "#78716c", textDecoration: "none", fontWeight: "500", fontSize: "0.9rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#d97706")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#78716c")}
          >
            Pricing
          </a>
          <a
            href="#how-it-works"
            style={{ color: "#78716c", textDecoration: "none", fontWeight: "500", fontSize: "0.9rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#d97706")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#78716c")}
          >
            How It Works
          </a>
        </div>

        {/* Desktop CTA */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          className="desktop-nav"
        >
          <button className="btn-ghost" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}>
            Log in
          </button>
          <button className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.9rem" }}>
            Start Free
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            color: "#78716c",
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "#ffffff",
            borderTop: "1px solid #fde68a",
            padding: "1rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <a href="#features" style={{ color: "#78716c", textDecoration: "none", fontWeight: "500" }} onClick={() => setMenuOpen(false)}>
            Features
          </a>
          <a href="#pricing" style={{ color: "#78716c", textDecoration: "none", fontWeight: "500" }} onClick={() => setMenuOpen(false)}>
            Pricing
          </a>
          <a href="#how-it-works" style={{ color: "#78716c", textDecoration: "none", fontWeight: "500" }} onClick={() => setMenuOpen(false)}>
            How It Works
          </a>
          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <button className="btn-ghost" style={{ flex: 1, padding: "0.625rem" }}>
              Log in
            </button>
            <button className="btn-primary" style={{ flex: 1, padding: "0.625rem" }}>
              Start Free
            </button>
          </div>
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex; }
        .mobile-menu-btn { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block; }
        }
      `}</style>
    </nav>
  );
}