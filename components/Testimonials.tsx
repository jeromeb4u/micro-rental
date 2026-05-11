"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "I was managing four bounce houses through a WhatsApp group. It was a disaster. Now I just send a link and everything is handled. Took maybe 20 minutes to set up.",
    name: "Maria Gonzalez",
    role: "Bounce house operator — Houston, TX",
    rating: 5,
    initials: "MG",
    color: "#fde68a",
  },
  {
    quote:
      "I'm a solo videographer who rents out backup gear when I'm not using it. MicroRental keeps track of who has what and when it's due back. I used to miss these bookings constantly.",
    name: "Dave Thornton",
    role: "Camera gear owner — Portland, OR",
    rating: 5,
    initials: "DT",
    color: "#93c5fd",
  },
  {
    quote:
      "I rent kayaks on weekends from my house. I was using a paper calendar and a Venmo request. Now I have an actual booking page and I haven't had a single double-booking since switching.",
    name: "Chen Ramirez",
    role: "Kayak rental operator — Miami, FL",
    rating: 5,
    initials: "CR",
    color: "#a7f3d0",
  },
];

export default function Testimonials() {
  return (
    <section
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
            Real Stories
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            Solo operators who made the switch
          </h2>
        </div>

        {/* Testimonial cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: "0.125rem" }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={16}
                    color="#d97706"
                    fill="#d97706"
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  color: "#1c1917",
                  fontSize: "0.95rem",
                  lineHeight: "1.7",
                  margin: 0,
                  fontStyle: "italic",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Person */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.5rem" }}>
                <div
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "50%",
                    backgroundColor: t.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "700",
                    color: "#1c1917",
                    fontSize: "0.875rem",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p style={{ fontWeight: "700", color: "#1c1917", margin: 0, fontSize: "0.9rem" }}>
                    {t.name}
                  </p>
                  <p style={{ color: "#78716c", margin: 0, fontSize: "0.8rem" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}