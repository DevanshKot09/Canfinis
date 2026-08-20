"use client";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const INFO_ITEMS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
    label: "Email",
    value: "contact@canfinis.com",
    href: "mailto:contact@canfinis.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
      </svg>
    ),
    label: "Phone",
    value: "+91 8861410623",
    href: "tel:+918861410623",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    label: "Hours",
    value: "Mon – Sat: 8:00 – 18:00 | Sun: Closed",
    href: null,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
    label: "Location",
    value: "Kolkata, West Bengal, India",
    href: null,
  },
];

export default function ContactSection() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section
      id="contact"
      style={{ padding: "80px 0 100px", background: "var(--bg)", overflow: "hidden", position: "relative" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "44px" }}>
          <div className="section-tag" style={{ justifyContent: "center", marginBottom: "20px" }}>
            Get In Touch
          </div>
          <h2
            style={{
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 700,
              color: "var(--text)",
              lineHeight: 1.05,
              marginBottom: "20px",
              letterSpacing: "-0.03em",
              fontFamily: "var(--font-display)",
            }}
          >
            Let&apos;s{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Connect
            </span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontWeight: 400,
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.8,
              fontSize: "1rem",
              fontFamily: "var(--font)",
            }}
          >
            Interested in collaboration, partnerships, or learning more about our research? We&apos;d love to hear from you.
          </p>
        </div>

        <div
          ref={ref}
          style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "64px", alignItems: "start" }}
          className="contact-grid"
        >
          {/* Info */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-32px)",
              transition: "all 0.8s ease",
            }}
          >
            <h3 style={{ fontSize: "1.4rem", fontWeight: 500, color: "var(--text)", marginBottom: "32px" }}>
              Contact Information
            </h3>

            {INFO_ITEMS.map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  marginBottom: "24px",
                  padding: "20px",
                  border: "1px solid var(--border)",
                  background: "var(--bg-warm)",
                  transition: "all 0.3s ease",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-20px)",
                  transitionDelay: `${0.15 + i * 0.1}s`,
                }}
                className="contact-info-item"
              >
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "rgba(196,30,58,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    flexShrink: 0,
                    borderRadius: "2px",
                    border: "1px solid rgba(196,30,58,0.12)",
                    transition: "all 0.3s ease",
                  }}
                  className="contact-icon"
                >
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.68rem", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a href={item.href} style={{ color: "var(--text)", textDecoration: "none", fontWeight: 400, fontSize: "0.9rem", transition: "color 0.2s" }}
                       className="contact-link">
                      {item.value}
                    </a>
                  ) : (
                    <span style={{ color: "var(--text)", fontWeight: 400, fontSize: "0.9rem" }}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Social */}
            <div style={{ marginTop: "32px" }}>
              <div style={{ fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>
                Follow Us
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                {[
                  { label: "Facebook", icon: "f", href: "#" },
                  { label: "LinkedIn", icon: "in", href: "#" },
                  { label: "Twitter", icon: "𝕏", href: "#" },
                  { label: "YouTube", icon: "▶", href: "#" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1.5px solid var(--border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-muted)",
                      textDecoration: "none",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      transition: "all 0.25s ease",
                    }}
                    className="social-btn"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(32px)",
              transition: "all 0.8s ease 0.2s",
            }}
          >
            {submitted ? (
              <div
                style={{
                  background: "rgba(5,150,105,0.08)",
                  border: "1px solid rgba(5,150,105,0.2)",
                  borderLeft: "4px solid #059669",
                  padding: "32px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>✅</div>
                <h3 style={{ fontWeight: 600, color: "#059669", marginBottom: "8px" }}>Message Sent!</h3>
                <p style={{ color: "var(--text-muted)", fontWeight: 300 }}>We&apos;ll get back to you within 1-2 business days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full Name"
                      className="contact-input"
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="email@example.com"
                      className="contact-input"
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="How can we help you?"
                    className="contact-input"
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your inquiry..."
                    rows={6}
                    className="contact-input"
                    style={{ resize: "vertical", minHeight: "140px" }}
                  />
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center", padding: "16px", fontSize: "0.9rem", letterSpacing: "0.06em" }}
                >
                  Send Message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-info-item:hover { border-color: rgba(196,30,58,0.25); background: #fff; }
        .contact-info-item:hover .contact-icon { background: var(--primary) !important; color: #fff !important; border-color: var(--primary) !important; }
        .contact-link:hover { color: var(--primary) !important; }
        .social-btn:hover { background: var(--primary); color: #fff !important; border-color: var(--primary); transform: translateY(-2px); }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
