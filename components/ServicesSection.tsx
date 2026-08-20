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
        if (entry.isIntersecting) { setVisible(true); hasShown.current = true; }
        else if (hasShown.current) setVisible(false);
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const SERVICES = [
  {
    num: "01",
    title: "Tumor Microenvironment Platform",
    subtitle: "Preclinical Innovation",
    desc: "Our proprietary platform tests the efficacy of standard care drugs and novel molecules ex vivo at the preclinical stage — enabling faster and more accurate drug discovery.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
      </svg>
    ),
    wide: false,
  },
  {
    num: "02",
    title: "CAR-T Cell Therapy",
    subtitle: "Next-Gen Cancer Treatment",
    desc: "Pioneering CAR-T therapies designed specifically for solid tumors prevalent in India and Southeast Asia.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5C6 12 9 12 12 10.5s6-1.5 7.5 0M4.5 13.5c1.5-1.5 4.5-1.5 7.5 0s6 1.5 7.5 0" />
        <circle cx="4.5" cy="10.5" r="1.5" fill="currentColor" />
        <circle cx="19.5" cy="10.5" r="1.5" fill="currentColor" />
        <circle cx="4.5" cy="13.5" r="1.5" fill="currentColor" />
        <circle cx="19.5" cy="13.5" r="1.5" fill="currentColor" />
      </svg>
    ),
    wide: false,
  },
  {
    num: "03",
    title: "Oncology Drug Discovery",
    subtitle: "Accelerating Treatments",
    desc: "Partnering with leading oncology drug discovery companies to provide an innovative testing platform bridging laboratory and clinical application.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3h4.5M12 3v13.5M6 19.5h12c.5 0 .9-.3 1-.8l-4.5-8.2c-.3-.5-.3-1 0-1.5L15 5.25H9l.5 3.7c.3.5.3 1 0 1.5L5 18.7c-.1.5.3.8.8.8Z" />
        <path strokeLinecap="round" d="M7.5 15.75h9" />
      </svg>
    ),
    wide: false,
  },
  {
    num: "04",
    title: "Precision Cancer Care",
    subtitle: "Personalized Medicine",
    desc: "Developing patient-specific treatment approaches harnessing engineered immune cells to recognize and destroy cancer cells with unprecedented precision.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3" />
      </svg>
    ),
    wide: false,
  },
  {
    num: "05",
    title: "Research & Development",
    subtitle: "Science-Led Innovation",
    desc: "A dedicated R&D team of leading technologists, clinicians, and scientists working to translate breakthrough discoveries into transformative therapies.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6v3H9zM10.5 6v12a1.5 1.5 0 0 0 3 0V6" />
        <path strokeLinecap="round" d="M7.5 21h9" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
    wide: false,
  },
  {
    num: "06",
    title: "Clinical Collaboration",
    subtitle: "Translational Medicine",
    desc: "Working with world-class clinical partners to ensure our therapies transition seamlessly from bench to bedside, accelerating patient access to life-saving treatments.",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M12 9v6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-4.5 0-8 2-8 6.5s3.5 9.5 8 13c4.5-3.5 8-8.5 8-13s-3.5-6.5-8-6.5Z" />
      </svg>
    ),
    wide: false,
  },
];

export default function ServicesSection() {
  const { ref: headerRef, visible: headerVisible } = useReveal({ threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  const { ref: gridRef, visible: gridVisible } = useInViewBidi(0.04);

  return (
    <section
      id="services"
      style={{
        background: "var(--bg-section)",
        padding: "100px 0 110px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.035) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.8,
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          right: "-200px",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,30,58,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          style={{ maxWidth: "680px", marginBottom: "64px" }}
        >
          <div
            className="section-tag"
            style={{ marginBottom: "20px", ...revealStyle(headerVisible, { from: "left", delay: 0 }) }}
          >
            What We Do
          </div>
          <h2
            style={{
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 700,
              color: "var(--text)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              marginBottom: "20px",
              fontFamily: "var(--font-display)",
              ...revealStyle(headerVisible, { from: "bottom", delay: 100 }),
            }}
          >
            Our Core{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Capabilities
            </span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontWeight: 400,
              lineHeight: 1.75,
              fontSize: "1.05rem",
              fontFamily: "var(--font)",
              ...revealStyle(headerVisible, { from: "bottom", delay: 200 }),
            }}
          >
            We are building transformative oncology solutions, bridging the gap between clinical research and real-world solid tumor therapy.
          </p>
        </div>

        {/* Bento Grid */}
        <div ref={gridRef} className="bento-grid">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className={`bento-card${s.wide ? " bento-card-lg" : ""}`}
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s`,
                willChange: "opacity, transform",
              }}
            >
              <div className="bento-num">{s.num}</div>
              <div className="bento-icon">{s.svg}</div>
              <h3 className="bento-title">{s.title}</h3>
              <p className="bento-sub">{s.subtitle}</p>
              <div
                style={{
                  width: "100%",
                  height: "1px",
                  background: "linear-gradient(to right, var(--border) 60%, transparent)",
                  marginBottom: "16px",
                  position: "relative",
                  zIndex: 1,
                }}
              />
              <p className="bento-desc">{s.desc}</p>
              <div
                style={{
                  marginTop: "28px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  position: "relative",
                  zIndex: 1,
                }}
              >
                <div style={{ width: "24px", height: "1px", background: "var(--primary)", transition: "width 0.3s" }} className="arrow-line" />
                <div style={{ width: "6px", height: "6px", background: "var(--primary)", transform: "rotate(45deg)", flexShrink: 0 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bento-card:hover .arrow-line { width: 40px !important; }
        @media (max-width: 900px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-card-lg { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
