"use client";

import Image from "next/image";

const COMMUNITY_PARTNERS = [
  {
    name: "Klab Africa",
    sector: "Innovation & Tech",
    logo: "https://klab.rw/logo.png",
    href: "https://klab.rw",
    invert: true,
  },
  {
    name: "Igihe Media",
    sector: "News & Media",
    logo: "https://www.igihe.com/images/igihe_logov5.png",
    href: "https://igihe.com",
    invert: true,
  },
  {
    name: "African Leadership University",
    sector: "Education & Leadership",
    logo: "https://www.alueducation.com/wp-content/uploads/2021/04/ALU-logo-white-full.png",
    href: "https://www.alueducation.com",
    invert: false,
  },
  {
    name: "Rwanda Arts Initiative",
    sector: "Visual Arts",
    // Black-background version — works on dark sites without invert
    logo: "https://www.musicinafrica.net/sites/default/files/styles/profile_images_large/public/images/artist_profile/202101/railogo.png?itok=-P_RCzKH",
    href: "#",
    invert: false,
  },
  {
    name: "Africa Yoga Project",
    sector: "Wellness & Community",
    // Wayback Machine archived version (org site offline)
    logo: "https://web.archive.org/web/20250120062736if_/https://www.africayogaproject.org/cdn/shop/t/24/assets/logo.png?v=122468966626754719211636336773",
    href: "https://www.africayogaproject.org",
    invert: true,
  },
  {
    name: "Creative Hub RW",
    sector: "Creative Community",
    // Archived logo — white bg: wrapped in white pill via whiteWrap flag
    logo: "https://web.archive.org/web/20150123090614if_/http://2i02an1mcu3s1gvue42zah8w19he.wpengine.netdna-cdn.com/wp-content/uploads/2014/06/rch-logo-360.png",
    href: "#",
    invert: false,
    whiteWrap: true,
  },
];

function PartnerCard({ partner }: { partner: typeof COMMUNITY_PARTNERS[0] }) {
  return (
    <a
      href={partner.href}
      target={partner.href !== "#" ? "_blank" : undefined}
      rel="noopener noreferrer"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "16px",
        padding: "32px 20px",
        textDecoration: "none",
        transition: "all 0.25s ease",
        gap: "16px",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = "rgba(255,255,255,0.08)";
        el.style.borderColor = "rgba(201,168,76,0.35)";
        el.style.transform = "translateY(-5px)";
        el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.background = "rgba(255,255,255,0.04)";
        el.style.borderColor = "rgba(255,255,255,0.08)";
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      {/* Logo */}
      <div
        style={{
          width: "120px",
          height: "56px",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...(partner.whiteWrap
            ? { background: "#ffffff", borderRadius: "8px", padding: "6px" }
            : {}),
        }}
      >
        {partner.logo ? (
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            fill
            style={{
              objectFit: "contain",
              filter: partner.invert ? "brightness(0) invert(1)" : "none",
              opacity: 0.85,
            }}
            sizes="120px"
            unoptimized
          />
        ) : (
          /* Fallback monogram */
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: "rgba(201,168,76,0.15)",
              border: "1.5px solid rgba(201,168,76,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Playfair Display', serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "#C9A84C",
              letterSpacing: "0.05em",
            }}
          >
            CHR
          </div>
        )}
      </div>

      {/* Name & sector */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            color: "#ffffff",
            marginBottom: "4px",
            lineHeight: 1.3,
          }}
        >
          {partner.name}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "11px",
            color: "rgba(255,255,255,0.4)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          {partner.sector}
        </div>
      </div>
    </a>
  );
}

export default function SponsorsSection() {
  return (
    <section
      id="sponsors"
      style={{
        background: "linear-gradient(180deg, #12032A 0%, #0A0118 100%)",
        padding: "100px 0 110px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial bg glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
        {/* ── Header ── */}
        <div style={{ textAlign: "center", marginBottom: "70px" }}>
          <span
            style={{
              display: "block",
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C9A84C",
              marginBottom: "14px",
            }}
          >
            Powered by Partnership
          </span>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 16px",
              lineHeight: 1.1,
            }}
          >
            Community Partners
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "520px",
              lineHeight: 1.65,
              margin: "0 auto",
            }}
          >
            We&rsquo;re proud to work alongside Rwanda&rsquo;s most respected
            organisations and cultural institutions who believe in the power of
            creativity.
          </p>
        </div>

        {/* ── Partner grid ── */}
        <div className="sponsors-grid">
          {COMMUNITY_PARTNERS.map((p) => (
            <PartnerCard key={p.name} partner={p} />
          ))}
        </div>

        {/* ── Become a partner CTA ── */}
        <div
          style={{
            marginTop: "80px",
            borderRadius: "20px",
            background:
              "linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(45,11,78,0.6) 100%)",
            border: "1px solid rgba(201,168,76,0.2)",
            padding: "56px 48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(rgba(201,168,76,0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              pointerEvents: "none",
            }}
            aria-hidden="true"
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 4vw, 38px)",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 14px",
                lineHeight: 1.2,
              }}
            >
              Become a Partner
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "rgba(255,255,255,0.65)",
                maxWidth: "520px",
                lineHeight: 1.7,
                margin: "0 auto 32px",
              }}
            >
              Align your organisation with Rwanda&rsquo;s most vibrant creative
              community. Partnership packages include exhibition naming rights,
              digital reach and community access.
            </p>
            <div
              style={{
                display: "flex",
                gap: "14px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#1A0533",
                  background: "#C9A84C",
                  border: "none",
                  borderRadius: "8px",
                  padding: "15px 36px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.filter = "brightness(1.1)";
                  e.currentTarget.style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "none";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                View Partnership Packages
              </button>
              <button
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.8)",
                  background: "transparent",
                  border: "1.5px solid rgba(255,255,255,0.25)",
                  borderRadius: "8px",
                  padding: "15px 32px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor =
                    "rgba(255,255,255,0.25)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
