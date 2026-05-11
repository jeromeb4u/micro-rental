"use client";

import { MessageSquare, AlertTriangle, Calendar } from "lucide-react";

const problems = [
  {
    icon: <MessageSquare size={32} color="#d97706" />,
    title: "WhatsApp chaos",
    description:
      "Customers text you at 9pm asking about availability. You respond, forget, then get duplicate messages. Booking details get lost in a sea of chat threads.",
  },
  {
    icon: <AlertTriangle size={32} color="#d97706" />,
    title: "Double-bookings happen",
    description:
      "You're human. You forgot you already promised the bounce house to the Smiths on Saturday. Now you have two families expecting the same thing.",
  },
  {
    icon: <Calendar size={32} color="#d97706" />,
    title: "The mental load is real",
    description:
      "You wake up at 3am trying to remember if the kayak is available next Saturday. You shouldn't need a project manager to rent out folding tables.",
  },
];

export default function Problem() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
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
            The Problem
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            Running a rental business on vibes
            <br />
            and good intentions doesn't scale
          </h2>
        </div>

        {/* Problem cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {problems.map((p, i) => (
            <div key={i} className="card" style={{ borderColor: "#fde68a", borderWidth: "1px" }}>
              <div
                style={{
                  width: "3.5rem",
                  height: "3.5rem",
                  backgroundColor: "#fef3c7",
                  borderRadius: "0.75rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                }}
              >
                {p.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  color: "#1c1917",
                  marginBottom: "0.5rem",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  color: "#78716c",
                  lineHeight: "1.6",
                  fontSize: "0.95rem",
                  margin: 0,
                }}
              >
                {p.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p
          style={{
            textAlign: "center",
            marginTop: "3rem",
            fontSize: "1rem",
            color: "#78716c",
            maxWidth: "500px",
            margin: "3rem auto 0",
            padding: "1.5rem",
            backgroundColor: "#fffbeb",
            borderRadius: "0.75rem",
            border: "1px solid #fde68a",
          }}
        >
          <span style={{ color: "#d97706", fontWeight: "700" }}>Sound familiar?</span>{" "}
          You started your rental side-hustle to make extra money — not to become a
          spreadsheet wizard or a 24/7 customer service agent.
        </p>
      </div>
    </section>
  );
}