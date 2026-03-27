"use client";

import Image from "next/image";
import Link from "next/link";

// ── Decorative SVG: gold brushstroke (top-right) ─────────────────────────────
function BrushstrokeSVG() {
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: "clamp(220px, 30vw, 420px)",
        height: "auto",
        opacity: 0.15,
        pointerEvents: "none",
        zIndex: 2,
      }}
      aria-hidden="true"
    >
      <path
        d="M380 10 C320 60, 200 20, 150 80 C100 140, 280 130, 240 190 C200 250, 60 220, 20 280"
        stroke="#C9A84C"
        strokeWidth="28"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M350 5 C300 55, 180 30, 120 100 C80 150, 220 160, 200 220"
        stroke="#C9A84C"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}

// ── Decorative SVG: Imigongo diamonds (bottom-left) ───────────────────────────
function ImigongoDiamonds() {
  const diamonds: { x: number; y: number }[] = [];
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 6; col++) {
      diamonds.push({ x: col * 36 + (row % 2) * 18, y: row * 36 });
    }
  }
  return (
    <svg
      viewBox="0 0 220 290"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: "absolute",
        bottom: "60px",
        left: 0,
        width: "220px",
        height: "290px",
        opacity: 0.06,
        pointerEvents: "none",
        zIndex: 2,
      }}
      aria-hidden="true"
    >
      {diamonds.map((d, i) => (
        <polygon
          key={i}
          points={`${d.x + 18},${d.y} ${d.x + 36},${d.y + 18} ${d.x + 18},${d.y + 36} ${d.x},${d.y + 18}`}
          fill="white"
        />
      ))}
    </svg>
  );
}

// ── Primary CTA with angled SVG shape ─────────────────────────────────────────
function PrimaryButton() {
  return (
    <div
      style={{ position: "relative", width: "220px", height: "58px", flexShrink: 0 }}
      className="animate-fade-in-btn"
    >
      {/* Gold parallelogram background */}
      <svg
        viewBox="0 0 220 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <path d="M8 0 H212 L220 58 H0 Z" fill="#C9A84C" />
      </svg>
      <button
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          height: "100%",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#1A0533",
          transition: "transform 0.2s, filter 0.2s",
          paddingLeft: "12px",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.filter = "brightness(1.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.filter = "none";
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = "scale(0.95)";
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
        }}
      >
        Explore the Marketplace
      </button>
    </div>
  );
}

// ── Secondary CTA ─────────────────────────────────────────────────────────────
function SecondaryButton() {
  return (
    <button
      className="animate-fade-in-btn"
      style={{
        width: "200px",
        height: "58px",
        background: "transparent",
        border: "1.5px solid rgba(255,255,255,0.85)",
        borderRadius: "4px",
        fontFamily: "'Inter', sans-serif",
        fontSize: "13px",
        fontWeight: 400,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#ffffff",
        cursor: "pointer",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(255,255,255,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
      }}
    >
      <Link href="/join" style={{ textDecoration: "none", color: "inherit" }}>
        Join as an Artist
      </Link>
    </button>
  );
}

// ── Tablet floating artist card (768px–1024px) ────────────────────────────────
function ArtistCard() {
  return (
    <div
      className="artist-card"
      style={{
        position: "absolute",
        right: "40px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "240px",
        background: "rgba(255,255,255,0.07)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        zIndex: 10,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "160px" }}>
        <Image
          src="/artists.jpg"
          alt="Featured artist artwork"
          fill
          style={{ objectFit: "cover" }}
          sizes="240px"
        />
      </div>
      <div style={{ padding: "16px" }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "16px",
            color: "#ffffff",
            fontWeight: 700,
            marginBottom: "4px",
          }}
        >
          Featured Artist
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            color: "rgba(255,255,255,0.65)",
            marginBottom: "12px",
          }}
        >
          Rwandan Contemporary Art
        </div>
        <div
          style={{
            display: "inline-block",
            background: "rgba(201,168,76,0.2)",
            border: "1px solid #C9A84C",
            borderRadius: "4px",
            padding: "4px 10px",
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            color: "#C9A84C",
            letterSpacing: "0.05em",
          }}
        >
          View Portfolio →
        </div>
      </div>
    </div>
  );
}

// ── Main HeroSection ──────────────────────────────────────────────────────────
export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        background: "#2D0B4E",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Background Image ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <Image
          src="/muse_hero.jpg"
          alt="Vibrant Rwandan creative workspace"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
          sizes="100vw"
        />
      </div>

      {/* ── Gradient Overlay ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.42) 55%, transparent 100%)",
        }}
      />

      {/* ── Radial glow behind headline ── */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "8%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(123,47,190,0.22) 0%, transparent 70%)",
          zIndex: 2,
          pointerEvents: "none",
          transform: "translate(-10%, -40%)",
        }}
        aria-hidden="true"
      />

      {/* ── Decorative elements ── */}
      <BrushstrokeSVG />
      <ImigongoDiamonds />

      {/* ── Tablet: floating artist card ── */}
      <ArtistCard />

      {/* ── Main content ── */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
      >
        {/* Navbar spacer */}
        <div style={{ height: "72px" }} />

        {/* Content container */}
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            width: "100%",
            padding: "0 24px",
            paddingTop: "clamp(64px, 8vw, 120px)",
            paddingBottom: "100px",
          }}
        >
          {/* ── Headline ── */}
          <h1
            style={{
              margin: 0,
              padding: 0,
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.05,
              letterSpacing: "-0.5px",
              maxWidth: "800px",
            }}
          >
            {/* Line 1 */}
            <span
              className="animate-fade-up-0"
              style={{
                display: "block",
                fontSize: "clamp(38px, 7vw, 80px)",
                color: "#ffffff",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              Where Rwandan
            </span>

            {/* Line 2 — gold with animated underline */}
            <span
              className="animate-fade-up-1"
              style={{
                display: "block",
                fontSize: "clamp(52px, 9vw, 96px)",
                color: "#C9A84C",
                fontWeight: 900,
                position: "relative",
                width: "fit-content",
              }}
            >
              Creativity
              {/* Animated gold underline */}
              <span
                className="animate-underline"
                style={{
                  display: "block",
                  height: "4px",
                  background: "#C9A84C",
                  borderRadius: "2px",
                  position: "absolute",
                  bottom: "-4px",
                  left: 0,
                  right: 0,
                }}
                aria-hidden="true"
              />
            </span>

            {/* Line 3 */}
            <span
              className="animate-fade-up-2"
              style={{
                display: "block",
                fontSize: "clamp(38px, 7vw, 80px)",
                color: "#ffffff",
                fontWeight: 400,
                marginTop: "8px",
              }}
            >
              Meets the World
            </span>
          </h1>

          {/* ── Subheading ── */}
          <p
            className="animate-fade-up-sub"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.65,
              maxWidth: "480px",
              margin: "28px 0 0 0",
            }}
          >
            Rwanda&rsquo;s first digital marketplace and creative hub —
            connecting artists, musicians, designers and makers to global
            audiences, buyers, and opportunities.
          </p>

          {/* ── CTA Buttons ── */}
          <div
            className="animate-fade-in-btn"
            style={{
              display: "flex",
              gap: "16px",
              marginTop: "40px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <PrimaryButton />
            <SecondaryButton />
          </div>
        </div>
      </div>

      {/* ── Stats Bar (absolute bottom) ── */}
      <StatsBar />
    </section>
  );
}

// ── StatsBar ──────────────────────────────────────────────────────────────────
const STATS = [
  { value: "500+", label: "Active Artists" },
  { value: "2,000+", label: "Creative Works" },
  { value: "12", label: "Monthly Events" },
  { value: "40+", label: "Global Partners" },
];

function StatsBar() {
  return (
    <div
      className="animate-slide-up-stats"
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        backdropFilter: "blur(12px)",
        background: "rgba(255,255,255,0.08)",
        borderTop: "1px solid rgba(255,255,255,0.18)",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
        }}
        className="stats-grid"
      >
        {/* Mobile: 2×2 grid | Desktop: 4-col */}
        {STATS.map((stat, i) => (
          <div
            key={i}
            style={{
              padding: "20px 16px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 4vw, 32px)",
                fontWeight: 700,
                color: "#C9A84C",
                lineHeight: 1,
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 400,
                color: "rgba(255,255,255,0.65)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginTop: "6px",
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
