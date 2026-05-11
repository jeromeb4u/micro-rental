"use client";

import { ArrowRight, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{
        backgroundColor: "#fffbeb",
        padding: "5rem 1.5rem",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <div
        style={{
          position: "absolute",
          top: "-60px",
          right: "-60px",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(253,230,138,0.6) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-40px",
          left: "-40px",
          width: "200px",
          height: "200px",
          background: "radial-gradient(circle, rgba(217,119,6,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
        {/* Eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            backgroundColor: "#fef3c7",
            border: "1px solid #fde68a",
            borderRadius: "9999px",
            padding: "0.375rem 1rem",
            marginBottom: "1.5rem",
            fontSize: "0.875rem",
            fontWeight: "600",
            color: "#d97706",
          }}
        >
          <CheckCircle size={16} />
          No credit card required
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            fontWeight: "800",
            color: "#1c1917",
            lineHeight: "1.1",
            margin: "0 0 1.25rem 0",
          }}
        >
          Rent out your gear
          <br />
          <span style={{ color: "#d97706" }}>without the chaos</span>
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "#78716c",
            lineHeight: "1.6",
            maxWidth: "600px",
            margin: "0 auto 2.5rem",
          }}
        >
          Stop managing rentals through WhatsApp and mental calendars. MicroRental
          gives solo operators an availability calendar, online booking, and deposit
          collection — for $15/month.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" style={{ fontSize: "1rem", padding: "0.875rem 2rem" }}>
            Start Free Trial
            <ArrowRight size={18} />
          </button>
          <a
            href="#how-it-works"
            className="btn-ghost"
            style={{ fontSize: "1rem", padding: "0.875rem 2rem", textDecoration: "none" }}
          >
            See How It Works
          </a>
        </div>

        {/* Social proof */}
        <p
          style={{
            marginTop: "2.5rem",
            fontSize: "0.9rem",
            color: "#78716c",
          }}
        >
          Trusted by{" "}
          <span style={{ fontWeight: "700", color: "#1c1917" }}>800+</span> solo
          rental operators across the US
        </p>
      </div>
    </section>
  );
}