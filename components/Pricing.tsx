"use client";

import { Check } from "lucide-react";

const plans = [
  {
    name: "Solo",
    price: "$15",
    period: "/month",
    description: "Everything you need to get started and manage your growing rental business.",
    features: [
      "Up to 20 rental items",
      "Online booking page",
      "Deposit collection",
      "Availability calendar",
      "Inventory tracker",
      "Email support",
    ],
    cta: "Start Free Trial",
    featured: false,
  },
  {
    name: "Growth",
    price: "$29",
    period: "/month",
    description: "For operators who are scaling up and need more flexibility and faster support.",
    features: [
      "Unlimited rental items",
      "Online booking page",
      "Deposit collection",
      "Availability calendar",
      "Inventory tracker",
      "SMS confirmations",
      "Priority support",
    ],
    cta: "Start Free Trial",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{
        backgroundColor: "#fffbeb",
        padding: "5rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
            Pricing
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            Simple pricing, no surprises
          </h2>
          <p className="section-subtitle">
            Start free for 14 days. No credit card required. Cancel anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "start",
          }}
        >
          {plans.map((plan, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "#ffffff",
                border: plan.featured ? "2px solid #d97706" : "1px solid #fde68a",
                borderRadius: "1rem",
                padding: "2rem",
                position: "relative",
                boxShadow: plan.featured ? "0 12px 40px rgba(217, 119, 6, 0.15)" : "0 4px 12px rgba(217, 119, 6, 0.06)",
              }}
            >
              {/* Badge */}
              {plan.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: "-0.75rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    backgroundColor: "#d97706",
                    color: "white",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    padding: "0.25rem 1rem",
                    borderRadius: "9999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Most Popular
                </div>
              )}

              {/* Plan name */}
              <p
                style={{
                  color: plan.featured ? "#d97706" : "#78716c",
                  fontWeight: "700",
                  fontSize: "0.875rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  margin: "0 0 0.75rem 0",
                }}
              >
                {plan.name}
              </p>

              {/* Price */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem", marginBottom: "0.75rem" }}>
                <span
                  style={{
                    fontSize: "3rem",
                    fontWeight: "800",
                    color: "#1c1917",
                    lineHeight: "1",
                  }}
                >
                  {plan.price}
                </span>
                <span
                  style={{
                    color: "#78716c",
                    fontSize: "1rem",
                  }}
                >
                  {plan.period}
                </span>
              </div>

              {/* Description */}
              <p
                style={{
                  color: "#78716c",
                  fontSize: "0.9rem",
                  lineHeight: "1.6",
                  margin: "0 0 1.5rem 0",
                }}
              >
                {plan.description}
              </p>

              {/* CTA */}
              <button
                className="btn-primary"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  marginBottom: "1.5rem",
                  backgroundColor: plan.featured ? "#d97706" : "#1c1917",
                }}
              >
                {plan.cta}
              </button>

              {/* Features */}
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                    <Check
                      size={18}
                      color="#059669"
                      style={{ flexShrink: 0, marginTop: "0.125rem" }}
                    />
                    <span style={{ color: "#1c1917", fontSize: "0.9rem" }}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p
          style={{
            textAlign: "center",
            marginTop: "2.5rem",
            color: "#78716c",
            fontSize: "0.875rem",
          }}
        >
          EZRentOut charges $89/month for their construction-focused software. MicroRental
          gives you more — at a fraction of the cost.
        </p>
      </div>
    </section>
  );
}