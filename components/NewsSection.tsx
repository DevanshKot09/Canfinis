"use client";
import React, { useEffect, useRef, useState } from "react";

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

const EVENTS = [
  {
    date: "09 May, 2024",
    category: "Conference",
    title: "Presentation at CTCR, Pune",
    excerpt: "CanFinis successfully presented our therapeutic methodologies and advanced cell research at the CTCR conference in Pune, India — showcasing our TME platform to leading oncology researchers.",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.08-PM-770x500.jpeg",
    href: "https://canfinis.com/presentation-at-ctcr-pune/",
    tags: ["Clinical", "Research", "Pune"],
  },
  {
    date: "08 Apr, 2024",
    category: "AACR 2024",
    title: "AACR Presentation — San Diego",
    excerpt: "CanFinis showcased clinical research and preclinical studies at the American Association for Cancer Research (AACR) Annual Meeting in San Diego, gaining international recognition.",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.09-PM-770x500.jpeg",
    href: "https://canfinis.com/aacr-presentation-san-diego/",
    tags: ["AACR", "Oncology", "USA"],
  },
  {
    date: "30 Mar, 2023",
    category: "Startup Event",
    title: "Show & Tell, TIE — Dehradun",
    excerpt: "Our team presented the core oncology platforms and strategic vision during the Show & Tell event organized by TIE Dehradun, engaging with top entrepreneurs and investors.",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.09-PM-1-770x500.jpeg",
    href: "https://canfinis.com/show-tell-tie-dehradun/",
    tags: ["TIE", "Startup", "Dehradun"],
  },
];

export default function NewsSection() {
  const { ref, inView } = useInView();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="news"
      style={{
        padding: "100px 0 110px",
        background: "var(--bg-section)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Subtle grid bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          pointerEvents: "none",
        }}
      />

      {/* Top fade line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "1px",
        background: "linear-gradient(to right, transparent, var(--border), transparent)",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* ── Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "56px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <div className="section-tag" style={{ marginBottom: "16px" }}>
              Events &amp; News
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                fontWeight: 700,
                color: "var(--text)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontFamily: "var(--font-display)",
                margin: 0,
              }}
            >
              Latest{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Activities
              </span>{" "}
              &amp; News
            </h2>
          </div>
          <a
            href="https://canfinis.com/events/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ flexShrink: 0 }}
          >
            View All Events
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* ── Cards Grid ── */}
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
          className="events-grid"
        >
          {EVENTS.map((item, i) => (
            <a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                display: "flex",
                flexDirection: "column",
                background: "#fff",
                border: "1px solid var(--border)",
                overflow: "hidden",
                textDecoration: "none",
                color: "inherit",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s, box-shadow 0.35s ease, border-color 0.35s ease`,
                boxShadow: hoveredIdx === i
                  ? "0 24px 72px rgba(196,30,58,0.12), 0 6px 20px rgba(0,0,0,0.06)"
                  : "var(--shadow-sm)",
                borderColor: hoveredIdx === i ? "rgba(196,30,58,0.25)" : "var(--border)",
                borderRadius: "4px",
              }}
            >
              {/* Top accent line */}
              <div
                style={{
                  height: "3px",
                  background: "linear-gradient(90deg, var(--primary), #ff4d6d)",
                  transform: hoveredIdx === i ? "scaleX(1)" : "scaleX(0)",
                  transformOrigin: "left",
                  transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                }}
              />

              {/* Image */}
              <div style={{ position: "relative", height: "210px", overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: hoveredIdx === i ? "scale(1.06)" : "scale(1)",
                    transition: "transform 0.55s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
                {/* Gradient overlay */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 55%)",
                }} />
                {/* Category badge */}
                <span
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "14px",
                    background: "var(--primary)",
                    color: "#fff",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    padding: "5px 13px",
                    borderRadius: "2px",
                  }}
                >
                  {item.category}
                </span>
              </div>

              {/* Body */}
              <div style={{ padding: "26px 28px 30px", flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Date */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    marginBottom: "12px",
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--primary)",
                      fontWeight: 600,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {item.date}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: hoveredIdx === i ? "var(--primary)" : "var(--text)",
                    lineHeight: 1.35,
                    marginBottom: "12px",
                    fontFamily: "var(--font-display)",
                    transition: "color 0.3s",
                  }}
                >
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p
                  style={{
                    fontSize: "0.86rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.72,
                    flex: 1,
                    marginBottom: "20px",
                    fontWeight: 400,
                  }}
                >
                  {item.excerpt}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", gap: "7px", flexWrap: "wrap", marginBottom: "20px" }}>
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(196,30,58,0.07)",
                        color: "var(--primary)",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        padding: "4px 10px",
                        borderRadius: "2px",
                        textTransform: "uppercase",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "var(--primary)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  <div
                    style={{
                      width: hoveredIdx === i ? "32px" : "20px",
                      height: "1.5px",
                      background: "var(--primary)",
                      transition: "width 0.3s ease",
                    }}
                  />
                  <span>Read More</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    style={{
                      transform: hoveredIdx === i ? "translateX(3px)" : "translateX(0)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom fade line */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
        background: "linear-gradient(to right, transparent, var(--border), transparent)",
      }} />

      <style>{`
        .events-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        @media (max-width: 1024px) {
          .events-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .events-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
