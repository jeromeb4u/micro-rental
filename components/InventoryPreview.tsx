"use client";

import { Star, MapPin } from "lucide-react";

const items = [
  {
    name: "Bounce House — Princess Castle",
    category: "Inflatables",
    price: "$75",
    per: "/day",
    status: "Available",
    statusType: "success",
    location: "Houston, TX",
    gradient: "linear-gradient(135deg, #fde68a 0%, #fcd34d 100%)",
    icon: "🏰",
  },
  {
    name: "Kayak (2-person)",
    category: "Water Sports",
    price: "$40",
    per: "/day",
    status: "Booked",
    statusType: "warning",
    location: "Miami, FL",
    gradient: "linear-gradient(135deg, #93c5fd 0%, #60a5fa 100%)",
    icon: "🛶",
  },
  {
    name: "Party Tent 20x30",
    category: "Events",
    price: "$120",
    per: "/day",
    status: "Available",
    statusType: "success",
    location: "Austin, TX",
    gradient: "linear-gradient(135deg, #a7f3d0 0%, #6ee7b7 100%)",
    icon: "⛺",
  },
];

export default function InventoryPreview() {
  return (
    <section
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
            Your Dashboard
          </p>
          <h2 className="section-heading" style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}>
            See everything at a glance
          </h2>
          <p className="section-subtitle">
            Your inventory, your availability, your money — all in one simple view.
          </p>
        </div>

        {/* Mock UI */}
        <div
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #fde68a",
            borderRadius: "1rem",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(217, 119, 6, 0.08)",
          }}
        >
          {/* Dashboard header */}
          <div
            style={{
              backgroundColor: "#fef3c7",
              borderBottom: "1px solid #fde68a",
              padding: "1rem 1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  width: "2rem",
                  height: "2rem",
                  backgroundColor: "#d97706",
                  borderRadius: "0.375rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span style={{ color: "white", fontWeight: "800", fontSize: "0.875rem" }}>M</span>
              </div>
              <span style={{ fontWeight: "700", color: "#1c1917" }}>MicroRental</span>
              <span
                style={{
                  backgroundColor: "#d97706",
                  color: "white",
                  fontSize: "0.7rem",
                  fontWeight: "700",
                  padding: "0.125rem 0.5rem",
                  borderRadius: "9999px",
                }}
              >
                Dashboard
              </span>
            </div>
            <div style={{ fontSize: "0.8rem", color: "#78716c" }}>
              This week &gt;
            </div>
          </div>

          {/* Items grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "0",
            }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: "1.25rem",
                  borderRight: i < items.length - 1 ? "1px solid #fde68a" : "none",
                  borderBottom: "1px solid #fde68a",
                }}
              >
                {/* Item visual */}
                <div
                  style={{
                    height: "120px",
                    background: item.gradient,
                    borderRadius: "0.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3rem",
                    marginBottom: "1rem",
                  }}
                >
                  {item.icon}
                </div>

                {/* Item info */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontSize: "0.7rem", color: "#78716c", margin: "0 0 0.25rem 0", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      {item.category}
                    </p>
                    <p style={{ fontWeight: "700", color: "#1c1917", margin: "0 0 0.5rem 0", fontSize: "0.95rem" }}>
                      {item.name}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "#78716c", fontSize: "0.8rem" }}>
                      <MapPin size={12} />
                      {item.location}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: "800", color: "#1c1917", fontSize: "1.25rem", margin: "0" }}>
                      {item.price}
                    </p>
                    <p style={{ color: "#78716c", fontSize: "0.75rem", margin: "0" }}>{item.per}</p>
                  </div>
                </div>

                {/* Status */}
                <div style={{ marginTop: "0.75rem" }}>
                  <span
                    className={item.statusType === "success" ? "badge-success" : "badge-warning"}
                    style={item.statusType === "success"
                      ? { backgroundColor: "#d1fae5", color: "#059669", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: "600" }
                      : { backgroundColor: "#fef3c7", color: "#d97706", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: "600" }
                    }
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}