"use client";
import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.06) {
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

const TEAM = [
  {
    image: "/amjad-husain.jpg",
    name: "Dr. Amjad Husain",
    role: "Co-Founder",
    shortRole: "Cell Biology & Strategy",
    desc: "Renowned scientist and expert, guiding the strategic development and cell biology platforms at CanFinis Therapeutics.",
    index: "01",
  },
  {
    image: "/chandra-ghosh.jpg",
    name: "Dr. Chandra Ghosh",
    role: "Co-Founder",
    shortRole: "Oncology & Immunotherapy",
    desc: "Pioneering researcher specializing in oncology and cellular immunotherapies targeting solid tumors.",
    index: "02",
  },
  {
    image: "/pradip-majumder.jpg",
    name: "Dr. Pradip Majumder",
    role: "Co-Founder",
    shortRole: "Cancer Genetics & TME",
    desc: "Leading expert in cancer genetics and ex vivo tumor microenvironment platforms driving translational clinical success.",
    index: "03",
  },
];

const ADVISORS = [
  { name: "Dr. Badal Kumar Sahu", image: "/badal-sahu.jpg", role: "Clinical Advisor", spec: "Surgical Oncology" },
  { name: "Dr. Manas Kr. Mondal", image: "/manas-mondal.jpg", role: "Clinical Advisor", spec: "Medical Oncology" },
  { name: "Dr. Pinaki Roy", image: "/pinaki-roy.png", role: "Clinical Advisor", spec: "Radiation Oncology" },
];

export default function TeamSection() {
  const { ref: containerRef, inView } = useInView(0.04);

  return (
    <section
      id="team"
      style={{
        padding: "80px 0 90px",
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG Pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Left glow */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,30,58,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }} ref={containerRef}>
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            marginBottom: "56px",
            alignItems: "end",
          }}
          className="team-header-grid"
        >
          <div>
            <div className="section-tag" style={{ marginBottom: "20px" }}>
              Our Team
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
              Driven by{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Expertise
              </span>{" "}
              &{"\n"}Clinical Insight
            </h2>
          </div>
          <p
            style={{
              color: "var(--text-muted)",
              fontWeight: 400,
              fontSize: "1rem",
              lineHeight: 1.8,
              maxWidth: "480px",
              fontFamily: "var(--font)",
            }}
          >
            CanFinis was founded by global leaders in technology, cellular medicine, and biotech entrepreneurship, united to build next-generation cancer treatments.
          </p>
        </div>

        {/* ── Co-founders ── */}
        <div style={{ marginBottom: "100px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "48px",
            }}
          >
            <span
              style={{
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                color: "var(--primary)",
                textTransform: "uppercase",
                fontFamily: "var(--font)",
              }}
            >
              Co-Founders
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "linear-gradient(to right, var(--primary), transparent)",
              }}
            />
          </div>

          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px", background: "var(--border)" }}
            className="team-founders-grid"
          >
            {TEAM.map((member, i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
                  position: "relative",
                  overflow: "hidden",
                }}
                className="founder-card"
              >
                {/* Image block */}
                <div
                  style={{
                    position: "relative",
                    height: "400px",
                    overflow: "hidden",
                    background: "#111",
                  }}
                  className="founder-img-wrap"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                      opacity: 0.82,
                      filter: "grayscale(80%) contrast(1.1)",
                      transition: "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
                      display: "block",
                    }}
                    className="founder-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />

                  {/* Corner frame lines */}
                  <div
                    style={{
                      position: "absolute",
                      top: "14px",
                      left: "14px",
                      width: "36px",
                      height: "36px",
                      borderTop: "2px solid rgba(255,255,255,0.25)",
                      borderLeft: "2px solid rgba(255,255,255,0.25)",
                      transition: "border-color 0.3s",
                      pointerEvents: "none",
                    }}
                    className="founder-corner-tl"
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "14px",
                      right: "14px",
                      width: "36px",
                      height: "36px",
                      borderBottom: "2px solid rgba(255,255,255,0.25)",
                      borderRight: "2px solid rgba(255,255,255,0.25)",
                      transition: "border-color 0.3s",
                      pointerEvents: "none",
                    }}
                    className="founder-corner-br"
                  />

                  {/* Index number watermark */}
                  <div
                    style={{
                      position: "absolute",
                      top: "14px",
                      right: "18px",
                      fontSize: "5rem",
                      fontWeight: 900,
                      color: "rgba(255,255,255,0.04)",
                      fontFamily: "var(--font-display)",
                      lineHeight: 1,
                      pointerEvents: "none",
                      userSelect: "none",
                    }}
                  >
                    {member.index}
                  </div>

                  {/* Gradient overlays */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(196,30,58,0.75) 0%, rgba(196,30,58,0.1) 45%, transparent 100%)",
                      opacity: 0,
                      transition: "opacity 0.5s ease",
                    }}
                    className="founder-gradient"
                  />
                </div>

                {/* Text block */}
                <div
                  style={{
                    padding: "28px 28px 32px",
                    borderTop: "2px solid transparent",
                    transition: "border-color 0.3s",
                  }}
                  className="founder-text-block"
                >
                  <div
                    style={{
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--primary)",
                      marginBottom: "8px",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {member.role}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      marginBottom: "4px",
                      letterSpacing: "-0.01em",
                      fontFamily: "var(--font-display)",
                      transition: "color 0.2s",
                    }}
                    className="founder-name"
                  >
                    {member.name}
                  </h3>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                      marginBottom: "14px",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {member.shortRole}
                  </div>
                  <div
                    style={{
                      width: "32px",
                      height: "1.5px",
                      background: "var(--primary)",
                      marginBottom: "14px",
                      transition: "width 0.3s",
                    }}
                    className="founder-line"
                  />
                  <p
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-muted)",
                      fontWeight: 400,
                      lineHeight: 1.65,
                      fontFamily: "var(--font)",
                    }}
                  >
                    {member.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Clinical Advisory Board ── */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "48px",
            }}
          >
            <span
              style={{
                fontSize: "0.62rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                color: "var(--primary)",
                textTransform: "uppercase",
                fontFamily: "var(--font)",
              }}
            >
              Clinical Advisory Board
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "linear-gradient(to right, var(--primary), transparent)",
              }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "28px",
            }}
            className="team-advisory-grid"
          >
            {ADVISORS.map((member, i) => (
              <div
                key={i}
                style={{
                  border: "1px solid var(--border)",
                  background: "#fff",
                  overflow: "hidden",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(36px)",
                  transition: `all 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.1}s`,
                  position: "relative",
                }}
                className="advisor-card"
              >
                {/* Top red accent */}
                <div
                  style={{
                    height: "2px",
                    background: "linear-gradient(90deg, var(--primary), transparent)",
                    transform: "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="advisor-accent"
                />

                {/* Image */}
                <div
                  style={{
                    height: "280px",
                    overflow: "hidden",
                    background: "#111",
                    position: "relative",
                  }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                      opacity: 0.85,
                      filter: "grayscale(85%) contrast(1.1)",
                      transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      display: "block",
                    }}
                    className="advisor-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.background = "var(--bg-warm)";
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Gradient overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(196,30,58,0.6) 0%, transparent 60%)",
                      opacity: 0,
                      transition: "opacity 0.4s",
                    }}
                    className="advisor-gradient"
                  />
                </div>

                {/* Info */}
                <div style={{ padding: "24px 24px 28px" }}>
                  <div
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--primary)",
                      marginBottom: "6px",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {member.role}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      marginBottom: "4px",
                      letterSpacing: "-0.01em",
                      fontFamily: "var(--font-display)",
                      transition: "color 0.2s",
                    }}
                    className="advisor-name"
                  >
                    {member.name}
                  </h3>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font)",
                      fontWeight: 400,
                    }}
                  >
                    {member.spec}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .founder-card:hover .founder-img {
          transform: scale(1.05);
          filter: grayscale(0%) contrast(1.0);
          opacity: 1;
        }
        .founder-card:hover .founder-gradient { opacity: 0.5 !important; }
        .founder-card:hover .founder-corner-tl { border-color: rgba(196,30,58,0.5) !important; }
        .founder-card:hover .founder-corner-br { border-color: rgba(196,30,58,0.5) !important; }
        .founder-card:hover .founder-text-block { border-color: var(--primary) !important; }
        .founder-card:hover .founder-name { color: var(--primary) !important; }
        .founder-card:hover .founder-line { width: 56px !important; }
        
        .advisor-card:hover .advisor-accent { transform: scaleX(1) !important; }
        .advisor-card:hover .advisor-img {
          transform: scale(1.04);
          filter: grayscale(0%) contrast(1.0);
          opacity: 1;
        }
        .advisor-card:hover .advisor-gradient { opacity: 0.5 !important; }
        .advisor-card:hover .advisor-name { color: var(--primary) !important; }
        
        @media (max-width: 1024px) {
          .team-founders-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .team-advisory-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .team-header-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
          .team-founders-grid { grid-template-columns: 1fr !important; }
          .team-advisory-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
