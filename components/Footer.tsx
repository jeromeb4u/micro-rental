"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "#1c1917",
        color: "rgba(255,255,255,0.7)",
        padding: "3rem 1.5rem 2rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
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
                  color: "#ffffff",
                }}
              >
                MicroRental
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.9rem" }}>
              Rent smart. Sleep better.
            </p>
          </div>

          {/* Links */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "2rem",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <p style={{ color: "#ffffff", fontWeight: "600", margin: "0 0 0.5rem 0", fontSize: "0.9rem" }}>
                Product
              </p>
              {["Features", "Pricing", "How It Works", "Dashboard"].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                >
                  {link}
                </a>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <p style={{ color: "#ffffff", fontWeight: "600", margin: "0 0 0.5rem 0", fontSize: "0.9rem" }}>
                Company
              </p>
              {["About", "Blog", "Contact", "Privacy Policy", "Terms of Service"].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    textDecoration: "none",
                    fontSize: "0.85rem",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem" }}>
          <p style={{ textAlign: "center", fontSize: "0.8rem", margin: 0 }}>
            &copy; {currentYear} MicroRental. Built for solo operators, by solo operators.
          </p>
        </div>
      </div>
    </footer>
  );
}