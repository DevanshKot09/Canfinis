"use client";
import React from "react";
import Link from "next/link";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
}

export default function PageBanner({ title, subtitle, breadcrumbs }: PageBannerProps) {
  return (
    <div
      style={{
        background: "#060606",
        padding: "120px 0 80px",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      {/* Biotech grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(196,30,58,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          pointerEvents: "none",
          opacity: 0.8,
        }}
      />

      {/* Decorative pulse blur */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "10%",
          transform: "translateY(-50%)",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(196,30,58,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* Breadcrumbs */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.05em",
              color: "rgba(255, 255, 255, 0.5)",
              fontFamily: "var(--font)",
            }}
          >
            <Link
              href="/"
              style={{
                color: "rgba(255, 255, 255, 0.5)",
                textDecoration: "none",
                transition: "color 0.25s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.5)")}
            >
              CANFINIS
            </Link>

            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>&gt;</span>
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    style={{
                      color: "rgba(255, 255, 255, 0.5)",
                      textDecoration: "none",
                      transition: "color 0.25s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.5)")}
                  >
                    {crumb.label.toUpperCase()}
                  </Link>
                ) : (
                  <span style={{ color: "var(--primary)", fontWeight: 600 }}>
                    {crumb.label.toUpperCase()}
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#ffffff",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              fontFamily: "var(--font-display)",
              margin: 0,
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              style={{
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                color: "rgba(255, 255, 255, 0.7)",
                fontWeight: 400,
                lineHeight: 1.6,
                maxWidth: "600px",
                margin: 0,
                fontFamily: "var(--font)",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
