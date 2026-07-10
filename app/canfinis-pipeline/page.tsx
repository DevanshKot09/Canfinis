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
      desc: "CAR-Ts for Metastatic Gastric Cancers",
      y2026: "Manufacturing & Phase I",
      y2027: "Phase II",
      y2028: "Approval",
      y2029: "Commercial",
      isPrimary: true,
    },
    {
      product: "CF-005",
      desc: "CAR-Ts for Primary Gastric Cancers",
      y2026: "Preclinical Stage",
      y2027: "Manufacturing",
      y2028: "Phase I & Phase IIa",
      y2029: "Phase IIb Study",
      isPrimary: false,
    },
    {
      product: "CF-007",
      desc: "CAR-Ts for other metastatic cancer in the peritoneal cavity",
      y2026: "Early Preclinical",
      y2027: "Preclinical Validation",
      y2028: "Manufacturing Setup",
      y2029: "Phase I Launch",
      isPrimary: false,
    },
    {
      product: "CF-009",
      desc: "CAR-Ts for Mesothelioma & Lung cancer",
      y2026: "Target Selection",
      y2027: "Discovery & Lead IDs",
      y2028: "Preclinical POC",
      y2029: "IND-Enabling Studies",
      isPrimary: false,
    },
    {
      product: "CF-011",
      desc: "CAR-Ts for Metastatic Prostate cancer",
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

      {/* 2. Timeline Grid Table */}
      <section style={{ padding: "60px 0 80px", background: "var(--bg-section)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 48px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Development Timeline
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
              Therapeutics Launch Schedule
            </h3>
            <p style={{ color: "var(--text-muted)", marginTop: "12px", fontSize: "0.95rem" }}>
              Our projected clinical progression phases from preclinical target selection to final approval phase.
            </p>
          </div>

          <div
            style={{
              overflowX: "auto",
              border: "1px solid var(--border)",
              background: "#fff",
              borderRadius: "4px",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                fontFamily: "var(--font)",
                fontSize: "0.9rem",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "var(--dark)",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600 }}>PRODUCT</th>
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600 }}>DESCRIPTION &amp; INDICATION</th>
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600, textAlign: "center" }}>2026</th>
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600, textAlign: "center" }}>2027</th>
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600, textAlign: "center" }}>2028</th>
                  <th style={{ padding: "20px 24px", color: "#fff", fontWeight: 600, textAlign: "center" }}>2029</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_DATA.map((row, idx) => (
                  <tr
                    key={row.product}
                    style={{
                      borderBottom: "1px solid var(--border)",
                      background: idx % 2 === 0 ? "rgba(0,0,0,0.01)" : "#ffffff",
                      transition: "background 0.25s",
                    }}
                    className="table-row-hover"
                  >
                    <td style={{ padding: "22px 24px", fontWeight: 700, color: "var(--primary)" }}>
                      {row.product}
                    </td>
                    <td style={{ padding: "22px 24px", color: "var(--text)", fontWeight: 500 }}>
                      {row.desc}
                    </td>
                    <td style={{ padding: "22px 24px", textAlign: "center" }}>
                      <span className={`phase-badge ${row.y2026.toLowerCase().replace(/\s+/g, "-")}`}>
                        {row.y2026}
                      </span>
                    </td>
                    <td style={{ padding: "22px 24px", textAlign: "center" }}>
                      <span className={`phase-badge ${row.y2027.toLowerCase().replace(/\s+/g, "-")}`}>
                        {row.y2027}
                      </span>
                    </td>
                    <td style={{ padding: "22px 24px", textAlign: "center" }}>
                      <span className={`phase-badge ${row.y2028.toLowerCase().replace(/\s+/g, "-")}`}>
                        {row.y2028}
                      </span>
                    </td>
                    <td style={{ padding: "22px 24px", textAlign: "center" }}>
                      <span className={`phase-badge ${row.y2029.toLowerCase().replace(/\s+/g, "-")}`}>
                        {row.y2029}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
        .phase-badge {
          display: inline-block;
          padding: 6px 12px;
          border-radius: 100px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }
        /* Color themes for pipeline schedule stages */
        .phase-badge.manufacturing-&-phase-i,
        .phase-badge.manufacturing-setup {
          background: rgba(196,30,58,0.08);
          color: var(--primary);
          border: 1px solid rgba(196,30,58,0.18);
        }
        .phase-badge.phase-ii,
        .phase-badge.phase-iib-study,
        .phase-badge.phase-i-&-phase-iia {
          background: rgba(217,119,6,0.08);
          color: #d97706;
          border: 1px solid rgba(217,119,6,0.18);
        }
        .phase-badge.approval,
        .phase-badge.commercial {
          background: rgba(5,150,105,0.08);
          color: #059669;
          border: 1px solid rgba(5,150,105,0.18);
        }
        .phase-badge.preclinical-stage,
        .phase-badge.preclinical-validation {
          background: rgba(30,58,138,0.08);
          color: #1e3a8a;
          border: 1px solid rgba(30,58,138,0.18);
        }
        .phase-badge.early-preclinical,
        .phase-badge.preclinical-poc {
          background: rgba(109,40,217,0.08);
          color: #6d28d9;
          border: 1px solid rgba(109,40,217,0.18);
        }
        .phase-badge.target-selection,
        .phase-badge.discovery-&-lead-ids,
        .phase-badge.ind-enabling-studies {
          background: rgba(107,114,128,0.08);
          color: #4b5563;
          border: 1px solid rgba(107,114,128,0.18);
        }
        .table-row-hover:hover {
          background: rgba(196,30,58,0.025) !important;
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
