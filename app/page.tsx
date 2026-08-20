"use client";
import { useState } from "react";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PipelineSection from "@/components/PipelineSection";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";
import { useReveal, revealStyle } from "@/components/ScrollReveal";

export default function Home() {
  const [announcementVisible, setAnnouncementVisible] = useState(false);
  const topOffset = announcementVisible ? "40px" : "0px";

  // Bidirectional reveal references for home page sections
  const { ref: brandStoryHeaderRef, visible: brandStoryHeaderVisible } = useReveal({ threshold: 0.08 });
  const { ref: brandStoryImgRef, visible: brandStoryImgVisible } = useReveal({ threshold: 0.1 });
  const { ref: bottomCtaRef, visible: bottomCtaVisible } = useReveal({ threshold: 0.1 });

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg)" }}>
      <AnnouncementBar onVisibilityChange={setAnnouncementVisible} />
      <Navbar announcementVisible={announcementVisible} />
      <HeroSection topOffset={topOffset} />

      {/* 1. Concise Brand Story Teaser */}
      <section style={{ padding: "120px 0", borderBottom: "1px solid var(--border)", position: "relative" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "64px",
              alignItems: "center",
            }}
            className="home-about-teaser-grid"
          >
            <div ref={brandStoryHeaderRef as React.RefObject<HTMLDivElement>}>
              <div 
                className="section-tag" 
                style={{ 
                  marginBottom: "20px", 
                  ...revealStyle(brandStoryHeaderVisible, { from: "left", delay: 0 }) 
                }}
              >
                Pioneering Cell Therapy
              </div>
              <h2
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
                  fontWeight: 700,
                  color: "var(--text)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  fontFamily: "var(--font-display)",
                  marginBottom: "24px",
                  ...revealStyle(brandStoryHeaderVisible, { from: "bottom", delay: 100 })
                }}
              >
                Ex Vivo Platforms &amp;{" "}
                <span className="highlight-shimmer">Solid Tumor CAR-T</span>
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.8,
                  marginBottom: "28px",
                  fontFamily: "var(--font)",
                  textAlign: "justify",
                  ...revealStyle(brandStoryHeaderVisible, { from: "bottom", delay: 200 })
                }}
              >
                CanFinis Therapeutics is a life sciences start-up based in Kolkata, founded by globally leading technology experts, entrepreneurs, and clinicians. We build state-of-the-art tumor microenvironment platforms to test therapeutics ex vivo and engineer high-efficacy cell therapies targeting solid tumors.
              </p>
              <div 
                style={{ 
                  display: "flex", 
                  gap: "16px", 
                  flexWrap: "wrap",
                  ...revealStyle(brandStoryHeaderVisible, { from: "bottom", delay: 300 })
                }}
              >
                <Link href="/team" className="btn-primary">
                  Our Scientific Team
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
            <div 
              ref={brandStoryImgRef as React.RefObject<HTMLDivElement>}
              style={{ 
                position: "relative",
                ...revealStyle(brandStoryImgVisible, { from: "right", delay: 100 })
              }}
            >
              {/* Lab photo card */}
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "4px",
                  boxShadow: "0 24px 80px rgba(196,30,58,0.18)",
                  border: "1px solid var(--border)",
                }}
              >
                <img
                  src="/iiser-kolkata-lab.png"
                  alt="CanFinis RISE Foundation Laboratory — IISER Kolkata"
                  style={{
                    width: "100%",
                    height: "340px",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)",
                  }}
                  className="home-lab-img"
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(6,6,6,0.82) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)",
                    pointerEvents: "none",
                  }}
                />
                {/* Bottom text overlay */}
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
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: "var(--primary)",
                      letterSpacing: "0.2em",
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
                {/* Floating stats pill — top right */}
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    right: "16px",
                    background: "rgba(0,0,0,0.65)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(196,30,58,0.35)",
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "var(--primary)",
                      boxShadow: "0 0 8px var(--primary)",
                      flexShrink: 0,
                      display: "inline-block",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: "#fff",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Active Research
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Platform Services Section */}
      <ServicesSection />

      {/* 3. Research Pipeline Section */}
      <PipelineSection />

      {/* 4. Core Metrics Stats Strip */}
      <StatsSection />

      {/* 5. Clean Bottom CTA Strip */}
      <section style={{ padding: "120px 0", background: "var(--bg-section)", textAlign: "center", borderTop: "1px solid var(--border)", position: "relative" }}>
        {/* BG pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(196,30,58,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div 
            ref={bottomCtaRef as React.RefObject<HTMLDivElement>}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <div 
              className="section-tag" 
              style={{ 
                justifyContent: "center", 
                marginBottom: "20px",
                ...revealStyle(bottomCtaVisible, { from: "scale", delay: 0 })
              }}
            >
              Collaboration
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--text)",
                fontFamily: "var(--font-display)",
                letterSpacing: "-0.02em",
                marginBottom: "16px",
                ...revealStyle(bottomCtaVisible, { from: "bottom", delay: 100 })
              }}
            >
              Poised for Preclinical &amp; Clinical Impact
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text-muted)",
                lineHeight: 1.75,
                maxWidth: "600px",
                margin: "0 auto 36px",
                ...revealStyle(bottomCtaVisible, { from: "bottom", delay: 200 })
              }}
            >
              We are actively seeking strategic partnerships to develop and validate novel therapeutics. Let&apos;s discuss clinical trials, target screening, and drug testing.
            </p>
            <div 
              style={{ 
                display: "flex", 
                gap: "16px", 
                justifyContent: "center", 
                flexWrap: "wrap",
                ...revealStyle(bottomCtaVisible, { from: "bottom", delay: 300 })
              }}
            >
              <Link href="/contact-us" className="btn-primary" style={{ padding: "14px 36px" }}>
                Contact Our Team
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/canfinis-pipeline" className="btn-outline" style={{ padding: "14px 36px" }}>
                Explore Our Pipeline
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .home-about-teaser-grid {
          display: grid;
        }
        .home-lab-img:hover {
          transform: scale(1.05);
        }
        @media (max-width: 900px) {
          .home-about-teaser-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </main>
  );
}
