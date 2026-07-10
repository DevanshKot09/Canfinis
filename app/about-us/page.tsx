"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import PageBanner from "@/components/PageBanner";
import TeamSection from "@/components/TeamSection";
import Footer from "@/components/Footer";

export default function AboutUsPage() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />

      <div style={{ marginTop: topOffset }}>
        <PageBanner
          title="About Us"
          subtitle="Pioneering ex vivo oncology platforms and solid tumor CAR-T cell therapies."
          breadcrumbs={[{ label: "About Us" }]}
        />
      </div>

      {/* 1. Brand Intro Section */}
      <section style={{ padding: "80px 0 60px" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "64px",
              alignItems: "center",
            }}
            className="about-intro-grid"
          >
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "4px",
                  boxShadow: "0 24px 64px rgba(196,30,58,0.15)",
                  border: "1px solid var(--border)",
                }}
              >
                <img
                  src="/ex-vivo-tme.png"
                  alt="CanFinis Ex Vivo TME Research Platform"
                  style={{
                    width: "100%",
                    height: "380px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                  }}
                  className="about-img-hover"
                />
                {/* Floating badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "20px",
                    background: "rgba(0,0,0,0.7)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(196,30,58,0.3)",
                    padding: "10px 18px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "var(--primary)",
                      boxShadow: "0 0 10px var(--primary)",
                      display: "inline-block",
                    }}
                  />
                  <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                    TME Platform — IISER Kolkata
                  </span>
                </div>
              </div>
            </div>
            <div>
              <div className="section-tag" style={{ marginBottom: "20px" }}>
                Company Overview
              </div>
              <h2
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  fontFamily: "var(--font-display)",
                  marginBottom: "24px",
                }}
              >
                Pioneering Cell Therapy &amp;{" "}
                <span className="highlight-shimmer">Oncology Research</span>
              </h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text)",
                  lineHeight: 1.8,
                  fontWeight: 400,
                  fontFamily: "var(--font)",
                  textAlign: "justify",
                  marginBottom: "16px",
                }}
              >
                CanFinis Therapeutics, an oncology research and cell therapy start-up based in Kolkata, was founded by leading technology experts, entrepreneurs, and clinicians. The company has developed an innovative tumor microenvironment platform that tests the efficacy of both standard care drugs and novel molecules ex vivo at the preclinical stage.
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
                CanFinis is working on pioneering CAR-T therapies targeting solid tumors prevalent in India and Southeast Asia, poised for a potential collaboration to develop and commercialize a novel CAR-T product across the region, leveraging a deep understanding of patient tumor antigens.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Focus Cards Section */}
      <section style={{ padding: "60px 0 80px", background: "var(--bg-section)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "32px",
            }}
            className="about-focus-grid"
          >
            {/* Card 1 */}
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                padding: "48px 40px",
                position: "relative",
                overflow: "hidden",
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
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "12px",
                    }}
                  >
                    Affordable Treatment
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem" }}>
                    We aim to develop and deploy affordable novel CAR-T therapies specifically designed for solid cancer treatments, making revolutionary cellular oncology accessible to patients who need it most.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--border)",
                padding: "48px 40px",
                position: "relative",
                overflow: "hidden",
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
                    <path d="M23 6l-9.5 9.5-5-5L1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: "1.35rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                      marginBottom: "12px",
                    }}
                  >
                    Market Growth &amp; Opportunity
                  </h3>
                  <p style={{ color: "var(--text-muted)", lineHeight: 1.7, margin: 0, fontSize: "0.95rem" }}>
                    The global oncology and cell therapy sector is estimated at ~USD 150 billion, and is projected to exceed USD 400 billion by 2027, presenting huge avenues for collaboration and clinical impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Support Us / Startup Pillars */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 56px" }}>
            <div className="section-tag" style={{ justifyContent: "center", marginBottom: "16px" }}>
              Why Support Us?
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--text)",
                lineHeight: 1.15,
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              We are a Life Sciences Start-Up
            </h2>
            <p style={{ color: "var(--text-muted)", marginTop: "16px", lineHeight: 1.75, fontSize: "0.98rem" }}>
              CanFinis boasts a highly qualified team adept in cutting-edge CAR-T therapy development. With diverse expertise spanning oncology, biotechnology, and entrepreneurship, our team is committed to revolutionizing cancer treatment.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
            }}
            className="about-pillars-grid"
          >
            {[
              {
                num: "01",
                title: "Qualified Team",
                desc: "CanFinis boasts a highly qualified team adept in cutting-edge CAR-T therapy development and clinical validation.",
              },
              {
                num: "02",
                title: "Tailored Precision",
                desc: "Precision-engineered CAR-T treatments tailored to individual patient profiles for enhanced efficacy and outcomes.",
              },
              {
                num: "03",
                title: "Breaking Barriers",
                desc: "Advancing CAR-T cell therapies to target solid tumors, overcoming previous limitations of hematological therapies.",
              },
              {
                num: "04",
                title: "Revolutionizing Treatment",
                desc: "Testing drugs and therapeutic candidates in real time with our cutting-edge Tumor Microenvironment Platform.",
              },
            ].map((pillar) => (
              <div
                key={pillar.num}
                style={{
                  background: "var(--bg-section)",
                  border: "1px solid var(--border)",
                  padding: "36px 28px",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  borderRadius: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 200,
                    color: "var(--primary)",
                    opacity: 0.35,
                    lineHeight: 1,
                    marginBottom: "16px",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {pillar.num}
                </span>
                <h4
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--text)",
                    marginBottom: "10px",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  {pillar.title}
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.65, margin: 0, flex: 1 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission Section */}
      <section style={{ padding: "80px 0", background: "var(--dark)", color: "#fff", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            pointerEvents: "none",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "48px",
            }}
            className="about-vision-grid"
          >
            {/* Vision */}
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", padding: "48px" }}>
              <div className="section-tag" style={{ color: "var(--primary)", border: "1px solid rgba(196,30,58,0.3)", background: "rgba(196,30,58,0.1)", marginBottom: "20px" }}>
                CanFinis Vision
              </div>
              <h3 style={{ fontSize: "2rem", fontWeight: 300, color: "#fff", marginBottom: "20px", fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>
                OUR VISION
              </h3>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", lineHeight: 1.8, margin: 0 }}>
                Our vision at CanFinis is simple yet profound: every cancer patient deserves access to cutting-edge technologies and modern medicines at an affordable cost. We're dedicated to making this vision a reality by pioneering innovative therapies that prioritize both efficacy and accessibility for everyone.
              </p>
            </div>

            {/* Mission */}
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", padding: "48px" }}>
              <div className="section-tag" style={{ color: "var(--primary)", border: "1px solid rgba(196,30,58,0.3)", background: "rgba(196,30,58,0.1)", marginBottom: "20px" }}>
                CanFinis Mission
              </div>
              <h3 style={{ fontSize: "2rem", fontWeight: 300, color: "#fff", marginBottom: "20px", fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>
                OUR MISSION
              </h3>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.05rem", lineHeight: 1.8, margin: 0 }}>
                Our mission is to bridge the gap between pioneering laboratory research and patient care. By engineering patient-centric CAR-T solutions and ex vivo tumor microenvironment models, we aim to accelerate drug validation pipelines and deliver personalized, low-cost cancer therapies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <TeamSection />

      <Footer />

      <style>{`
        .about-intro-grid, .about-focus-grid, .about-vision-grid {
          display: grid;
        }
        .about-img-hover:hover {
          transform: scale(1.04);
        }
        @media (max-width: 900px) {
          .about-intro-grid, .about-focus-grid, .about-vision-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .about-pillars-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .about-pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
