"use client";

import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section
      style={{
        backgroundColor: "#d97706",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: "800",
            color: "#ffffff",
            lineHeight: "1.1",
            margin: "0 0 1.25rem 0",
          }}
        >
          Ready to stop managing rentals with sticky notes?
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: "1.125rem",
            lineHeight: "1.6",
            margin: "0 0 2.5rem 0",
          }}
        >
          Join 800+ solo operators who run their rental business with MicroRental.
          Set up in 10 minutes, start accepting bookings today.
        </p>
        <button
          style={{
            backgroundColor: "#ffffff",
            color: "#d97706",
            padding: "0.875rem 2.5rem",
            borderRadius: "0.5rem",
            fontWeight: "700",
            fontSize: "1rem",
            border: "none",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.2s ease",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
          }}
        >
          Start Free Trial
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}