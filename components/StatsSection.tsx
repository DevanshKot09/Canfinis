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

function AnimatedNumber({ target, suffix = "", duration = 2200 }: { target: number; suffix?: string; duration?: number }) {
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
    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(update);
      else setCount(target);
    };
    requestAnimationFrame(update);
  }, [mounted, inView, target, duration]);

  return (
    <span ref={ref} suppressHydrationWarning>
      {mounted ? count.toLocaleString() : 0}
      {suffix}
    </span>
  );
}

const METRICS = [
  { label: "Research Programs Active", value: 3, suffix: "+", desc: "From platform to preclinical" },
  { label: "Founding Experts", value: 10, suffix: "+", desc: "Tech, clinical & entrepreneurial" },
  { label: "Drug Candidates Tested", value: 50, suffix: "+", desc: "Via TME platform" },
  { label: "Target Cancers Addressed", value: 4, suffix: "+", desc: "India & SE Asia focus" },
  { label: "Academic Partnerships", value: 5, suffix: "+", desc: "Top research institutions" },
  { label: "Years of R&D", value: 2, suffix: "+", desc: "Dedicated oncology research" },
];

const TICKER_ITEMS = [
  "CAR-T Cell Therapy",
  "Tumor Microenvironment Platform",
  "Precision Oncology",
  "Ex Vivo Drug Testing",
  "Solid Tumor Targeting",
  "Translational Medicine",
  "Clinical Collaboration",
  "India & Southeast Asia",
];

export default function StatsSection() {
  const { ref, inView } = useInView(0.05);

  return (
    <>
      {/* Marquee ticker strip */}
      <div className="ticker-strip">
        <div className="marquee-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section
        style={{
          padding: "80px 0 90px",
          background: "var(--dark)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(196,30,58,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            opacity: 0.5,
          }}
        />

        {/* Gradient glows */}
        <div
          style={{
            position: "absolute",
            top: "-200px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(196,30,58,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(100,30,150,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Red glow bottom line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(to right, transparent, rgba(196,30,58,0.4), transparent)",
          }}
        />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          {/* Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              marginBottom: "80px",
              alignItems: "center",
            }}
            className="stats-header-grid"
          >
            <div>
              <div
                className="section-tag"
                style={{ marginBottom: "20px", color: "var(--primary)" }}
              >
                Portfolio at a Glance
              </div>
              <h2
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  fontWeight: 700,
                  color: "#fff",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  fontFamily: "var(--font-display)",
                }}
              >
                Powering Science with{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Vision & Impact
                </span>
              </h2>
            </div>
            <div>
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 400,
                  lineHeight: 1.8,
                  fontSize: "1rem",
                  fontFamily: "var(--font)",
                }}
              >
                CanFinis is building breakthrough, science-led innovations tackling India's most critical oncology challenges with technology, conviction, and deep clinical insight.
              </p>
              <a
                href="#about"
                className="btn-primary"
                style={{ marginTop: "28px", display: "inline-flex" }}
              >
                Learn More
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Metric Cards */}
          <div
            ref={ref}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            className="stats-grid"
          >
            {METRICS.map((m, i) => (
              <div
                key={i}
                style={{
                  background: "#0f0f0f",
                  padding: "40px 36px",
                  position: "relative",
                  overflow: "hidden",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
                  cursor: "default",
                }}
                className="dark-metric-card"
              >
                {/* Top accent border that reveals on hover */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: "linear-gradient(90deg, var(--primary), #ff4d6d)",
                    transform: "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className="card-accent-line"
                />

                {/* Number */}
                <div
                  style={{
                    fontSize: "clamp(2.8rem, 4vw, 4rem)",
                    fontWeight: 200,
                    color: "#fff",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    marginBottom: "10px",
                    fontFamily: "var(--font-display)",
                    transition: "color 0.3s",
                  }}
                  className="dark-metric-value"
                >
                  <AnimatedNumber target={m.value} suffix={m.suffix} />
                </div>

                {/* Label */}
                <p
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: "8px",
                    fontFamily: "var(--font)",
                  }}
                >
                  {m.label}
                </p>

                {/* Desc */}
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.25)",
                    fontWeight: 400,
                    fontFamily: "var(--font)",
                  }}
                >
                  {m.desc}
                </p>

                {/* Decorative corner element */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "12px",
                    right: "16px",
                    width: "40px",
                    height: "40px",
                    border: "1px solid rgba(196,30,58,0.12)",
                    borderRadius: "50%",
                    opacity: 0.5,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .dark-metric-card:hover .card-accent-line { transform: scaleX(1) !important; }
          .dark-metric-card:hover .dark-metric-value { color: var(--primary) !important; }
          @media (max-width: 900px) {
            .stats-header-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
            .stats-grid { grid-template-columns: 1fr 1fr !important; }
          }
          @media (max-width: 500px) {
            .stats-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  );
}
