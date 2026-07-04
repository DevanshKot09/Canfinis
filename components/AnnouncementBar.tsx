"use client";
import { useState, useEffect } from "react";

export default function AnnouncementBar({
  onVisibilityChange,
}: {
  onVisibilityChange: (v: boolean) => void;
}) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
      onVisibilityChange(true);
    }, 600);
    return () => clearTimeout(timer);
  }, [onVisibilityChange]);

  const dismiss = () => {
    setVisible(false);
    setDismissed(true);
    onVisibilityChange(false);
  };

  if (dismissed) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        background: "var(--primary)",
        color: "#fff",
        height: visible ? "40px" : "0px",
        overflow: "hidden",
        transition: "height 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "40px",
          padding: "0 48px",
          position: "relative",
          gap: "12px",
        }}
      >
        {/* Ping dot */}
        <span style={{ position: "relative", display: "inline-flex", width: "8px", height: "8px", flexShrink: 0 }}>
          <span
            className="animate-ping"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.7)",
            }}
          />
          <span
            style={{
              position: "relative",
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#fff",
              display: "block",
            }}
          />
        </span>

        <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" }}>
          CanFinis pioneers CAR-T Cell Therapy for Solid Tumors — India & SE Asia
        </span>

        <a
          href="#about"
          style={{
            padding: "4px 14px",
            background: "#fff",
            color: "var(--primary)",
            fontSize: "0.7rem",
            fontWeight: 600,
            textDecoration: "none",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            borderRadius: "2px",
            transition: "background 0.2s",
            flexShrink: 0,
          }}
        >
          Learn More
        </a>

        <button
          onClick={dismiss}
          aria-label="Dismiss announcement"
          style={{
            position: "absolute",
            right: "16px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            fontSize: "1rem",
            padding: "4px",
            lineHeight: 1,
            opacity: 0.8,
            transition: "opacity 0.2s",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
