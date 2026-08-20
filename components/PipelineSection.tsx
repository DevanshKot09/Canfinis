"use client";
import { useEffect, useRef, useState } from "react";
import { useReveal, revealStyle } from "./ScrollReveal";

function useInViewBidi(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const hasShown = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          hasShown.current = true;
        } else if (hasShown.current) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const PIPELINE = [
  {
    id: "01",
    name: "Tumor Microenvironment (TME) Platform",
    target: "Ex Vivo Drug Testing Platform",
    indication: "Solid Tumor Profiles",
    stage: "Platform Deployment",
    badge: "badge-platform",
    phaseIndex: 3,
    description:
      "A breakthrough platform that tests drug efficacy in a tumor's actual microenvironment, dramatically improving predictive accuracy over conventional cell-line models.",
    tags: ["Ex Vivo", "Predictive Accuracy", "Drug Testing"],
  },
  {
    id: "02",
    name: "CAR-T Therapy — Program I",
    target: "Tumor-Associated Antigen A",
    indication: "Gastric & Colorectal Cancer",
    stage: "Preclinical Stage",
    badge: "badge-preclinical",
    phaseIndex: 1,
    description:
      "Engineered CAR-T cells designed to recognize and destroy tumor cells expressing high-prevalence antigens in gastrointestinal cancers common in India and SE Asia.",
    tags: ["CAR-T", "Gastric Cancer", "Solid Tumors"],
  },
  {
    id: "03",
    name: "CAR-T Therapy — Program II",
    target: "Tumor-Associated Antigen B",
    indication: "Head & Neck Cancer",
    stage: "Discovery Stage",
    badge: "badge-discovery",
    phaseIndex: 0,
    description:
      "Second-generation CAR-T construct with enhanced persistence and tumor infiltration capabilities targeting head and neck squamous cell carcinomas.",
    tags: ["Next-Gen CAR-T", "H&N Cancer", "Enhanced Persistence"],
  },
  {
    id: "04",
    name: "Novel Molecule Screening Program",
    target: "Multiple Oncology Targets",
    indication: "Broad Oncology Applications",
    stage: "Partner Validation",
    badge: "badge-phase1",
    phaseIndex: 2,
    description:
      "A partner-facing program utilizing the TME platform to screen novel molecules for oncology drug discovery companies seeking preclinical validation.",
    tags: ["Drug Discovery", "Oncology", "Partnership"],
  },
];

const PHASES = [
  { name: "Discovery", short: "DISC" },
  { name: "Preclinical", short: "PRE-C" },
  { name: "Phase I / IND", short: "PH-I" },
  { name: "Platform", short: "PLAT" },
];

export default function PipelineSection() {
  const { ref: headerRef, visible: headerVisible } = useReveal({ threshold: 0.1 });
  const { ref: dashboardRef, visible: dashboardVisible } = useInViewBidi(0.06);
  const [activeIdx, setActiveIdx] = useState(0);
  const active = PIPELINE[activeIdx];

  return (
    <section
      id="pipeline"
      style={{
        padding: "100px 0 110px",
        background: "var(--bg-warm)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.04) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          pointerEvents: "none",
        }}
      />

      {/* Glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1000px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(196,30,58,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "end",
            marginBottom: "56px",
          }}
          className="pipeline-header-grid"
        >
          <div style={revealStyle(headerVisible, { from: "left", delay: 0 })}>
            <div className="section-tag" style={{ marginBottom: "20px" }}>
              Canfinis Pipeline
            </div>
            <h2
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                fontWeight: 700,
                color: "var(--text)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontFamily: "var(--font-display)",
              }}
            >
              Research &{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Development
              </span>{" "}
              Pipeline
            </h2>
          </div>
          <p
            style={{
              color: "var(--text-muted)",
              fontWeight: 400,
              lineHeight: 1.8,
              fontSize: "1rem",
              fontFamily: "var(--font)",
              ...revealStyle(headerVisible, { from: "right", delay: 100 }),
            }}
          >
            Harnessing our ex vivo Tumor Microenvironment Platform and advanced CAR-T designs to advance therapeutic pipelines for solid tumors across India and Southeast Asia.
          </p>
        </div>

        {/* Dashboard */}
        <div
          ref={dashboardRef}
          style={{
            display: "grid",
            gridTemplateColumns: "380px 1fr",
            gap: "0",
            background: "#fff",
            border: "1px solid var(--border)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.07)",
            opacity: dashboardVisible ? 1 : 0,
            transform: dashboardVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)",
            willChange: "opacity, transform",
          }}
          className="pipeline-dashboard"
        >
          {/* Left panel: Program list */}
          <div
            style={{
              background: "#f9f8f6",
              borderRight: "1px solid var(--border)",
              padding: "0",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                padding: "24px 28px",
                borderBottom: "1px solid var(--border)",
                background: "var(--dark)",
              }}
            >
              <p
                style={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.45)",
                  fontFamily: "var(--font)",
                }}
              >
                Active Research Programs
              </p>
            </div>

            {PIPELINE.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIdx(idx)}
                style={{
                  background: activeIdx === idx ? "#fff" : "transparent",
                  border: "none",
                  borderBottom: "1px solid var(--border)",
                  borderLeft: activeIdx === idx ? "3px solid var(--primary)" : "3px solid transparent",
                  padding: "24px 28px",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                  width: "100%",
                  position: "relative",
                }}
                className="pipeline-btn"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: activeIdx === idx ? "var(--primary)" : "var(--text-light)",
                      letterSpacing: "0.12em",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {item.id}
                  </span>
                  <span
                    className={`pipeline-badge ${item.badge}`}
                    style={{ fontSize: "0.58rem", padding: "2px 8px" }}
                  >
                    {item.stage}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.88rem",
                    fontWeight: activeIdx === idx ? 600 : 500,
                    color: activeIdx === idx ? "var(--text)" : "var(--text-muted)",
                    lineHeight: 1.4,
                    fontFamily: "var(--font)",
                    transition: "color 0.2s",
                  }}
                >
                  {item.name}
                </div>
              </button>
            ))}
          </div>

          {/* Right panel: Detail view */}
          <div style={{ padding: "44px 52px", display: "flex", flexDirection: "column", gap: "36px" }} className="pipeline-right-panel">
            {/* Header */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <span
                  style={{
                    padding: "4px 12px",
                    background: "rgba(196,30,58,0.08)",
                    color: "var(--primary)",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontFamily: "var(--font)",
                  }}
                >
                  Active View
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text-light)",
                    fontFamily: "var(--font)",
                    fontWeight: 500,
                  }}
                >
                  Program {active.id}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
                  fontWeight: 700,
                  color: "var(--text)",
                  marginBottom: "16px",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  fontFamily: "var(--font-display)",
                  transition: "all 0.3s ease",
                }}
              >
                {active.name}
              </h3>

              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  fontWeight: 400,
                  lineHeight: 1.8,
                  fontFamily: "var(--font)",
                  maxWidth: "540px",
                }}
              >
                {active.description}
              </p>
            </div>

            {/* Meta */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1px",
                background: "var(--border)",
                border: "1px solid var(--border)",
              }}
              className="pipeline-meta-grid"
            >
              {[
                { label: "Molecular Target", value: active.target },
                { label: "Clinical Indication", value: active.indication },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg-warm)",
                    padding: "18px 24px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--text-light)",
                      marginBottom: "6px",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: "var(--text)",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {active.tags.map((tag, i) => (
                <span
                  key={i}
                  style={{
                    padding: "5px 14px",
                    background: "rgba(196,30,58,0.06)",
                    color: "var(--primary)",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    border: "1px solid rgba(196,30,58,0.15)",
                    fontFamily: "var(--font)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Phase Progress Tracker */}
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--text-light)",
                    fontFamily: "var(--font)",
                  }}
                >
                  Development Phase
                </span>
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "var(--primary)",
                    letterSpacing: "0.05em",
                    fontFamily: "var(--font)",
                  }}
                >
                  {active.stage.toUpperCase()}
                </span>
              </div>

              {/* Track */}
              <div style={{ position: "relative" }}>
                {/* Background line */}
                <div
                  style={{
                    height: "3px",
                    background: "var(--border)",
                    borderRadius: "2px",
                    position: "relative",
                    marginTop: "10px",
                    marginBottom: "28px",
                  }}
                >
                  {/* Active progress */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      height: "100%",
                      width: `${(active.phaseIndex / (PHASES.length - 1)) * 100}%`,
                      background: "linear-gradient(90deg, var(--primary), #ff4d6d)",
                      borderRadius: "2px",
                      transition: "width 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />

                  {/* Phase nodes */}
                  {PHASES.map((phase, pIdx) => {
                    const isActive = pIdx <= active.phaseIndex;
                    const isCurrent = pIdx === active.phaseIndex;
                    const pct = (pIdx / (PHASES.length - 1)) * 100;
                    return (
                      <div
                        key={phase.name}
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: `${pct}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        <div
                          style={{
                            width: isCurrent ? "16px" : "12px",
                            height: isCurrent ? "16px" : "12px",
                            borderRadius: "50%",
                            background: isActive ? "var(--primary)" : "#fff",
                            border: isActive ? "none" : "2px solid var(--border)",
                            boxShadow: isCurrent ? "0 0 0 4px rgba(196,30,58,0.2)" : "none",
                            transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                          }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Phase labels */}
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  {PHASES.map((phase, pIdx) => {
                    const isActive = pIdx <= active.phaseIndex;
                    const isCurrent = pIdx === active.phaseIndex;
                    return (
                      <div
                        key={phase.name}
                        style={{
                          textAlign: "center",
                          width: `${100 / PHASES.length}%`,
                        }}
                      >
                        <div
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: isCurrent ? 700 : 500,
                            color: isCurrent
                              ? "var(--primary)"
                              : isActive
                              ? "var(--text)"
                              : "var(--text-light)",
                            transition: "color 0.3s",
                            fontFamily: "var(--font)",
                          }}
                        >
                          {phase.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pipeline-btn:hover {
          background: rgba(196,30,58,0.02) !important;
        }
        @media (max-width: 1100px) {
          .pipeline-dashboard { grid-template-columns: 1fr !important; }
          .pipeline-right-panel { border-top: 1px solid var(--border); padding: 36px 32px !important; }
        }
        @media (max-width: 768px) {
          .pipeline-header-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .pipeline-meta-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
