"use client";

import { PlusCircle, CalendarDays, ShoppingCart, Wallet } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: <PlusCircle size={28} color="#d97706" />,
    title: "List your items",
    description:
      "Add your rental inventory — bounce houses, kayaks, cameras, tents. Add photos, pricing, and replacement values.",
  },
  {
    number: "2",
    icon: <CalendarDays size={28} color="#d97706" />,
    title: "Set your availability",
    description:
      "Mark when each item is available or booked. Takes 30 seconds to block out a weekend.",
  },
  {
    number: "3",
    icon: <ShoppingCart size={28} color="#d97706" />,
    title: "Customer books online",
    description:
      "Share your booking link. Customers pick their dates, pay the deposit, and get instant confirmation.",
  },
  {
    number: "4",
    icon: <Wallet size={28} color="#d97706" />,
    title: "Get paid",
    description:
      "Deposits are collected automatically. Show up, deliver the gear, collect the balance. Done.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        backgroundColor: "#ffffff",
        padding: "5rem 1.5rem",
        borderTop: "1px solid #fde68a",
        borderBottom: "1px solid #fde68a",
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
            How It Works
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            Up and running in under 10 minutes
          </h2>
          <p className="section-subtitle">
            No complex setup. No 50-page onboarding guide. Just you, your inventory, and customers who can actually book.
          </p>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2rem",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "0.75rem",
                position: "relative",
              }}
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    display: "none",
                    position: "absolute",
                    top: "2rem",
                    left: "calc(50% + 2rem)",
                    width: "calc(100% - 4rem)",
                    height: "2px",
                    background: "linear-gradient(to right, #fde68a, #fde68a)",
                  }}
                  className="step-connector"
                />
              )}

              {/* Number badge + icon */}
              <div
                style={{
                  width: "4rem",
                  height: "4rem",
                  backgroundColor: "#fef3c7",
                  border: "2px solid #fde68a",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                }}
              >
                {step.icon}
              </div>

              <h3
                style={{
                  fontSize: "1.125rem",
                  fontWeight: "700",
                  color: "#1c1917",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  color: "#78716c",
                  fontSize: "0.9rem",
                  lineHeight: "1.6",
                  margin: 0,
                  maxWidth: "240px",
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .step-connector { display: block !important; }
        }
      `}</style>
    </section>
  );
}