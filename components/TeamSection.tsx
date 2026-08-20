"use client";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────── Intersection helper ─────────────────────── */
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

/* ─────────────────────── Avatar ─────────────────────── */
function TeamAvatar({ name, image }: { name: string; image?: string }) {
  const [error, setError] = useState(false);

  const initials = name
    .split(" ")
    .filter(n => !n.startsWith("Dr.") && !n.startsWith("PhD") && !n.startsWith("MD") && !n.includes(",") && n.length > 0)
    .map(n => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (image && !error) {
    return (
      <img
        src={image}
        alt={name}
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
        onError={() => setError(true)}
      />
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #111111 0%, #1d1d1d 100%)",
        color: "rgba(255, 255, 255, 0.3)",
        fontFamily: "var(--font-display)",
        fontSize: "3.5rem",
        fontWeight: 300,
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute", inset: 0, opacity: 0.08,
        backgroundImage: "radial-gradient(circle, var(--primary) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }} />
      <span style={{ position: "relative", zIndex: 2 }}>{initials || name[0]}</span>
    </div>
  );
}

/* ─────────────────────── Social icons SVGs ─────────────────────── */
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

const WebIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

/* ─────────────────────── Types ─────────────────────── */
interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  email?: string;
  website?: string;
}

interface TeamMember {
  image?: string;
  name: string;
  role: string;
  shortRole: string;
  desc: string;
  index: string;
  social?: SocialLinks;
}

interface AdvisorMember {
  name: string;
  spec: string;
  role: string;
  image?: string;
  desc?: string;
  social?: SocialLinks;
}

type ModalMember = {
  name: string;
  role: string;
  spec?: string;
  shortRole?: string;
  image?: string;
  desc?: string;
  social?: SocialLinks;
};

/* ─────────────────────── Data ─────────────────────── */
const CO_FOUNDERS: TeamMember[] = [
  {
    image: "/amjad-husain.jpg",
    name: "Dr. Amjad Husain",
    role: "Co-Founder",
    shortRole: "Cell Biology & Strategy",
    desc: "Renowned scientist and expert, guiding the strategic development and cell biology platforms at CanFinis Therapeutics. With decades of pioneering research in cellular biology, Dr. Husain brings unparalleled scientific rigor to the company's foundational platforms.",
    index: "01",
    social: { linkedin: "#", twitter: "#", email: "amjad@canfinis.com" },
  },
  {
    image: "/chandra-ghosh.jpg",
    name: "Dr. Chandra Ghosh",
    role: "Co-Founder",
    shortRole: "Oncology & Immunotherapy",
    desc: "Pioneering researcher specializing in oncology and cellular immunotherapies targeting solid tumors. Dr. Ghosh has led groundbreaking studies in tumor-infiltrating lymphocyte therapies and advanced the understanding of cancer immune evasion mechanisms.",
    index: "02",
    social: { linkedin: "#", email: "chandra@canfinis.com" },
  },
  {
    image: "/pradip-majumder.jpg",
    name: "Dr. Pradip Majumder",
    role: "Co-Founder",
    shortRole: "Cancer Genetics & TME",
    desc: "Leading expert in cancer genetics and ex vivo tumor microenvironment platforms driving translational clinical success. Dr. Majumder's research has been instrumental in developing patient-specific cancer models that bridge laboratory findings to clinical outcomes.",
    index: "03",
    social: { linkedin: "#", twitter: "#", email: "pradip@canfinis.com" },
  },
];

const LEADERSHIP: TeamMember[] = [
  {
    image: "/deepak-rakheja.png",
    name: "Deepak Rakheja, MBA",
    role: "Chief Business Officer",
    shortRole: "Business Development & Strategy",
    desc: "Oversees corporate development, strategic pharmaceutical partnerships, and commercialization strategies at CanFinis. With an extensive background in biotech business development, Deepak has forged key alliances that accelerate CanFinis's path to market.",
    index: "04",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    name: "Aanvee",
    role: "Investment Associate (US)",
    shortRole: "Global Investment & Partnerships",
    desc: "Manages North American investment opportunities, venture relationships, and strategic cross-border financing. Aanvee brings deep expertise in biotech venture ecosystems across the US and drives CanFinis's capital formation strategy.",
    index: "05",
    social: { linkedin: "#" },
  },
  {
    name: "Manav Jain",
    role: "Financial Strategist",
    shortRole: "Financial Planning & Allocation",
    desc: "Directs financial planning, capital allocation policies, and corporate financial structuring. Manav brings rigorous analytical frameworks to ensure CanFinis maintains financial resilience while investing strategically in R&D and clinical programs.",
    index: "06",
    social: { linkedin: "#", email: "manav@canfinis.com" },
  },
];

const SCIENTIFIC_TEAM: TeamMember[] = [
  {
    image: "/Davarpan Mitra.png",
    name: "Davarpan Mitra",
    role: "Lead Scientist",
    shortRole: "Platform Development & R&D",
    desc: "Heads laboratory development of the ex vivo tumor microenvironment platform and pipeline validation. Davarpan leads a multidisciplinary team pushing the boundaries of patient-derived tumor models and biomarker discovery.",
    index: "07",
    social: { linkedin: "#", email: "davarpan@canfinis.com" },
  },
  {
    name: "Rimi Mukherji",
    role: "Project Scientist",
    shortRole: "CAR-T Research & Assays",
    desc: "Drives research and execution of CAR-T construct engineering and cell-based characterization assays. Rimi's expertise in immunological assay development ensures the highest quality validation of CanFinis's cellular therapy constructs.",
    index: "08",
    social: { linkedin: "#" },
  },
];

const ADVISORS: AdvisorMember[] = [
  {
    name: "Dr. Badal Kumar Sahu",
    image: "/badal-sahu.png",
    role: "Clinical Advisor",
    spec: "Surgical Oncology",
    desc: "Distinguished surgical oncologist with expertise in minimally invasive cancer procedures and translational clinical research. Provides strategic guidance on clinical trial design and patient selection for CanFinis's pipeline.",
    social: { linkedin: "#", email: "badal@canfinis.com" },
  },
  {
    name: "Dr. Manas Kr. Mondal",
    image: "/manas-mondal.jpg",
    role: "Clinical Advisor",
    spec: "Medical Oncology",
    desc: "Renowned medical oncologist specializing in hematological malignancies and solid tumor management. Guides CanFinis on clinical endpoints, regulatory strategy, and emerging standards of care in oncology.",
    social: { linkedin: "#" },
  },
  {
    name: "Dr. Pinaki Roy",
    image: "/Dr. Pinaki Roy.png",
    role: "Clinical Advisor",
    spec: "Radiation Oncology",
    desc: "Expert in radiation oncology with a focus on combined modality approaches and radio-immunotherapy synergies. Advises on the integration of CanFinis platforms with existing radiation treatment paradigms.",
    social: { linkedin: "#", email: "pinaki@canfinis.com" },
  },
  {
    name: "Dr. Manjusha Biswas, MD",
    role: "Clinical Advisor",
    spec: "Clinical Pathology",
    desc: "Specialist in clinical pathology and biomarker validation, providing critical oversight on diagnostic assays and histopathological evaluation supporting CanFinis's clinical development programs.",
    social: { linkedin: "#" },
  },
];

const SCIENTIFIC_ADVISORS: AdvisorMember[] = [
  {
    name: "Dr. Maloy Ghosh, PhD",
    image: "/maloy-ghosh.png",
    role: "Senior Scientific Advisor",
    spec: "CSO Zomotor · CAR-T & Cellular Medicine",
    desc: "Internationally recognized expert in CAR-T cell therapy and cellular medicine. As CSO of Zomotor, Dr. Ghosh brings a wealth of experience in translating cutting-edge immunotherapy research into viable clinical products, providing CanFinis with world-class scientific advisory support.",
    social: { linkedin: "#", twitter: "#", website: "#" },
  },
];

/* ─────────────────────── Modal ─────────────────────── */
function MemberModal({ member, onClose }: { member: ModalMember; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const [imgError, setImgError] = useState(false);

  const initials = member.name
    .split(" ")
    .filter(n => !n.startsWith("Dr.") && !n.startsWith("PhD") && !n.startsWith("MD") && !n.includes(",") && n.length > 0)
    .map(n => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(0,0,0,0.78)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          animation: "modalBackdropIn 0.3s ease",
        }}
      />

      {/* Centering wrapper */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${member.name} profile`}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            pointerEvents: "all",
            background: "linear-gradient(135deg, rgba(16,16,16,0.99) 0%, rgba(24,24,24,0.99) 100%)",
            border: "1px solid rgba(196,30,58,0.22)",
            borderRadius: "3px",
            maxWidth: "660px",
            width: "100%",
            maxHeight: "90vh",
            overflowY: "auto",
            boxShadow: "0 48px 130px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.04) inset",
            animation: "modalPanelIn 0.38s cubic-bezier(0.16, 1, 0.3, 1)",
            position: "relative",
          }}
          className="member-modal-panel"
        >
          {/* Top gradient accent */}
          <div style={{
            height: "3px",
            background: "linear-gradient(90deg, var(--primary) 0%, #ff4d6d 50%, transparent 100%)",
            borderRadius: "3px 3px 0 0",
          }} />

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close profile modal"
            style={{
              position: "absolute",
              top: "18px",
              right: "18px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "rgba(255,255,255,0.55)",
              transition: "all 0.2s",
              zIndex: 10,
            }}
            className="modal-close-btn"
          >
            <CloseIcon />
          </button>

          {/* ── Hero row: photo + name ── */}
          <div style={{ display: "grid", gridTemplateColumns: "190px 1fr" }} className="modal-hero-grid">
            {/* Photo */}
            <div style={{
              width: "190px",
              height: "220px",
              overflow: "hidden",
              background: "#0e0e0e",
              position: "relative",
              flexShrink: 0,
            }}>
              {member.image && !imgError ? (
                <>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                      filter: "grayscale(15%) contrast(1.05)",
                      opacity: 0.95,
                    }}
                    onError={() => setImgError(true)}
                  />
                  {/* Fade right edge into modal bg */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to right, transparent 55%, rgba(16,16,16,0.99))",
                  }} />
                  {/* Fade bottom */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, height: "50px",
                    background: "linear-gradient(to top, rgba(16,16,16,0.99), transparent)",
                  }} />
                </>
              ) : (
                <div style={{
                  width: "100%", height: "100%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "linear-gradient(135deg, #0d0d0d 0%, #181818 100%)",
                  color: "rgba(255,255,255,0.18)",
                  fontSize: "4rem", fontWeight: 300,
                  fontFamily: "var(--font-display)", position: "relative",
                }}>
                  <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(circle, rgba(196,30,58,0.18) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }} />
                  <span style={{ position: "relative", zIndex: 1 }}>{initials || member.name[0]}</span>
                </div>
              )}
            </div>

            {/* Name / role area */}
            <div style={{
              padding: "32px 52px 26px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}>
              <div style={{
                fontSize: "0.57rem", fontWeight: 700,
                letterSpacing: "0.28em", textTransform: "uppercase",
                color: "var(--primary)", marginBottom: "10px",
                fontFamily: "var(--font)",
              }}>
                {member.role}
              </div>
              <h2 style={{
                fontSize: "1.5rem", fontWeight: 700,
                color: "#ffffff", letterSpacing: "-0.02em",
                fontFamily: "var(--font-display)", lineHeight: 1.2,
                marginBottom: "8px", margin: "0 0 8px",
              }}>
                {member.name}
              </h2>
              {(member.shortRole || member.spec) && (
                <div style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.38)",
                  fontFamily: "var(--font)", fontWeight: 400,
                  marginTop: "4px",
                }}>
                  {member.shortRole || member.spec}
                </div>
              )}
              <div style={{
                width: "36px", height: "2px",
                background: "linear-gradient(90deg, var(--primary), transparent)",
                marginTop: "18px",
              }} />
            </div>
          </div>

          {/* ── About ── */}
          {member.desc && (
            <div style={{
              padding: "24px 30px 22px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div style={{
                fontSize: "0.57rem", fontWeight: 700,
                letterSpacing: "0.22em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)", marginBottom: "12px",
                fontFamily: "var(--font)",
              }}>
                About
              </div>
              <p style={{
                fontSize: "0.88rem",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.78, fontFamily: "var(--font)",
                fontWeight: 400, margin: 0,
              }}>
                {member.desc}
              </p>
            </div>
          )}

          {/* ── Social / Connect ── */}
          {member.social && Object.values(member.social).some(Boolean) && (
            <div style={{
              padding: "18px 30px 30px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
            }}>
              <div style={{
                fontSize: "0.57rem", fontWeight: 700,
                letterSpacing: "0.22em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.28)", marginBottom: "14px",
                fontFamily: "var(--font)",
              }}>
                Connect
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "9px 18px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      fontFamily: "var(--font)", fontWeight: 500,
                      transition: "all 0.22s", cursor: "pointer",
                    }}
                    className="modal-social-btn"
                    data-platform="linkedin"
                  >
                    <LinkedInIcon /> LinkedIn
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on X`}
                    style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "9px 18px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      fontFamily: "var(--font)", fontWeight: 500,
                      transition: "all 0.22s", cursor: "pointer",
                    }}
                    className="modal-social-btn"
                    data-platform="twitter"
                  >
                    <TwitterIcon /> Twitter / X
                  </a>
                )}
                {member.social.email && (
                  <a
                    href={`mailto:${member.social.email}`}
                    aria-label={`Email ${member.name}`}
                    style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "9px 18px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      fontFamily: "var(--font)", fontWeight: 500,
                      transition: "all 0.22s", cursor: "pointer",
                    }}
                    className="modal-social-btn"
                    data-platform="email"
                  >
                    <EmailIcon /> Email
                  </a>
                )}
                {member.social.website && (
                  <a
                    href={member.social.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} website`}
                    style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "9px 18px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      fontFamily: "var(--font)", fontWeight: 500,
                      transition: "all 0.22s", cursor: "pointer",
                    }}
                    className="modal-social-btn"
                    data-platform="website"
                  >
                    <WebIcon /> Website
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modalBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalPanelIn {
          from { opacity: 0; transform: translateY(28px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0)   scale(1); }
        }
        .modal-close-btn:hover {
          background: rgba(196,30,58,0.15) !important;
          border-color: rgba(196,30,58,0.45) !important;
          color: var(--primary) !important;
        }
        .modal-social-btn:hover {
          background: rgba(196,30,58,0.1) !important;
          border-color: rgba(196,30,58,0.3) !important;
          color: #fff !important;
        }
        .modal-social-btn[data-platform="linkedin"]:hover { color: #58a6ff !important; }
        .modal-social-btn[data-platform="twitter"]:hover  { color: #fff !important; }
        .modal-social-btn[data-platform="email"]:hover    { color: var(--primary) !important; }
        .modal-social-btn[data-platform="website"]:hover  { color: #4ade80 !important; }
        .member-modal-panel::-webkit-scrollbar { width: 4px; }
        .member-modal-panel::-webkit-scrollbar-track { background: transparent; }
        .member-modal-panel::-webkit-scrollbar-thumb { background: rgba(196,30,58,0.35); border-radius: 2px; }
        @media (max-width: 540px) {
          .modal-hero-grid { grid-template-columns: 1fr !important; }
          .modal-hero-grid > div:first-child { width: 100% !important; height: 160px !important; }
        }
      `}</style>
    </>
  );
}

/* ─────────────────────── Advisor Card ─────────────────────── */
function AdvisorCard({
  member,
  i,
  inView,
  delayOffset = 0,
  onOpen,
}: {
  member: AdvisorMember;
  i: number;
  inView: boolean;
  delayOffset?: number;
  onOpen: () => void;
}) {
  return (
    <div
      onClick={onOpen}
      role="button"
      tabIndex={0}
      aria-label={`View ${member.name} profile`}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onOpen(); }}
      style={{
        border: "1px solid var(--border)",
        background: "#fff",
        overflow: "hidden",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(36px)",
        transition: `all 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delayOffset + i * 0.1}s`,
        position: "relative",
        cursor: "pointer",
        outline: "none",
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
      <div style={{ height: "280px", overflow: "hidden", background: "#111", position: "relative" }}>
        <TeamAvatar name={member.name} image={member.image} />
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(196,30,58,0.6) 0%, transparent 60%)",
            opacity: 0, transition: "opacity 0.4s",
          }}
          className="advisor-gradient"
        />
        {/* Hover hint */}
        <div className="advisor-click-hint" style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,0.42)", opacity: 0, transition: "opacity 0.3s",
        }}>
          <span style={{
            color: "#fff", fontSize: "0.68rem", fontWeight: 600,
            letterSpacing: "0.18em", textTransform: "uppercase",
            fontFamily: "var(--font)",
            background: "rgba(196,30,58,0.88)",
            padding: "8px 18px", borderRadius: "2px",
          }}>View Profile</span>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "24px 24px 28px" }}>
        <div style={{
          fontSize: "0.6rem", fontWeight: 700,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "var(--primary)", marginBottom: "6px",
          fontFamily: "var(--font)",
        }}>
          {member.role}
        </div>
        <h3 style={{
          fontSize: "1.15rem", fontWeight: 700,
          color: "var(--text)", marginBottom: "4px",
          letterSpacing: "-0.01em",
          fontFamily: "var(--font-display)",
          transition: "color 0.2s",
        }} className="advisor-name">
          {member.name}
        </h3>
        <div style={{
          fontSize: "0.78rem", color: "var(--text-muted)",
          fontFamily: "var(--font)", fontWeight: 400,
          marginBottom: member.desc ? "14px" : 0,
        }}>
          {member.spec}
        </div>
        {member.desc && (
          <>
            <div style={{
              width: "28px", height: "1.5px",
              background: "var(--primary)",
              marginBottom: "12px",
              transition: "width 0.3s",
            }} className="advisor-line" />
            <p style={{
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              fontWeight: 400,
              lineHeight: 1.65,
              fontFamily: "var(--font)",
              margin: 0,
            }}>
              {member.desc}
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────── Section renderer ─────────────────────── */
function renderSection(
  title: string,
  list: TeamMember[],
  inView: boolean,
  onOpenMember: (m: ModalMember) => void
) {
  return (
    <div style={{ marginBottom: "100px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "48px" }}>
        <span style={{
          fontSize: "0.62rem", fontWeight: 700,
          letterSpacing: "0.25em", color: "var(--primary)",
          textTransform: "uppercase", fontFamily: "var(--font)",
        }}>
          {title}
        </span>
        <div style={{
          flex: 1, height: "1px",
          background: "linear-gradient(to right, var(--primary), transparent)",
        }} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: list.length === 1
            ? "minmax(0, 420px)"
            : list.length === 2
              ? "repeat(2, minmax(0, 380px))"
              : "repeat(3, 1fr)",
          gap: list.length < 3 ? "24px" : "2px",
          background: list.length < 3 ? "transparent" : "var(--border)",
          justifyContent: list.length < 3 ? "center" : undefined,
          margin: list.length < 3 ? "0 auto" : undefined,
        }}
        className="team-founders-grid"
      >
        {list.map((member, i) => (
          <div
            key={i}
            onClick={() => onOpenMember(member)}
            role="button"
            tabIndex={0}
            aria-label={`View ${member.name} profile`}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onOpenMember(member); }}
            style={{
              background: "var(--bg)",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
              position: "relative",
              overflow: "hidden",
              cursor: "pointer",
              outline: "none",
            }}
            className="founder-card"
          >
            {/* Image block */}
            <div
              style={{ position: "relative", height: "400px", overflow: "hidden", background: "#111" }}
              className="founder-img-wrap"
            >
              <TeamAvatar name={member.name} image={member.image} />

              {/* Corner frames */}
              <div style={{
                position: "absolute", top: "14px", left: "14px",
                width: "36px", height: "36px",
                borderTop: "2px solid rgba(255,255,255,0.25)",
                borderLeft: "2px solid rgba(255,255,255,0.25)",
                transition: "border-color 0.3s", pointerEvents: "none",
              }} className="founder-corner-tl" />
              <div style={{
                position: "absolute", bottom: "14px", right: "14px",
                width: "36px", height: "36px",
                borderBottom: "2px solid rgba(255,255,255,0.25)",
                borderRight: "2px solid rgba(255,255,255,0.25)",
                transition: "border-color 0.3s", pointerEvents: "none",
              }} className="founder-corner-br" />

              {/* Index watermark */}
              <div style={{
                position: "absolute", top: "14px", right: "18px",
                fontSize: "5rem", fontWeight: 900,
                color: "rgba(255,255,255,0.04)",
                fontFamily: "var(--font-display)", lineHeight: 1,
                pointerEvents: "none", userSelect: "none",
              }}>
                {member.index}
              </div>

              {/* Gradient overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(196,30,58,0.75) 0%, rgba(196,30,58,0.1) 45%, transparent 100%)",
                opacity: 0, transition: "opacity 0.5s ease",
              }} className="founder-gradient" />

              {/* "View Profile" hover hint */}
              <div className="founder-click-hint" style={{
                position: "absolute",
                bottom: "18px",
                left: "50%",
                transform: "translateX(-50%) translateY(8px)",
                color: "#fff",
                fontSize: "0.65rem", fontWeight: 600,
                letterSpacing: "0.18em", textTransform: "uppercase",
                fontFamily: "var(--font)",
                opacity: 0,
                transition: "opacity 0.3s, transform 0.3s",
                whiteSpace: "nowrap", pointerEvents: "none",
              }}>
                View Profile →
              </div>
            </div>

            {/* Text block */}
            <div
              style={{ padding: "28px 28px 32px", borderTop: "2px solid transparent", transition: "border-color 0.3s" }}
              className="founder-text-block"
            >
              <div style={{
                fontSize: "0.62rem", fontWeight: 700,
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: "var(--primary)", marginBottom: "8px",
                fontFamily: "var(--font)",
              }}>
                {member.role}
              </div>
              <h3 style={{
                fontSize: "1.3rem", fontWeight: 700,
                color: "var(--text)", marginBottom: "4px",
                letterSpacing: "-0.01em",
                fontFamily: "var(--font-display)",
                transition: "color 0.2s",
              }} className="founder-name">
                {member.name}
              </h3>
              <div style={{
                fontSize: "0.78rem", color: "var(--text-muted)",
                fontWeight: 500, marginBottom: "14px",
                fontFamily: "var(--font)",
              }}>
                {member.shortRole}
              </div>
              <div style={{
                width: "32px", height: "1.5px",
                background: "var(--primary)", marginBottom: "14px",
                transition: "width 0.3s",
              }} className="founder-line" />
              <p style={{
                fontSize: "0.875rem", color: "var(--text-muted)",
                fontWeight: 400, lineHeight: 1.65, fontFamily: "var(--font)",
              }}>
                {member.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────── Main export ─────────────────────── */
export default function TeamSection() {
  const { ref: containerRef, inView } = useInView(0.04);
  const [activeMember, setActiveMember] = useState<ModalMember | null>(null);

  return (
    <section
      id="team"
      style={{ padding: "80px 0 90px", background: "var(--bg)", position: "relative", overflow: "hidden" }}
    >
      {/* BG Pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(rgba(196,30,58,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(196,30,58,0.03) 1px, transparent 1px)",
        backgroundSize: "80px 80px", pointerEvents: "none",
      }} />

      {/* Left glow */}
      <div style={{
        position: "absolute", top: "10%", left: "-10%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(196,30,58,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }} ref={containerRef}>
        {/* Header */}
        <div
          style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "80px", marginBottom: "56px", alignItems: "end",
          }}
          className="team-header-grid"
        >
          <div>
            <div className="section-tag" style={{ marginBottom: "20px" }}>Our Team</div>
            <h2 style={{
              fontSize: "clamp(2.2rem, 5vw, 4rem)", fontWeight: 700,
              color: "var(--text)", lineHeight: 1.05,
              letterSpacing: "-0.03em", fontFamily: "var(--font-display)",
            }}>
              Driven by{" "}
              <span style={{
                background: "linear-gradient(135deg, var(--primary) 0%, #ff4d6d 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Expertise
              </span>{" "}
              &{"\n"}Clinical Insight
            </h2>
          </div>
          <p style={{
            color: "var(--text-muted)", fontWeight: 400,
            fontSize: "1rem", lineHeight: 1.8,
            maxWidth: "480px", fontFamily: "var(--font)",
          }}>
            CanFinis was founded by global leaders in technology, cellular medicine, and biotech entrepreneurship, united to build next-generation cancer treatments.
          </p>
        </div>

        {/* Founder / Leadership / Science sections */}
        {renderSection("Co-Founders", CO_FOUNDERS, inView, setActiveMember)}
        {renderSection("Management & Leadership", LEADERSHIP, inView, setActiveMember)}
        {renderSection("Scientific & R&D Team", SCIENTIFIC_TEAM, inView, setActiveMember)}

        {/* ── Scientific Advisory Board ── */}
        <div style={{ marginBottom: "80px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "48px" }}>
            <span style={{
              fontSize: "0.62rem", fontWeight: 700,
              letterSpacing: "0.25em", color: "var(--primary)",
              textTransform: "uppercase", fontFamily: "var(--font)",
            }}>Scientific Advisory Board</span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, var(--primary), transparent)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px" }} className="team-advisory-grid">
            {SCIENTIFIC_ADVISORS.map((member, i) => (
              <AdvisorCard key={i} member={member} i={i} inView={inView} delayOffset={0.1}
                onOpen={() => setActiveMember(member)} />
            ))}
          </div>
        </div>

        {/* ── Clinical Advisory Board ── */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "48px" }}>
            <span style={{
              fontSize: "0.62rem", fontWeight: 700,
              letterSpacing: "0.25em", color: "var(--primary)",
              textTransform: "uppercase", fontFamily: "var(--font)",
            }}>Clinical Advisory Board</span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(to right, var(--primary), transparent)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "28px" }} className="team-advisory-grid">
            {ADVISORS.map((member, i) => (
              <AdvisorCard key={i} member={member} i={i} inView={inView} delayOffset={0.2}
                onOpen={() => setActiveMember(member)} />
            ))}
          </div>
        </div>
      </div>

      {/* ── CSS ── */}
      <style>{`
        .founder-card { outline: none; }
        .founder-card:hover .founder-img {
          transform: scale(1.05);
          filter: grayscale(0%) contrast(1.0);
          opacity: 1;
        }
        .founder-card:hover .founder-gradient  { opacity: 0.5 !important; }
        .founder-card:hover .founder-corner-tl { border-color: rgba(196,30,58,0.5) !important; }
        .founder-card:hover .founder-corner-br { border-color: rgba(196,30,58,0.5) !important; }
        .founder-card:hover .founder-text-block{ border-color: var(--primary) !important; }
        .founder-card:hover .founder-name      { color: var(--primary) !important; }
        .founder-card:hover .founder-line      { width: 56px !important; }
        .founder-card:hover .founder-click-hint{
          opacity: 1 !important;
          transform: translateX(-50%) translateY(0) !important;
        }

        .advisor-card { outline: none; }
        .advisor-card:hover .advisor-accent    { transform: scaleX(1) !important; }
        .advisor-card:hover .advisor-gradient  { opacity: 0.5 !important; }
        .advisor-card:hover .advisor-name      { color: var(--primary) !important; }
        .advisor-card:hover .advisor-line      { width: 48px !important; }
        .advisor-card:hover .advisor-click-hint{ opacity: 1 !important; }

        @media (max-width: 1024px) {
          .team-founders-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .team-advisory-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .team-header-grid   { grid-template-columns: 1fr !important; gap: 20px !important; }
          .team-founders-grid { grid-template-columns: 1fr !important; }
          .team-advisory-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Modal portal */}
      {activeMember && (
        <MemberModal member={activeMember} onClose={() => setActiveMember(null)} />
      )}
    </section>
  );
}
