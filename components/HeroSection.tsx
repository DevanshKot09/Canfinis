"use client";
import { useState, useEffect, useCallback, useRef } from "react";

const SLIDES = [
  {
    id: 1,
    tagline: "Cell Therapy · Oncology · Precision Medicine",
    headline: "Empowering Tomorrow's Health",
    accent: "with Innovative CAR-T Solutions",
    subtext:
      "Pioneering cell therapy that transforms how cancer is treated — targeting solid tumors across India and Southeast Asia.",
    cta: { label: "Explore Our Science", href: "/about-us" },
    video: { label: "Watch Overview", href: "https://www.youtube.com/watch?v=c7HS3dBV3SI" },
    bg: "/iiser-kolkata-lab.png",
  },
  {
    id: 2,
    tagline: "Tumor Microenvironment · Drug Discovery · CAR-T",
    headline: "CanFinis CAR-T Platforms",
    accent: "Preclinical ex vivo Testing Solutions",
    subtext:
      "An innovative tumor microenvironment platform testing standard care drugs and novel molecules ex vivo at the preclinical stage.",
    cta: { label: "Our Pipeline", href: "/canfinis-pipeline" },
    video: { label: "Watch Overview", href: "https://www.youtube.com/watch?v=c7HS3dBV3SI" },
    bg: "/cart-cell-therapy.png",
  },
];

function useBiotechParticleCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      r: number; alpha: number; color: string;
      pulseSpeed: number; pulseAngle: number;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = [
      "rgba(196,30,58,",    // Deep primary red
      "rgba(230,57,70,",    // Bright light red
      "rgba(217,119,6,",    // Amber
      "rgba(209,196,184,",  // Warm sand
    ];
    const COUNT = 35; // Muted density to keep it clean

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 3 + 1,
        alpha: Math.random() * 0.25 + 0.05,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        pulseSpeed: 0.01 + Math.random() * 0.015,
        pulseAngle: Math.random() * Math.PI,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Light biological connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(196,30,58,${0.04 * (1 - dist / 160)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulseAngle += p.pulseSpeed;

        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        const scale = 1 + Math.sin(p.pulseAngle) * 0.1;
        const currentRadius = p.r * scale;

        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, [canvasRef]);
}

export default function HeroSection({ topOffset }: { topOffset: string }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useBiotechParticleCanvas(canvasRef);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const nextSlide = useCallback(() => {
    setActive((a) => (a + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = SLIDES[active];

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        background: "linear-gradient(155deg, #FFFDF7 0%, #FDF9F0 45%, #F6F1E5 100%)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: `calc(${topOffset} + 80px)`,
        paddingBottom: "60px",
        minHeight: "70vh",
      }}
    >
      {/* Slide background images — cross-fade */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            opacity: i === active ? 0.18 : 0,
            transition: "opacity 1.4s cubic-bezier(0.16,1,0.3,1)",
            backgroundImage: `url(${s.bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: i === active ? "scale(1.04)" : "scale(1)",
            willChange: "opacity, transform",
          }}
        />
      ))}
      {/* Interactive canvas background */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />

      {/* Giant watermark - CANFINIS + THERAPEUTICS layered */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          userSelect: "none",
          textAlign: "center",
          zIndex: 2,
          opacity: loaded ? 1 : 0,
          transition: "opacity 1.5s ease 0.3s",
          lineHeight: 1,
        }}
      >
        <div
          style={{
            fontSize: "clamp(70px, 18vw, 240px)",
            fontWeight: 900,
            whiteSpace: "nowrap",
            color: "transparent",
            WebkitTextStroke: "1.5px rgba(196,30,58,0.12)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            fontFamily: "var(--font-display)",
          }}
        >
          CANFINIS
        </div>
        <div
          style={{
            fontSize: "clamp(18px, 4.5vw, 60px)",
            fontWeight: 700,
            whiteSpace: "nowrap",
            color: "transparent",
            WebkitTextStroke: "1px rgba(196,30,58,0.08)",
            letterSpacing: "0.55em",
            lineHeight: 1,
            fontFamily: "var(--font-display)",
            marginTop: "-4px",
          }}
        >
          THERAPEUTICS
        </div>
      </div>

      {/* Ambient glows */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "15%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(196,30,58,0.04) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "15%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(217,119,6,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Centered Main Content */}
      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: "880px",
        }}
      >
        {/* Tagline Badge */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(12px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
            marginBottom: "28px",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(196,30,58,0.05)",
            padding: "6px 16px",
            border: "1px solid rgba(196,30,58,0.1)",
            borderRadius: "100px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--primary)",
              boxShadow: "0 0 8px var(--primary)",
            }}
          />
          <span
            style={{
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontFamily: "var(--font)",
            }}
          >
            {slide.tagline}
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(2.4rem, 5.5vw, 4.8rem)",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.1,
            marginBottom: "16px",
            letterSpacing: "-0.03em",
            fontFamily: "var(--font-display)",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
          }}
        >
          {slide.headline}
        </h1>

        {/* Accent Subheading */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(18px)",
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s",
            marginBottom: "28px",
            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
            fontWeight: 500,
            color: "var(--primary)",
            fontFamily: "var(--font-display)",
            letterSpacing: "-0.01em",
          }}
        >
          {slide.accent}
        </div>

        {/* Subtext */}
        <p
          style={{
            fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)",
            color: "var(--text-muted)",
            fontWeight: 400,
            lineHeight: 1.8,
            maxWidth: "680px",
            marginBottom: "40px",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
            fontFamily: "var(--font)",
          }}
        >
          {slide.subtext}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "16px",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
          }}
        >
          <a href={slide.cta.href} className="btn-primary">
            {slide.cta.label}
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href={slide.video.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ display: "inline-flex", gap: "10px", alignItems: "center" }}
          >
            <span
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                background: "rgba(196,30,58,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--primary)",
              }}
            >
              <svg width="8" height="8" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 1l9 5-9 5V1z" />
              </svg>
            </span>
            {slide.video.label}
          </a>
        </div>
      </div>

      {/* Slide Indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          display: "flex",
          gap: "8px",
          zIndex: 20,
        }}
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: active === i ? "36px" : "8px",
              height: "4px",
              borderRadius: "2px",
              background: active === i ? "var(--primary)" : "rgba(196,30,58,0.2)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}
