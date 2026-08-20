"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Canfinis Pipeline", href: "/canfinis-pipeline" },
  { label: "Careers", href: "/careers" },
  { label: "Events & News", href: "/events" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar({ announcementVisible }: { announcementVisible: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const topOffset = announcementVisible ? "40px" : "0px";
  const isHome = pathname === "/";
  const isNavbarDark = !isHome && !scrolled;

  return (
    <>
      <nav
        id="navbar"
        className={`navbar${scrolled ? " scrolled" : ""}${isNavbarDark ? " dark-nav-theme" : ""}`}
        style={{ top: topOffset }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "72px",
            }}
          >
            {/* Logo */}
            <Link
              href="/"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src={isNavbarDark ? "/logo-rev.png" : "/logo.png"}
                alt="CANFINIS"
                style={{
                  height: "48px",
                  width: "auto",
                  objectFit: "contain",
                  transition: "var(--transition)",
                }}
              />
            </Link>

            {/* Desktop Nav */}
            <div
              className="hidden-mobile"
              style={{ display: "flex", alignItems: "center", gap: "4px" }}
            >
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label} className="dropdown">
                    <Link
                      href={link.href}
                      className="nav-link"
                    >
                      {link.label}
                      <span style={{ fontSize: "0.6rem", marginLeft: "4px", opacity: 0.7 }}>▾</span>
                    </Link>
                    <div className="dropdown-menu">
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href} className="dropdown-item">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="nav-link"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA + Hamburger */}
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <Link
                href="/contact-us"
                className="btn-primary hidden-mobile"
                style={{ padding: "10px 24px", fontSize: "0.8rem" }}
              >
                Contact Us
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <button
                id="hamburger-btn"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px",
                  display: "none",
                }}
                className="show-mobile"
              >
                <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ display: "block", height: "1.5px", background: isNavbarDark ? "#fff" : "var(--text)", borderRadius: "2px", transition: "background 0.3s" }} />
                  <span style={{ display: "block", height: "1.5px", background: isNavbarDark ? "#fff" : "var(--text)", borderRadius: "2px", transition: "background 0.3s" }} />
                  <span style={{ display: "block", height: "1.5px", background: isNavbarDark ? "#fff" : "var(--text)", borderRadius: "2px", transition: "background 0.3s" }} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div id="mobile-menu" className={`mobile-menu${mobileOpen ? " open" : ""}`}>
        <div style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
            <img
              src="/logo.png"
              alt="CANFINIS"
              style={{
                height: "40px",
                width: "auto",
                objectFit: "contain",
              }}
            />
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", color: "var(--text)" }}
            >
              ✕
            </button>
          </div>
          {NAV_LINKS.map((link) => (
            <div key={link.label} style={{ borderBottom: "1px solid var(--border)" }}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 0",
                  textDecoration: "none",
                  color: "var(--text)",
                  fontWeight: 500,
                  fontSize: "1rem",
                }}
              >
                {link.label}
              </Link>
              {link.children && (
                <div style={{ paddingBottom: "12px" }}>
                  {link.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: "block",
                        padding: "8px 16px",
                        color: "var(--text-muted)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                      }}
                    >
                      — {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{ marginTop: "32px" }}>
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
            >
              Contact Us ↗
            </Link>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 44, backdropFilter: "blur(4px)" }}
        />
      )}

      <style>{`
        .navbar.dark-nav-theme .nav-link {
          color: rgba(255, 255, 255, 0.75);
        }
        .navbar.dark-nav-theme .nav-link:hover {
          color: var(--primary);
        }
        @media (max-width: 900px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 901px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}
