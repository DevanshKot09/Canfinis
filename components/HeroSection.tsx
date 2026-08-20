"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useReveal } from "./ScrollReveal";

const STATS = [
  { value: 3, suffix: "+", label: "Research Platforms" },
  { value: 5, suffix: "+", label: "Scientific Team Members" },
  { value: null, text: "IIT/IISER", label: "Research Pedigree" },
];

function HeroAnimatedNumber({
  target,
  text,
  suffix = "",
  trigger,
}: {
  target: number | null;
  text?: string;
  suffix?: string;
  trigger: boolean;
}) {
  const [prevTrigger, setPrevTrigger] = useState(trigger);
  const [count, setCount] = useState(0);

  // Reset count during render if trigger goes from true to false
  if (trigger !== prevTrigger) {
    setPrevTrigger(trigger);
    setCount(0);
  }

  useEffect(() => {
    if (target === null) return;
    if (!trigger) return;
    const startTime = performance.now();
    const duration = 1800;
    let animId: number;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        animId = requestAnimationFrame(update);
      } else {
        setCount(target);
      }
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [trigger, target]);

  if (target === null) {
    return <span>{text}</span>;
  }

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection({ topOffset }: { topOffset: string }) {
  const [mounted, setMounted] = useState(false);
  const { ref: bottomGridRef, visible: bottomGridVisible } = useReveal({ threshold: 0.05 });

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        background:
          "linear-gradient(to top, rgba(255,253,247,0.6) 20%, rgba(239,197,177,0.25) 69%, rgba(166,79,0,0.12) 100%)",
        overflow: "hidden",
        paddingTop: `calc(${topOffset} + 72px)`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Subtle background image ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(/hero-bg-canfinis.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.12,
          zIndex: 0,
        }}
      />

      {/* ── Red grid overlay ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.28,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />
      {/* Side fade to soften grid edges */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(255,253,247,0.5) 0%, transparent 15%, transparent 85%, rgba(255,253,247,0.5) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(255,253,247,0.92) 0%, rgba(255,253,247,0.2) 30%, transparent 60%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* ── Floating geometric shapes ── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        <div className="hero-shape hero-shape-1" />
        <div className="hero-shape hero-shape-2" />
        <div className="hero-shape hero-shape-3" />
        <div className="hero-shape hero-shape-4" />
        <div className="hero-shape hero-shape-5" />
      </div>

      {/* ── Giant CANFINIS watermark ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-2%",
          left: "50%",
          transform: "translateX(-50%)",
          pointerEvents: "none",
          userSelect: "none",
          zIndex: 2,
          opacity: mounted ? 1 : 0,
          transition: "opacity 1.8s ease 0.4s",
          lineHeight: 1,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontSize: "clamp(70px, 18vw, 260px)",
            fontWeight: 900,
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(196,30,58,0.1)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            fontFamily: "var(--font-display)",
            background:
              "linear-gradient(to bottom, rgba(196,30,58,0.18) 0%, rgba(196,30,58,0.04) 60%, transparent 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          CANFINIS
        </div>
        <div
          style={{
            fontSize: "clamp(14px, 3.5vw, 52px)",
            fontWeight: 700,
            color: "transparent",
            WebkitTextStroke: "1px rgba(196,30,58,0.06)",
            letterSpacing: "0.5em",
            lineHeight: 1,
            fontFamily: "var(--font-display)",
            marginTop: "-8px",
          }}
        >
          THERAPEUTICS
        </div>
      </div>

      {/* ── CENTER: Main Slogan ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "55vh",
        }}
      >
        <div style={{ textAlign: "center" }}>
          {/* Slogan */}
          <h1
            style={{
              color: "var(--primary)",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 600,
              letterSpacing: "clamp(4px, 1vw, 12px)",
              lineHeight: 1.1,
              marginTop: "-60px",
              fontFamily: "var(--font-display)",
            }}
          >
            <span
              className="hero-word"
              style={{
                display: "inline-block",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(28px) scale(0.94)",
                transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              PRECISION
            </span>
            <span
              style={{
                display: "inline-block",
                margin: "0 clamp(8px, 1.5vw, 20px)",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(28px) scale(0.94)",
                transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0.22s, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0.22s",
                color: "var(--primary)",
              }}
            >
              •
            </span>
            <span
              style={{
                display: "inline-block",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(28px) scale(0.94)",
                transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0.34s, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0.34s",
              }}
            >
              INNOVATION
            </span>
            <span
              style={{
                display: "inline-block",
                margin: "0 clamp(8px, 1.5vw, 20px)",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(28px) scale(0.94)",
                transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0.46s, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0.46s",
                color: "var(--primary)",
              }}
            >
              •
            </span>
            <span
              style={{
                display: "inline-block",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(28px) scale(0.94)",
                transition: "opacity 0.6s cubic-bezier(0.16,1,0.3,1) 0.58s, transform 0.6s cubic-bezier(0.16,1,0.3,1) 0.58s",
              }}
            >
              IMPACT
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              marginTop: "22px",
              color: "#5a5a5a",
              fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)",
              fontWeight: 300,
              letterSpacing: "0.04em",
              fontFamily: "var(--font)",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.8s ease 0.75s, transform 0.8s ease 0.75s",
            }}
          >
            Advancing Cell Therapy for Solid Tumors in India &amp; Southeast Asia
          </p>
        </div>
      </div>

      {/* ── BOTTOM: Split layout — description + stats ── */}
      <div
        ref={bottomGridRef as React.RefObject<HTMLDivElement>}
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          opacity: bottomGridVisible ? 1 : 0,
          transform: bottomGridVisible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.9s ease 0.1s, transform 0.9s ease 0.1s",
        }}
      >
        <div className="container">
          <div className="hero-bottom-grid">
            {/* Left: paragraph + CTA */}
            <div
              style={{
                opacity: bottomGridVisible ? 1 : 0,
                transform: bottomGridVisible ? "translateX(0)" : "translateX(-20px)",
                transition: "opacity 1s ease 0.2s, transform 1s ease 0.2s",
              }}
            >
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
                  lineHeight: 1.8,
                  marginBottom: "28px",
                  maxWidth: "480px",
                  fontFamily: "var(--font)",
                  fontWeight: 400,
                }}
              >
                At CanFinis, we build state-of-the-art tumor microenvironment platforms to test therapeutics{" "}
                <em>ex vivo</em> and engineer high-efficacy CAR-T cell therapies — from discovery to clinic, we
                partner early when science matters most.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "center" }}>
                <Link href="/canfinis-pipeline" className="btn-primary">
                  Our Pipeline
                  <span style={{ fontSize: "0.8rem" }}>↗</span>
                </Link>
                <Link href="/team" className="btn-outline">
                  Meet the Team
                </Link>
              </div>
            </div>

            {/* Right: stats */}
            <div
              style={{
                opacity: bottomGridVisible ? 1 : 0,
                transform: bottomGridVisible ? "translateX(0)" : "translateX(20px)",
                transition: "opacity 1s ease 0.3s, transform 1s ease 0.3s",
              }}
            >
              <div className="hero-stats-row">
                {STATS.map((stat, i) => (
                  <div key={i} className="hero-stat-item">
                    {/* Top decorative line with pip */}
                    <div className="hero-stat-deco">
                      <div className="hero-stat-line" />
                      <div
                        className="hero-stat-pip"
                        style={{ animationDelay: `${0.4 + i * 0.15}s` }}
                      />
                    </div>
                    <div className="hero-stat-inner">
                      <div className="hero-stat-value">
                        <HeroAnimatedNumber
                          target={stat.value}
                          text={stat.text}
                          suffix={stat.suffix}
                          trigger={bottomGridVisible}
                        />
                      </div>
                      <div className="hero-stat-label">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom padding */}
        <div style={{ height: "clamp(28px, 4vw, 56px)" }} />
      </div>

      {/* ── Scroll indicator ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
          opacity: mounted ? 0.55 : 0,
          transition: "opacity 1s ease 1.5s",
        }}
      >
        <span
          style={{
            fontSize: "0.6rem",
            fontWeight: 600,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            fontFamily: "var(--font)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: "1px",
            height: "36px",
            background: "var(--primary)",
            opacity: 0.5,
            animation: "heroScrollLine 2s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Component-scoped styles ── */}
      <style>{`
        /* Floating shapes */
        .hero-shape {
          position: absolute;
          border-radius: 50%;
          border: 1px solid;
          animation: heroPulse 4s ease-in-out infinite;
        }
        .hero-shape-1 {
          top: 22%;
          left: 22%;
          width: 120px; height: 120px;
          border-color: rgba(196,30,58,0.2);
          animation-delay: 0s;
        }
        .hero-shape-2 {
          bottom: 28%;
          right: 22%;
          width: 90px; height: 90px;
          border-color: rgba(230,100,60,0.25);
          animation-delay: 1.2s;
        }
        .hero-shape-3 {
          top: 45%;
          right: 30%;
          width: 60px; height: 60px;
          border-color: rgba(255,200,120,0.3);
          animation-delay: 2s;
        }
        .hero-shape-4 {
          top: 30%;
          right: 18%;
          width: 80px; height: 80px;
          border-color: rgba(196,30,58,0.15);
          border-radius: 0;
          transform: rotate(45deg);
          animation-delay: 0.6s;
        }
        .hero-shape-5 {
          bottom: 35%;
          left: 18%;
          width: 50px; height: 50px;
          border-color: rgba(230,100,60,0.2);
          border-radius: 0;
          transform: rotate(12deg);
          animation-delay: 1.8s;
        }

        @keyframes heroPulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.06); }
        }
        .hero-shape-4 {
          animation-name: heroPulseSquare;
        }
        .hero-shape-5 {
          animation-name: heroPulseSquare;
        }
        @keyframes heroPulseSquare {
          0%, 100% { opacity: 0.5; transform: rotate(45deg) scale(1); }
          50% { opacity: 0.9; transform: rotate(45deg) scale(1.08); }
        }

        /* Scroll indicator */
        @keyframes heroScrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        /* Bottom grid */
        .hero-bottom-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: end;
          padding-bottom: 0;
          border-top: 1px solid rgba(196,30,58,0.12);
          padding-top: clamp(24px, 3vw, 48px);
        }

        /* Stats row */
        .hero-stats-row {
          display: flex;
          gap: clamp(20px, 3vw, 48px);
          align-items: flex-start;
          justify-content: flex-start;
        }
        .hero-stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex: 1;
        }
        .hero-stat-deco {
          position: relative;
          width: 56px;
          height: 1px;
          background: rgba(180,160,150,0.4);
          margin-bottom: 16px;
        }
        .hero-stat-pip {
          position: absolute;
          top: -4px;
          left: 50%;
          transform: translateX(-50%);
          width: 14px; height: 8px;
          background: rgba(196,30,58,0.4);
          border-radius: 14px 14px 0 0;
          opacity: 0;
          animation: heroStatPip 0.5s ease forwards;
        }
        @keyframes heroStatPip {
          to { opacity: 1; }
        }
        .hero-stat-inner { text-align: center; }
        .hero-stat-value {
          font-size: clamp(1.4rem, 3vw, 2.6rem);
          font-weight: 300;
          color: var(--text);
          line-height: 1;
          margin-bottom: 6px;
          font-family: var(--font-display);
          letter-spacing: -0.02em;
          transition: color 0.3s;
        }
        .hero-stat-item:hover .hero-stat-value { color: var(--primary); }
        .hero-stat-label {
          font-size: clamp(0.6rem, 0.9vw, 0.72rem);
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          white-space: nowrap;
          font-family: var(--font);
          transition: color 0.3s;
        }
        .hero-stat-item:hover .hero-stat-label { color: var(--text); }
        .hero-stat-item {
          cursor: default;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-stat-item:hover { transform: scale(1.06); }

        /* Responsive */
        @media (max-width: 820px) {
          .hero-bottom-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .hero-stats-row {
            justify-content: flex-start;
          }
        }
        @media (max-width: 500px) {
          .hero-stats-row {
            flex-wrap: wrap;
            gap: 24px;
          }
          .hero-stat-item { flex: 0 0 40%; }
        }
      `}</style>
    </section>
  );
}
