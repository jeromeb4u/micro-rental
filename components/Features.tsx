"use client";

import { Calendar, Globe, Shield, CreditCard, Package, MessageSquare } from "lucide-react";

const features = [
  {
    icon: <Calendar size={28} color="#d97706" />,
    title: "Availability Calendar",
    description:
      "See exactly what's booked and what's free at a glance. No more double-bookings or awkward 'I forgot' moments.",
  },
  {
    icon: <Globe size={28} color="#d97706" />,
    title: "Online Booking Page",
    description:
      "Share a link with customers so they can see availability and book themselves — even at 10pm.",
  },
  {
    icon: <Shield size={28} color="#d97706" />,
    title: "Damage Waiver Option",
    description:
      "Offer customers a damage waiver at checkout. Protects both of you and adds a small revenue stream.",
  },
  {
    icon: <CreditCard size={28} color="#d97706" />,
    title: "Deposit Collection",
    description:
      "Collect deposits automatically when bookings are made. No more chasing people for deposits the day before.",
  },
  {
    icon: <Package size={28} color="#d97706" />,
    title: "Inventory Tracker",
    description:
      "Keep a simple list of everything you rent out — with condition notes, photos, and replacement values.",
  },
  {
    icon: <MessageSquare size={28} color="#d97706" />,
    title: "SMS Confirmations",
    description:
      "Customers get a text message confirming their booking with pickup time, location, and what to bring.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      style={{
        backgroundColor: "#fffbeb",
        padding: "5rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p
            style={{
              color: "#d97706",
              fontWeight: "700",
              fontSize: "0.875rem",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.75rem",
            }}
          >
            Features
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            Everything you need,
            <br />
            nothing you don't
          </h2>
          <p className="section-subtitle">
            Built for solo operators who want real functionality without the enterprise
            complexity.
          </p>
        </div>

        {/* Feature grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  width: "3rem",
                  height: "3rem",
                  backgroundColor: "#ffffff",
                  border: "1px solid #fde68a",
                  borderRadius: "0.625rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {f.icon}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: "700",
                    color: "#1c1917",
                    marginBottom: "0.375rem",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    color: "#78716c",
                    fontSize: "0.9rem",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}