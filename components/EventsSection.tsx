"use client";
import { useRef, useState, useEffect } from "react";

const events = [
  {
    id: 1,
    title: "Presentation at CTCR, Pune",
    date: "09 May, 2024",
    category: "Activities and News",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.08-PM-770x500.jpeg",
    href: "https://canfinis.com/presentation-at-ctcr-pune/",
    description: "Canfinis presented groundbreaking research insights at the Clinical Trial Centre for Research (CTCR) in Pune, showcasing our latest therapeutic pipeline developments.",
    tags: ["Conference", "Research", "Clinical"],
  },
  {
    id: 2,
    title: "AACR Presentation — San Diego",
    date: "08 Apr, 2024",
    category: "Activities and News",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.09-PM-770x500.jpeg",
    href: "https://canfinis.com/aacr-presentation-san-diego/",
    description: "Our scientific team delivered a compelling presentation at the American Association for Cancer Research (AACR) Annual Meeting, highlighting advancements in cancer therapeutics.",
    tags: ["AACR", "Oncology", "Innovation"],
  },
  {
    id: 3,
    title: "Show & Tell, TIE — Dehradun",
    date: "30 Mar, 2023",
    category: "Activities and News",
    image: "https://canfinis.com/wp-content/uploads/2024/08/WhatsApp-Image-2024-08-23-at-3.16.09-PM-1-770x500.jpeg",
    href: "https://canfinis.com/show-tell-tie-dehradun/",
    description: "Canfinis participated in TIE Dehradun's prestigious Show & Tell event, presenting our vision for next-generation biotherapeutics to a distinguished panel of industry leaders.",
    tags: ["TIE", "Startup", "Biotech"],
  },
];

export default function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="events"
      style={{
        background: "var(--bg)",
        padding: "120px 0 130px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(rgba(196,30,58,0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
        }}
      />

      {/* Top decorative line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "80px",
          background: "linear-gradient(to bottom, transparent, var(--primary))",
        }}
      />

      <div
        className="container"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "72px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <span className="section-tag" style={{ justifyContent: "center" }}>
            Events &amp; News
          </span>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "var(--text)",
              marginTop: "20px",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Latest Activities &amp;{" "}
            <span style={{ color: "var(--primary)" }}>Milestones</span>
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "1.05rem",
              maxWidth: "520px",
              margin: "18px auto 0",
              lineHeight: 1.7,
            }}
          >
            Explore our recent conference presentations, research highlights,
            and industry engagements.
          </p>
        </div>

        {/* Events Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
          }}
        >
          {events.map((event, i) => (
            <a
              key={event.id}
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredCard(event.id)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                display: "block",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--border)",
                background: "#fff",
                textDecoration: "none",
                color: "inherit",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s, box-shadow 0.3s ease, border-color 0.3s ease`,
                boxShadow: hoveredCard === event.id
                  ? "0 24px 80px rgba(196,30,58,0.14), 0 8px 24px rgba(0,0,0,0.08)"
                  : "var(--shadow-sm)",
                borderColor: hoveredCard === event.id
                  ? "rgba(196,30,58,0.3)"
                  : "var(--border)",
              }}
            >
              {/* Image */}
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  height: "220px",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.image}
                  alt={event.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transform: hoveredCard === event.id ? "scale(1.06)" : "scale(1)",
                    transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
                  }}
                />
                {/* Gradient overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)",
                  }}
                />
                {/* Category badge */}
                <span
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    background: "var(--primary)",
                    color: "#fff",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "5px 12px",
                    borderRadius: "100px",
                  }}
                >
                  {event.category}
                </span>
              </div>

              {/* Content */}
              <div style={{ padding: "28px 28px 32px" }}>
                {/* Date row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--primary)",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                    }}
                  >
                    {event.date}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: hoveredCard === event.id ? "var(--primary)" : "var(--text)",
                    lineHeight: 1.35,
                    marginBottom: "12px",
                    transition: "color 0.3s",
                  }}
                >
                  {event.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.7,
                    marginBottom: "20px",
                  }}
                >
                  {event.description}
                </p>

                {/* Tags */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "22px" }}>
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(196,30,58,0.07)",
                        color: "var(--primary)",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        padding: "4px 10px",
                        borderRadius: "100px",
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
                    gap: "6px",
                    color: "var(--primary)",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                  }}
                >
                  Read More
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    style={{
                      transform: hoveredCard === event.id ? "translateX(4px)" : "translateX(0)",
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

        {/* View All Button */}
        <div
          style={{
            textAlign: "center",
            marginTop: "60px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s",
          }}
        >
          <a
            href="https://canfinis.com/events/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "1.5px solid var(--primary)",
              color: "var(--primary)",
              background: "transparent",
              padding: "14px 36px",
              borderRadius: "100px",
              fontWeight: 600,
              fontSize: "0.875rem",
              letterSpacing: "0.06em",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "background 0.3s, color 0.3s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "var(--primary)";
              (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--primary)";
            }}
          >
            View All Events
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "1px",
          height: "80px",
          background: "linear-gradient(to top, transparent, var(--primary))",
        }}
      />
    </section>
  );
}
