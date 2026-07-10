import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    "Company": [
      { label: "About Us", href: "/about-us" },
      { label: "Our Journey", href: "/our-journey" },
      { label: "Our Team", href: "/about-us#team" },
      { label: "Careers", href: "/careers" },
    ],
    "Research": [
      { label: "Canfinis Pipeline", href: "/canfinis-pipeline" },
      { label: "TME Platform", href: "/canfinis-pipeline" },
      { label: "CAR-T Program", href: "/canfinis-pipeline" },
      { label: "Publications", href: "#" },
    ],
    "Connect": [
      { label: "Events & News", href: "/events" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Partnerships", href: "/contact-us" },
      { label: "Media Enquiries", href: "/contact-us" },
    ],
  };


  const socials = [
    {
      href: "#",
      label: "LinkedIn",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      href: "#",
      label: "Twitter/X",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      href: "#",
      label: "YouTube",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
          <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="#0a0a0a" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      style={{
        background: "#060606",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      {/* Top red accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "1px",
          background: "linear-gradient(to right, transparent, rgba(196,30,58,0.5), transparent)",
        }}
      />

      {/* Glow top center */}
      <div
        style={{
          position: "absolute",
          top: "-100px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(196,30,58,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* CTA Band */}
      <div
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "48px",
              alignItems: "center",
              padding: "64px 0",
            }}
            className="footer-cta-grid"
          >
            <div>
              <div
                style={{
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--primary)",
                  marginBottom: "14px",
                  fontFamily: "var(--font)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div style={{ width: "28px", height: "1.5px", background: "var(--primary)" }} />
                Partner with Us
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  fontFamily: "var(--font-display)",
                  maxWidth: "620px",
                }}
              >
                Ready to advance{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  oncology research
                </span>{" "}
                together?
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", flexShrink: 0 }}>
              <a href="#contact" className="btn-primary">
                Get In Touch
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="mailto:contact@canfinis.com"
                style={{
                  color: "rgba(255,255,255,0.45)",
                  textDecoration: "none",
                  fontSize: "0.8rem",
                  fontFamily: "var(--font)",
                  textAlign: "center",
                  transition: "color 0.2s",
                }}
                className="footer-email-link"
              >
                contact@canfinis.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container" style={{ position: "relative", zIndex: 1, padding: "64px 56px 0" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "56px",
            marginBottom: "56px",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div style={{ marginBottom: "20px" }}>
              <img
                src="/logo-rev.png"
                alt="CANFINIS"
                style={{ height: "44px", width: "auto", objectFit: "contain" }}
              />
            </div>
            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontWeight: 400,
                lineHeight: 1.8,
                fontSize: "0.875rem",
                maxWidth: "280px",
                marginBottom: "28px",
                fontFamily: "var(--font)",
              }}
            >
              A life sciences start-up pioneering CAR-T cell therapy and tumor microenvironment research for solid tumors across India and Southeast Asia.
            </p>

            {/* Address */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                marginBottom: "24px",
                alignItems: "flex-start",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                width="14"
                height="14"
                style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)", fontFamily: "var(--font)", lineHeight: 1.6 }}>
                Kolkata, West Bengal, India
              </span>
            </div>

            {/* Socials */}
            <div style={{ display: "flex", gap: "10px" }}>
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: "38px",
                    height: "38px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.4)",
                    textDecoration: "none",
                    transition: "all 0.25s ease",
                    borderRadius: "2px",
                  }}
                  className="footer-social"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4
                style={{
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--primary)",
                  marginBottom: "22px",
                  fontFamily: "var(--font)",
                }}
              >
                {group}
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        textDecoration: "none",
                        fontSize: "0.875rem",
                        fontFamily: "var(--font)",
                        fontWeight: 400,
                        transition: "color 0.2s, padding-left 0.2s",
                        display: "inline-block",
                      }}
                      className="footer-link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            padding: "24px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.25)",
              fontSize: "0.78rem",
              fontFamily: "var(--font)",
              fontWeight: 400,
            }}
          >
            © {currentYear} CanFinis Therapeutics Pvt. Ltd. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy Policy", "Terms of Use", "Sitemap"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.25)",
                  fontSize: "0.75rem",
                  textDecoration: "none",
                  fontFamily: "var(--font)",
                  transition: "color 0.2s",
                }}
                className="footer-link"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-social:hover { background: var(--primary) !important; color: #fff !important; border-color: var(--primary) !important; }
        .footer-link:hover { color: rgba(255,255,255,0.75) !important; }
        .footer-email-link:hover { color: rgba(255,255,255,0.7) !important; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
          .footer-cta-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 500px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
