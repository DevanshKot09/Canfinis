"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

export default function OurJourneyPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  const TIMELINE_EVENTS = [
    {
      year: "2021",
      title: "Incorporation & MCF Registration",
      desc: "CanFinis Therapeutics Pvt Ltd was officially incorporated, complying with all Ministry of Corporate Affairs (MCA) regulations in India to set up a formal entity for translational oncology research.",
    },
    {
      year: "2022",
      title: "State-of-the-art Lab Setup",
      desc: "Established our advanced laboratory at the RISE Foundation, hosted in the premier IISER Kolkata research campus. Equipped with high-end bio-incubators, analytical cell counters, and research accelerators.",
    },
    {
      year: "2023",
      title: "TME Platform Deployment",
      desc: "Successfully validated our ex vivo Tumor Microenvironment (TME) Platform, demonstrating clinical predictability for standard-of-care drugs and candidate molecules.",
    },
    {
      year: "2024",
      title: "Global Validation & AACR",
      desc: "Presented advanced clinical datasets and research paradigms at the American Association for Cancer Research (AACR) in San Diego and the CTCR conference in Pune.",
    },
    {
      year: "2025+",
      title: "Poised for Clinical Trials",
      desc: "Entering pre-clinical IND stages and establishing strategic pharmaceutical partnerships for clinical-ready CAR-T programs targeting GI solid tumors.",
    },
  ];

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Our Journey"
          subtitle="How we grew from a startup vision to a leading developer of cell therapies."
          breadcrumbs={[{ label: "Our Journey" }]}
        />
      </div>

      {/* 1. Main Story Section */}
      <section style={{ padding: "80px 0 60px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 1.8fr",
              gap: "64px",
              alignItems: "start",
            }}
            className="journey-grid"
          >
            <div>
              <div className="section-tag" style={{ marginBottom: "20px" }}>
                Our Roots
              </div>
              <h2
                style={{
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  fontFamily: "var(--font-display)",
                  marginBottom: "24px",
                }}
              >
                Revolutionizing <span className="highlight-shimmer">Cancer Care</span>
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--text)",
                  lineHeight: 1.8,
                  fontFamily: "var(--font)",
                  margin: 0,
                  textAlign: "justify",
                }}
              >
                At CanFinis, our journey began with a vision to revolutionize cancer treatment through innovative CAR-T therapy. Fueled by a passion for impact, we’ve pursued excellence in science, overcoming challenges to provide personalized, affordable treatments for hematological and solid cancers.
              </p>
            </div>
            <div>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "4px",
                  boxShadow: "0 24px 64px rgba(196,30,58,0.15)",
                  border: "1px solid var(--border)",
                  marginBottom: "24px",
                }}
              >
                <img
                  src="/iiser-kolkata-lab.png"
                  alt="CanFinis Advanced Research Laboratory at IISER Kolkata RISE Foundation"
                  style={{
                    width: "100%",
                    height: "280px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                  }}
                  className="lab-img-hover"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(6,6,6,0.75) 0%, transparent 60%)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "20px",
                    right: "20px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      color: "var(--primary)",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    RISE Foundation · IISER Kolkata
                  </span>
                  <h3
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#fff",
                      lineHeight: 1.3,
                      margin: 0,
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    State-of-the-Art Oncology Research Lab
                  </h3>
                </div>
              </div>
              <div
                style={{
                  background: "var(--bg-section)",
                  border: "1px solid var(--border)",
                  padding: "28px 32px",
                  borderRadius: "4px",
                  borderLeft: "3px solid var(--primary)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.75,
                    margin: 0,
                    textAlign: "justify",
                  }}
                >
                  Equipped with cutting-edge technology and hosted within a leading academic environment, the lab supports innovative research and facilitates collaboration with top scientists and clinicians across multiple institutes and hospitals. The strategic location at IISER Kolkata provides CanFinis with access to a robust network of scientific expertise and resources, fostering an environment conducive to breakthroughs in cancer treatment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Pillars of Identity */}
      <section style={{ padding: "60px 0 80px", background: "var(--bg-section)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
            }}
            className="journey-pillars-grid"
          >
            {/* Registered Company */}
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                padding: "48px 40px",
                borderRadius: "4px",
                boxShadow: "var(--shadow-sm)",
              }}
              className="card-glow"
            >
              <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "rgba(196,30,58,0.08)",
                    border: "1px solid rgba(196,30,58,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    flexShrink: 0,
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <line x1="9" y1="9" x2="15" y2="9" />
                    <line x1="9" y1="13" x2="15" y2="13" />
                    <line x1="9" y1="17" x2="13" y2="17" />
                  </svg>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "12px",
                    }}
                  >
                    Registered Company
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem", textAlign: "justify" }}>
                    CanFinis Therapeutics is a private limited company incorporated in 2021 and registered with the Ministry of Corporate Affairs (MCA) in India. As a legally recognized entity, we comply with all regulatory requirements set forth by the MCA. Our corporate filings, financial records, and official registrations are fully transparent and accessible through the MCA's official portal.
                  </p>
                </div>
              </div>
            </div>

            {/* Qualified Researchers */}
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                padding: "48px 40px",
                borderRadius: "4px",
                boxShadow: "var(--shadow-sm)",
              }}
              className="card-glow"
            >
              <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    background: "rgba(196,30,58,0.08)",
                    border: "1px solid rgba(196,30,58,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    flexShrink: 0,
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "12px",
                    }}
                  >
                    Qualified Researchers
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem", textAlign: "justify" }}>
                    At CanFinis Therapeutics, our team includes globally renowned scientists who bring unparalleled expertise to oncology and cell therapy. Recognized for their groundbreaking research and contributions to cancer treatment, they play a pivotal role in advancing our innovative approaches, integrating profound knowledge with international insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Timeline */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 60px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Timeline
            </div>
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: 700,
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              How We Started CanFinis
            </h2>
          </div>

          <div
            style={{
              position: "relative",
              maxWidth: "800px",
              margin: "0 auto",
            }}
          >
            {/* Center line */}
            <div
              style={{
                position: "absolute",
                left: "40px",
                top: "0",
                bottom: "0",
                width: "2px",
                background: "var(--border)",
              }}
            />

            {TIMELINE_EVENTS.map((event, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: "32px",
                  marginBottom: "48px",
                  position: "relative",
                }}
                className="timeline-item"
              >
                {/* Year Badge */}
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: "var(--bg)",
                    border: "2px solid var(--primary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary)",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    zIndex: 2,
                    boxShadow: "var(--shadow-sm)",
                    flexShrink: 0,
                  }}
                >
                  {event.year}
                </div>

                {/* Content box */}
                <div
                  style={{
                    background: "#fff",
                    border: "1px solid var(--border)",
                    padding: "30px",
                    borderRadius: "4px",
                    boxShadow: "var(--shadow-sm)",
                    flex: 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "10px",
                    }}
                  >
                    {event.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.7, margin: 0, textAlign: "justify" }}>
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .journey-grid, .journey-pillars-grid {
          display: grid;
        }
        .lab-img-hover:hover {
          transform: scale(1.04);
        }
        @media (max-width: 900px) {
          .journey-grid, .journey-pillars-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </main>
  );
}
