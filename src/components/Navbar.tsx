"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Artists", href: "#artists" },
  { label: "Workshops", href: "#workshops" },
  { label: "Events", href: "#events" },
  { label: "Sponsors", href: "#sponsors" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "background-color 0.3s ease, backdrop-filter 0.3s ease",
        backgroundColor: scrolled ? "rgba(26,5,51,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
        }}
      >
        {/* ── Wordmark ── */}
        <a href="#" style={{ textDecoration: "none", flexShrink: 0 }}>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "22px",
              color: "#ffffff",
              lineHeight: 1,
              letterSpacing: "0.04em",
            }}
          >
            MUSE HOUSE
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "11px",
              color: "#C9A84C",
              letterSpacing: "0.25em",
              marginTop: "3px",
              textTransform: "uppercase",
            }}
          >
            RWANDA
          </div>
        </a>

        {/* ── Desktop Nav Links ── */}
        <ul
          style={{
            gap: "32px",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="nav-desktop"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.75)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                  position: "relative",
                  paddingBottom: "4px",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#ffffff")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.75)")
                }
              >
                {link.label === "Home" ? (
                  <span
                    style={{
                      color: "#ffffff",
                      borderBottom: "2px solid #C9A84C",
                      paddingBottom: "4px",
                    }}
                  >
                    {link.label}
                  </span>
                ) : (
                  link.label
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA buttons ── */}
        <div
          style={{ gap: "12px", alignItems: "center" }}
          className="nav-desktop"
        >
          <Link href="/sign-in" style={{ textDecoration: "none" }}>
            <button
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#ffffff",
                background: "transparent",
                border: "1.5px solid rgba(255,255,255,0.7)",
                borderRadius: "6px",
                padding: "8px 20px",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.03em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#ffffff";
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.7)";
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              }}
            >
              Sign In
            </button>
          </Link>
          <Link href="/join" style={{ textDecoration: "none" }}>
            <button
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#1A0533",
                background: "#C9A84C",
                border: "none",
                borderRadius: "6px",
                padding: "8px 22px",
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.03em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.1)";
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.03)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.filter = "none";
                (e.currentTarget as HTMLButtonElement).style.transform = "none";
              }}
            >
              Join Free
            </button>
          </Link>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          className="nav-mobile"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            flexDirection: "column",
            gap: "5px",
          }}
        >
          <span
            style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#ffffff",
              borderRadius: "2px",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#ffffff",
              borderRadius: "2px",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity 0.2s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#ffffff",
              borderRadius: "2px",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none",
            }}
          />
        </button>
      </div>

      {/* ── Mobile Menu Dropdown ── */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(26,5,51,0.97)",
            padding: "16px 24px 24px",
            borderTop: "1px solid rgba(201,168,76,0.2)",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {NAV_LINKS.map((link) => (
              <li key={link.label} style={{ padding: "12px 0" }}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "16px",
                    color: "rgba(255,255,255,0.85)",
                    textDecoration: "none",
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div
            style={{ display: "flex", gap: "12px", marginTop: "16px" }}
          >
            <Link href="/sign-in" style={{ flex: 1, textDecoration: "none" }}>
              <button
                style={{
                  width: "100%",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "#ffffff",
                  background: "transparent",
                  border: "1.5px solid rgba(255,255,255,0.6)",
                  borderRadius: "6px",
                  padding: "10px",
                  cursor: "pointer",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Sign In
              </button>
            </Link>
            <Link href="/join" style={{ flex: 1, textDecoration: "none" }}>
              <button
                style={{
                  width: "100%",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#1A0533",
                  background: "#C9A84C",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px",
                  cursor: "pointer",
                }}
                onClick={() => setMenuOpen(false)}
              >
                Join Free
              </button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
