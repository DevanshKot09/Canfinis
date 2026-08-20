"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import PipelineSection from "@/components/PipelineSection";
import Footer from "@/components/Footer";

export default function CanfinisPipelinePage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  const TABLE_DATA = [
    {
      product: "CF-003",
      desc: "Metastatic Gastric Cancers",
      y2026: "Manufacturing & Phase I",
      y2027: "Phase II",
      y2028: "Approval",
      y2029: "Commercial",
      isPrimary: true,
    },
    {
      product: "CF-005",
      desc: "Primary Gastric Cancers",
      y2026: "Preclinical Stage",
      y2027: "Manufacturing",
      y2028: "Phase I & Phase IIa",
      y2029: "Phase IIb Study",
      isPrimary: false,
    },
    {
      product: "CF-007",
      desc: "Metastatic Cancer in the Peritoneal Cavity",
      y2026: "Early Preclinical",
      y2027: "Preclinical Validation",
      y2028: "Manufacturing Setup",
      y2029: "Phase I Launch",
      isPrimary: false,
    },
    {
      product: "CF-009",
      desc: "Mesothelioma & Lung Cancer",
      y2026: "Target Selection",
      y2027: "Discovery & Lead IDs",
      y2028: "Preclinical POC",
      y2029: "IND-Enabling Studies",
      isPrimary: false,
    },
    {
      product: "CF-011",
      desc: "Metastatic Prostate Cancer",
      y2026: "Target Selection",
      y2027: "Discovery & Lead IDs",
      y2028: "Preclinical POC",
      y2029: "IND-Enabling Studies",
      isPrimary: false,
    },
  ];

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="Canfinis Pipeline"
          subtitle="Engineered therapeutics programs poised for clinical entry."
          breadcrumbs={[{ label: "Canfinis Pipeline" }]}
        />
      </div>

      {/* 1. Value Proposition Section */}
      <section style={{ padding: "80px 0 60px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.2fr",
              gap: "64px",
              alignItems: "center",
            }}
            className="pipeline-intro-grid"
          >
            <div>
              <div className="section-tag" style={{ marginBottom: "20px" }}>
                Asset Development
              </div>
              <h2
                style={{
                  fontSize: "2.4rem",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  fontFamily: "var(--font-display)",
                  marginBottom: "20px",
                }}
              >
                Advanced <span className="highlight-shimmer">CAR-T Programs</span>
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--text)",
                  lineHeight: 1.8,
                  fontFamily: "var(--font)",
                  marginBottom: "20px",
                  textAlign: "justify",
                }}
              >
                CanFinis Therapeutics stands out with its Advanced CAR-T Product, poised for a potential gastro-intestinal cancer clinical trial soon, demonstrating our ability to rapidly bring cutting-edge cell therapies to market.
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.8,
                  fontFamily: "var(--font)",
                  textAlign: "justify",
                  margin: 0,
                }}
              >
                In addition, our robust pipeline includes 4 other CAR-T products in various stages of development, showcasing a diverse and expanding oncology portfolio. This combination of clinical readiness and pipeline depth represents significant near-term and long-term growth opportunities.
              </p>
            </div>
            {/* CAR-T Illustration Image */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "4px",
                  boxShadow: "0 24px 80px rgba(196,30,58,0.2)",
                  border: "1px solid var(--border)",
                }}
              >
                <img
                  src="/cart-cell-therapy.png"
                  alt="CAR-T Cell attacking Solid Tumor — CanFinis Therapeutics Research"
                  style={{
                    width: "100%",
                    height: "360px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                  }}
                  className="pipeline-img-hover"
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(6,6,6,0.7) 0%, transparent 55%)",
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
                      marginBottom: "4px",
                    }}
                  >
                    CAR-T Cell Therapy — Scientific Visualization
                  </span>
                  <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.75)", margin: 0, lineHeight: 1.4 }}>
                    Engineered T-cells targeting solid tumor antigens
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Development Timeline */}
      <section style={{ padding: "80px 0 100px", background: "var(--bg-section)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto 60px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Development Timeline
            </div>
            <h3
              style={{
                fontSize: "clamp(2rem, 4vw, 2.6rem)",
                fontWeight: 700,
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Therapeutics Launch Schedule
            </h3>
            <p style={{ color: "var(--text-muted)", marginTop: "14px", fontSize: "0.95rem", lineHeight: 1.7 }}>
              Our projected clinical progression phases from preclinical target selection to final approval.
            </p>
          </div>

          {/* Year Header Bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "280px 1fr",
              gap: "0",
              marginBottom: "12px",
              paddingLeft: "0",
            }}
            className="tl-header-row"
          >
            <div />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                paddingLeft: "16px",
              }}
              className="tl-year-labels"
            >
              {["2026", "2027", "2028", "2029"].map((yr) => (
                <div
                  key={yr}
                  style={{
                    textAlign: "center",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "var(--text-light)",
                    textTransform: "uppercase",
                    fontFamily: "var(--font)",
                    paddingBottom: "8px",
                  }}
                >
                  {yr}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {TABLE_DATA.map((row) => {
              const getTheme = (phaseText: string) => {
                const text = phaseText.toLowerCase();
                if (text.includes("commercial") || text.includes("approval")) {
                  return { bg: "rgba(5,150,105,0.10)", color: "#059669", border: "rgba(5,150,105,0.25)", ring: "rgba(5,150,105,0.3)" };
                }
                if (text.includes("phase i") || text.includes("phase ii") || text.includes("launch")) {
                  return { bg: "rgba(196,30,58,0.08)", color: "var(--primary)", border: "rgba(196,30,58,0.22)", ring: "rgba(196,30,58,0.25)" };
                }
                if (text.includes("preclinical") || text.includes("manufacturing") || text.includes("validation") || text.includes("early")) {
                  return { bg: "rgba(217,119,6,0.09)", color: "#d97706", border: "rgba(217,119,6,0.25)", ring: "rgba(217,119,6,0.28)" };
                }
                return { bg: "rgba(107,114,128,0.07)", color: "#6b7280", border: "rgba(107,114,128,0.2)", ring: "rgba(107,114,128,0.2)" };
              };

              const phases = [
                { year: "2026", label: row.y2026 },
                { year: "2027", label: row.y2027 },
                { year: "2028", label: row.y2028 },
                { year: "2029", label: row.y2029 },
              ];

              // Determine card accent from first phase
              const accentTheme = getTheme(row.y2026);

              return (
                <div
                  key={row.product}
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--border)",
                    borderRadius: "16px",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                    padding: "28px 32px",
                    display: "grid",
                    gridTemplateColumns: "280px 1fr",
                    gap: "0",
                    alignItems: "center",
                    position: "relative",
                    overflow: "hidden",
                    transition: "box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
                  }}
                  className="pipeline-card-item"
                >
                  {/* Accent left strip */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: "4px",
                      background: row.isPrimary
                        ? "linear-gradient(180deg, var(--primary), #ff4d6d)"
                        : `linear-gradient(180deg, ${accentTheme.color}, ${accentTheme.color}88)`,
                      borderRadius: "16px 0 0 16px",
                    }}
                  />

                  {/* Left panel: Product & Indication */}
                  <div style={{ paddingLeft: "20px", borderRight: "1px solid var(--border)", paddingRight: "32px" }}>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "4px 12px",
                        background: "rgba(196,30,58,0.06)",
                        color: "var(--primary)",
                        borderRadius: "100px",
                        fontWeight: 700,
                        fontSize: "0.75rem",
                        fontFamily: "var(--font)",
                        letterSpacing: "0.08em",
                        marginBottom: "10px",
                        border: "1px solid rgba(196,30,58,0.15)",
                      }}
                    >
                      {row.isPrimary && (
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary)", display: "inline-block" }} />
                      )}
                      {row.product}
                    </div>
                    <h4
                      style={{
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "var(--text)",
                        lineHeight: 1.45,
                        fontFamily: "var(--font-display)",
                        margin: 0,
                      }}
                    >
                      {row.desc}
                    </h4>
                  </div>

                  {/* Right panel: Timeline nodes */}
                  <div style={{ position: "relative", paddingLeft: "16px" }}>
                    {/* Horizontal connector line */}
                    <div
                      style={{
                        position: "absolute",
                        top: "26px",
                        left: "calc(16px + 12.5%)",
                        right: "12.5%",
                        height: "2px",
                        background: "linear-gradient(90deg, var(--border) 0%, var(--border) 100%)",
                        zIndex: 0,
                      }}
                      className="pipeline-line-connector"
                    />

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        position: "relative",
                        zIndex: 1,
                      }}
                      className="pipeline-card-steps"
                    >
                      {phases.map((p, pIdx) => {
                        const theme = getTheme(p.label);
                        const isLast = pIdx === phases.length - 1;
                        return (
                          <div
                            key={p.year}
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              textAlign: "center",
                              gap: "12px",
                            }}
                          >
                            {/* Year Node Bubble */}
                            <div
                              style={{
                                width: "52px",
                                height: "52px",
                                borderRadius: "50%",
                                background: isLast ? theme.color : "#fff",
                                border: `2.5px solid ${theme.color}`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: isLast ? "#fff" : "#1a1a1a",
                                fontSize: "0.82rem",
                                fontWeight: 800,
                                fontFamily: "var(--font)",
                                boxShadow: isLast ? `0 4px 16px ${theme.ring}` : "0 2px 8px rgba(0,0,0,0.07)",
                                transition: "all 0.3s ease",
                                letterSpacing: "-0.02em",
                              }}
                              className="pipeline-year-node"
                            >
                              {p.year}
                            </div>
                            {/* Status pill label */}
                            <span
                              style={{
                                display: "inline-block",
                                padding: "5px 12px",
                                background: theme.bg,
                                color: theme.color,
                                border: `1.5px solid ${theme.border}`,
                                borderRadius: "100px",
                                fontSize: "0.65rem",
                                fontWeight: 800,
                                textTransform: "uppercase",
                                letterSpacing: "0.04em",
                                lineHeight: 1.4,
                                maxWidth: "110px",
                                wordBreak: "break-word",
                                textAlign: "center",
                              }}
                            >
                              {p.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* 3. Interactive Dashboard Section */}
      <PipelineSection />

      <Footer />

      <style>{`
        .pipeline-intro-grid {
          display: grid;
        }
        .pipeline-img-hover:hover {
          transform: scale(1.04);
        }
        
        /* Premium Pipeline Card Styles */
        .pipeline-card-item:hover {
          transform: translateY(-3px);
          border-color: rgba(196,30,58,0.2) !important;
          box-shadow: 0 12px 36px rgba(0,0,0,0.10) !important;
        }
        .pipeline-card-item:hover .pipeline-year-node {
          transform: scale(1.1);
        }

        /* Timeline header responsive hide */
        @media (max-width: 991px) {
          .tl-header-row { display: none !important; }
          .pipeline-card-item {
            grid-template-columns: 1fr !important;
          }
          .pipeline-card-item > div:first-of-type {
            border-right: none !important;
            border-bottom: 1px solid var(--border);
            padding-right: 0 !important;
            padding-bottom: 20px;
          }
          .pipeline-card-item > div:last-of-type {
            padding-left: 0 !important;
          }
        }
        
        @media (max-width: 600px) {
          .pipeline-line-connector {
            display: none !important;
          }
          .pipeline-card-steps {
            grid-template-columns: 1fr 1fr !important;
            gap: 16px !important;
          }
          .pipeline-card-steps .pipeline-year-node {
            width: 44px !important;
            height: 44px !important;
            font-size: 0.78rem !important;
          }
        }

        @media (max-width: 900px) {
          .pipeline-intro-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </main>
  );
}
