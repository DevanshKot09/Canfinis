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

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { ref, inView } = useInView(0.1);
  const startedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !inView || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();
    const duration = 1500;
    const update = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(update);
      else setCount(target);
    };
    requestAnimationFrame(update);
  }, [mounted, inView, target]);

  return (
    <span ref={ref} suppressHydrationWarning>
      {mounted ? count : 0}
      {suffix}
    </span>
  );
}

const PILLARS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5C6 12 9 12 12 10.5s6-1.5 7.5 0M4.5 13.5c1.5-1.5 4.5-1.5 7.5 0s6 1.5 7.5 0" />
        <circle cx="4.5" cy="10.5" r="1.5" fill="currentColor" />
        <circle cx="19.5" cy="10.5" r="1.5" fill="currentColor" />
      </svg>
    ),
    title: "CAR-T Innovation",
    desc: "Engineering next-generation immune cells with enhanced persistence and tumor-targeting capability.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12" />
      </svg>
    ),
    title: "TME Platform",
    desc: "Proprietary ex vivo platform testing standard care drugs and novel molecules at preclinical stage.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M12 9v6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-4.5 0-8 2-8 6.5s3.5 9.5 8 13c4.5-3.5 8-8.5 8-13s-3.5-6.5-8-6.5Z" />
      </svg>
    ),
    title: "Patient-First Mission",
    desc: "Focused on cancers prevalent in India & Southeast Asia, bridging the gap in accessible treatment.",
  },
];

const STATS = [
  { value: 2024, suffix: "", label: "Founded" },
  { value: 3, suffix: "+", label: "Programs" },
  { value: 50, suffix: "+", label: "Candidates" },
  { value: 100, suffix: "%", label: "Cancer Focus" },
];

export default function AboutSection() {
  const { ref: sectionRef, inView } = useInView(0.06);

  return (
    <section id="about" style={{ background: "var(--bg)", padding: "80px 0 100px", overflow: "hidden", position: "relative" }}>
      {/* Subtle dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(196,30,58,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          ref={sectionRef}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}
          className="about-grid"
        >
          {/* ── Left column: Image + Stats ── */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-48px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* Image with layered treatment */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  boxShadow: "0 40px 100px rgba(0,0,0,0.12)",
                }}
              >
                <img
                  src="/about-img.jpg"
                  alt="CanFinis Research Laboratory"
                  style={{
                    width: "100%",
                    height: "520px",
                    objectFit: "cover",
                    display: "block",
                    filter: "contrast(1.05) saturate(0.9)",
                    transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="about-img"
                />
                {/* Red gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(196,30,58,0.25) 0%, transparent 50%)",
                  }}
                />
                {/* Corner accent lines */}
                <div
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    width: "48px",
                    height: "48px",
                    borderTop: "2px solid rgba(255,255,255,0.4)",
                    borderLeft: "2px solid rgba(255,255,255,0.4)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "16px",
                    right: "16px",
                    width: "48px",
                    height: "48px",
                    borderBottom: "2px solid rgba(255,255,255,0.4)",
                    borderRight: "2px solid rgba(255,255,255,0.4)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Floating DNA badge */}
              <div
                style={{
                  position: "absolute",
                  top: "28px",
                  right: "-28px",
                  width: "72px",
                  height: "72px",
                  background: "var(--primary)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 16px 40px rgba(196,30,58,0.45)",
                  animation: "float 4s ease-in-out infinite",
                  zIndex: 2,
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" width="30" height="30">
                  <path strokeLinecap="round" d="M4.5 10.5C6 12 9 12 12 10.5s6-1.5 7.5 0M4.5 13.5c1.5-1.5 4.5-1.5 7.5 0s6 1.5 7.5 0" />
                  <circle cx="4.5" cy="10.5" r="1.5" fill="white" stroke="none" />
                  <circle cx="19.5" cy="10.5" r="1.5" fill="white" stroke="none" />
                  <circle cx="4.5" cy="13.5" r="1.5" fill="white" stroke="none" />
                  <circle cx="19.5" cy="13.5" r="1.5" fill="white" stroke="none" />
                </svg>
              </div>

              {/* Location badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "28px",
                  background: "#fff",
                  padding: "16px 24px",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.12)",
                  borderLeft: "3px solid var(--primary)",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "5px",
                    fontFamily: "var(--font)",
                  }}
                >
                  Headquarters
                </div>
                <div
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    color: "var(--primary)",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  Kolkata, India
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                    fontWeight: 400,
                    fontFamily: "var(--font)",
                  }}
                >
                  Oncology Research Hub
                </div>
              </div>
            </div>

            {/* Stats row below image */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "1px",
                background: "var(--border)",
                marginTop: "24px",
              }}
            >
              {STATS.map((stat, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg-warm)",
                    padding: "20px 16px",
                    textAlign: "center",
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(16px)",
                    transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.3 + i * 0.08}s`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 200,
                      color: "var(--primary)",
                      lineHeight: 1,
                      marginBottom: "6px",
                      fontFamily: "var(--font-display)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font)",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: Text content ── */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(48px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
              paddingTop: "16px",
            }}
          >
            <div className="section-tag" style={{ marginBottom: "24px" }}>
              About CanFinis
            </div>

            <h2
              style={{
                fontSize: "clamp(2rem, 4vw, 3.4rem)",
                fontWeight: 700,
                color: "var(--text)",
                lineHeight: 1.1,
                marginBottom: "28px",
                letterSpacing: "-0.03em",
                fontFamily: "var(--font-display)",
              }}
            >
              A Life Sciences{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Start-up
              </span>{" "}
              Redefining Cancer Care
            </h2>

            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-muted)",
                fontWeight: 400,
                lineHeight: 1.85,
                marginBottom: "20px",
                fontFamily: "var(--font)",
              }}
            >
              CanFinis Therapeutics is an oncology research and cell therapy start-up based in Kolkata, founded by leading technology experts, entrepreneurs, and clinicians united by a single mission: making life-saving cancer treatments accessible.
            </p>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-muted)",
                fontWeight: 400,
                lineHeight: 1.85,
                marginBottom: "40px",
                fontFamily: "var(--font)",
              }}
            >
              The company has developed an innovative tumor microenvironment platform that tests the efficacy of both standard care drugs and novel molecules ex vivo at the preclinical stage. CanFinis is pioneering{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>CAR-T therapies</strong> targeting solid tumors prevalent in India and Southeast Asia.
            </p>

            {/* Three pillars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0", marginBottom: "40px" }}>
              {PILLARS.map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "20px",
                    padding: "24px 0",
                    borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateX(0)" : "translateX(24px)",
                    transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.35 + i * 0.12}s`,
                    alignItems: "flex-start",
                  }}
                  className="pillar-row"
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--border)",
                      background: "var(--bg-warm)",
                      color: "var(--primary)",
                      flexShrink: 0,
                      transition: "all 0.3s ease",
                    }}
                    className="pillar-icon"
                  >
                    {p.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "0.9rem",
                        fontWeight: 700,
                        color: "var(--text)",
                        marginBottom: "4px",
                        fontFamily: "var(--font)",
                      }}
                    >
                      {p.title}
                    </div>
                    <div
                      style={{
                        fontSize: "0.875rem",
                        color: "var(--text-muted)",
                        fontWeight: 400,
                        lineHeight: 1.65,
                        fontFamily: "var(--font)",
                      }}
                    >
                      {p.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <a href="#pipeline" className="btn-primary">
              Our Research Pipeline
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .about-img:hover { transform: scale(1.03); }
        .pillar-row:hover .pillar-icon {
          background: var(--primary) !important;
          color: #fff !important;
          border-color: var(--primary) !important;
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 80px !important; }
        }
      `}</style>
    </section>
  );
}
