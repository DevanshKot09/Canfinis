"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

export default function CareersPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Research Scientist - Immunology / Cell Biology",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        email: "",
        phone: "",
        position: "Research Scientist - Immunology / Cell Biology",
        message: "",
      });
    }, 4000);
  };

  const POSITIONS = [
    {
      title: "Research Scientist — Immunology & Cell Biology",
      location: "IISER Kolkata (RISE Foundation)",
      type: "Full-Time",
      desc: "Lead preclinical validation trials of our novel CAR-T constructs. Requires Ph.D. in Life Sciences/Immunology, deep expertise in cell isolation, cloning, transduction, and flow cytometry.",
    },
    {
      title: "Senior Research Associate — CAR-T Constructs",
      location: "IISER Kolkata (RISE Foundation)",
      type: "Full-Time",
      desc: "Perform molecular biology operations, design viral vector construct assemblies, and handle cell maintenance. Requires M.Sc./M.Tech. in Biotechnology with 2+ years of hands-on wet-lab experience.",
    },
    {
      title: "Bioinformatics Research Analyst",
      location: "Remote / Hybrid (Kolkata)",
      type: "Part-Time / Consultant",
      desc: "Analyze next-generation sequencing datasets and tumor profiling panels to identify patient-specific antigens and tumor microenvironment profiles.",
    },
  ];

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Careers"
          subtitle="Shape the future of cell therapy and oncology research with us."
          breadcrumbs={[{ label: "Careers" }]}
        />
      </div>

      {/* 1. Intro Section */}
      <section style={{ padding: "80px 0 60px" }}>
        <div className="container">
          {/* Culture image — full width showcase */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "4px",
              boxShadow: "0 24px 80px rgba(196,30,58,0.18)",
              border: "1px solid var(--border)",
              marginBottom: "56px",
              height: "420px",
            }}
          >
            <img
              src="/biotech-careers.png"
              alt="CanFinis Research Team at IISER Kolkata RISE Foundation"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                objectPosition: "center 30%",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(120deg, rgba(6,6,6,0.7) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "56px",
                transform: "translateY(-50%)",
                maxWidth: "500px",
              }}
            >
              <div
                className="section-tag"
                style={{
                  color: "var(--primary)",
                  border: "1px solid rgba(196,30,58,0.3)",
                  background: "rgba(196,30,58,0.1)",
                  marginBottom: "16px",
                }}
              >
                Work With Us
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 4vw, 3rem)",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  fontFamily: "var(--font-display)",
                  marginBottom: "16px",
                  textShadow: "0 2px 20px rgba(0,0,0,0.5)",
                }}
              >
                Join the{" "}
                <span style={{ color: "var(--primary)" }}>Oncology Revolution</span>
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.7,
                  margin: 0,
                  textShadow: "0 1px 8px rgba(0,0,0,0.4)",
                }}
              >
                Engineering next-generation CAR-T cell therapies alongside the brightest minds in oncology.
              </p>
            </div>
          </div>

          {/* Two-column paragraph area */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px",
              alignItems: "start",
            }}
            className="careers-intro-grid"
          >
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text)",
                lineHeight: 1.8,
                fontFamily: "var(--font)",
                textAlign: "justify",
                margin: 0,
              }}
            >
              At CanFinis, we believe that revolutionary science begins with passionate people. We are setting up a state-of-the-art oncology laboratory at the RISE Foundation, IISER Kolkata, to engineer next-generation CAR-T cell therapies targeting solid tumors.
            </p>
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text-muted)",
                lineHeight: 1.8,
                fontFamily: "var(--font)",
                textAlign: "justify",
                margin: 0,
              }}
            >
              If you are driven by scientific curiosity, research excellence, and patient impact, we welcome you to explore our open positions and become part of a mission to make cancer treatment more accessible and effective for all.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Open Positions */}
      <section style={{ padding: "60px 0 80px", background: "var(--bg-section)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 56px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Job Openings
            </div>
            <h3
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.01em",
                margin: 0,
              }}
            >
              Current Opportunities
            </h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "900px", margin: "0 auto" }}>
            {POSITIONS.map((pos, idx) => (
              <div
                key={idx}
                style={{
                  background: "#fff",
                  border: "1px solid var(--border)",
                  padding: "36px 40px",
                  borderRadius: "4px",
                  boxShadow: "var(--shadow-sm)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "32px",
                }}
                className="position-card"
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.68rem",
                        color: "var(--primary)",
                        background: "rgba(196,30,58,0.08)",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        padding: "4px 10px",
                        textTransform: "uppercase",
                        border: "1px solid rgba(196,30,58,0.15)",
                      }}
                    >
                      {pos.location}
                    </span>
                    <span
                      style={{
                        fontSize: "0.68rem",
                        color: "var(--text-muted)",
                        background: "rgba(0,0,0,0.03)",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        padding: "4px 10px",
                      }}
                    >
                      {pos.type}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontSize: "1.25rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "12px",
                      lineHeight: 1.3,
                    }}
                  >
                    {pos.title}
                  </h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
                    {pos.desc}
                  </p>
                </div>
                <a
                  href="#apply-form"
                  className="btn-outline"
                  style={{
                    padding: "12px 24px",
                    fontSize: "0.8rem",
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                  }}
                  onClick={() => setForm({ ...form, position: pos.title })}
                >
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Apply Form */}
      <section id="apply-form" style={{ padding: "80px 0" }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Application
            </div>
            <h3
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.01em",
                margin: 0,
              }}
            >
              Send Us Your CV
            </h3>
            <p style={{ color: "var(--text-muted)", marginTop: "12px", fontSize: "0.95rem" }}>
              Submit your profile and cover letter. We will review your application and get in touch shortly.
            </p>
          </div>

          {submitted ? (
            <div
              style={{
                background: "rgba(5,150,105,0.08)",
                border: "1px solid rgba(5,150,105,0.2)",
                borderLeft: "4px solid #059669",
                padding: "40px",
                textAlign: "center",
                borderRadius: "4px",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📄</div>
              <h3 style={{ fontWeight: 600, color: "#059669", marginBottom: "8px" }}>Application Received!</h3>
              <p style={{ color: "var(--text-muted)", margin: 0, fontSize: "0.95rem" }}>
                Thank you for applying. Our talent acquisition team will review your CV and respond if your profile matches our requirements.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{
                background: "var(--bg-section)",
                border: "1px solid var(--border)",
                padding: "40px",
                borderRadius: "4px",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="contact-input"
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="contact-input"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="contact-input"
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                    Position *
                  </label>
                  <select
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="contact-input"
                    style={{ background: "#fff" }}
                  >
                    <option>Research Scientist — Immunology &amp; Cell Biology</option>
                    <option>Senior Research Associate — CAR-T Constructs</option>
                    <option>Bioinformatics Research Analyst</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                  Attach CV / Resume (Simulated) *
                </label>
                <div
                  style={{
                    border: "1.5px dashed var(--border)",
                    padding: "24px",
                    textAlign: "center",
                    background: "#fff",
                    cursor: "pointer",
                  }}
                >
                  <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>📎</span>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                    Click to drag &amp; drop your PDF resume here
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: "30px" }}>
                <label style={{ display: "block", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
                  Cover Letter / Brief Notes
                </label>
                <textarea
                  placeholder="Tell us why you are interested in joining CanFinis..."
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="contact-input"
                  style={{ resize: "vertical", minHeight: "120px" }}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center", padding: "16px" }}
              >
                Submit Application
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />

      <style>{`
        .careers-intro-grid {
          display: grid;
        }
        @media (max-width: 900px) {
          .careers-intro-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .position-card {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 20px !important;
          }
        }
      `}</style>
    </main>
  );
}
