"use client";

import Image from "next/image";

const WORKSHOPS = [
  {
    id: 1,
    title: "Drawing Fundamentals",
    subtitle: "From Observation to Expression",
    instructor: "Aline Gasana",
    image: "/drawing_workshops.jpg",
    duration: "6 weeks",
    level: "Beginner",
    spots: 8,
    totalSpots: 12,
    price: "$120",
    date: "Apr 12 — May 17, 2026",
    tags: ["Drawing", "Technique", "In-Person"],
    featured: true,
  },
  {
    id: 2,
    title: "Digital Illustration",
    subtitle: "African Aesthetics in the Digital Age",
    instructor: "Jean-Paul Habimana",
    image: "/robotic_gorilla_art.jpg",
    duration: "4 weeks",
    level: "Intermediate",
    spots: 5,
    totalSpots: 10,
    price: "$95",
    date: "May 2 — May 23, 2026",
    tags: ["Digital", "Illustration", "Online"],
    featured: false,
  },
  {
    id: 3,
    title: "Sculpture & Materials",
    subtitle: "Shaping Identity Through Form",
    instructor: "Amani Nkurunziza",
    image: "/robotic_art_gorilla.jpg",
    duration: "8 weeks",
    level: "All Levels",
    spots: 3,
    totalSpots: 8,
    price: "$200",
    date: "May 10 — Jul 2, 2026",
    tags: ["Sculpture", "3D", "In-Person"],
    featured: false,
  },
];

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "#2D9B6F",
  Intermediate: "#7B2FBE",
  "All Levels": "#C9A84C",
};

function SpotsBar({ spots, total }: { spots: number; total: number }) {
  const pct = Math.round(((total - spots) / total) * 100);
  const urgency = spots <= 3;
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "'Inter', sans-serif",
          fontSize: "11px",
          color: urgency ? "#E8745A" : "rgba(255,255,255,0.5)",
          marginBottom: "6px",
        }}
      >
        <span>{urgency ? `Only ${spots} spots left!` : `${spots} spots available`}</span>
        <span>{total - spots}/{total} filled</span>
      </div>
      <div
        style={{
          height: "4px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: urgency ? "#E8745A" : "#C9A84C",
            borderRadius: "2px",
            transition: "width 0.6s ease",
          }}
        />
      </div>
    </div>
  );
}

function WorkshopCard({ ws, featured }: { ws: typeof WORKSHOPS[0]; featured?: boolean }) {
  return (
    <div
      style={{
        borderRadius: "16px",
        overflow: "hidden",
        background: featured ? "rgba(201,168,76,0.06)" : "#1A043A",
        border: featured
          ? "1px solid rgba(201,168,76,0.4)"
          : "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        flexDirection: featured ? "row" : "column",
        gap: 0,
        gridColumn: featured ? "1 / -1" : undefined,
      }}
      className={featured ? "workshop-featured" : ""}
    >
      {/* Image */}
      <div
        style={{
          position: "relative",
          flexShrink: 0,
          width: featured ? "clamp(280px, 40%, 480px)" : "100%",
          paddingTop: featured ? "0" : "60%",
          minHeight: featured ? "320px" : undefined,
        }}
      >
        {ws.featured && (
          <span
            style={{
              position: "absolute",
              top: "14px",
              left: "14px",
              zIndex: 2,
              background: "#C9A84C",
              color: "#1A0533",
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "4px",
            }}
          >
            Featured
          </span>
        )}
        <Image
          src={ws.image}
          alt={ws.title}
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: featured
              ? "linear-gradient(to right, transparent 60%, rgba(26,4,58,0.9) 100%)"
              : "linear-gradient(to top, rgba(26,4,58,0.7) 0%, transparent 50%)",
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: "28px 28px 28px", flex: 1, display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Tags */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#ffffff",
              background: LEVEL_COLORS[ws.level] ?? "#C9A84C",
              padding: "3px 10px",
              borderRadius: "4px",
            }}
          >
            {ws.level}
          </span>
          {ws.tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                color: "rgba(255,255,255,0.55)",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "3px 10px",
                borderRadius: "4px",
                letterSpacing: "0.06em",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Title */}
        <div>
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: featured ? "clamp(22px, 3vw, 30px)" : "20px",
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 6px",
              lineHeight: 1.2,
            }}
          >
            {ws.title}
          </h3>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              color: "#C9A84C",
              margin: 0,
              fontStyle: "italic",
            }}
          >
            {ws.subtitle}
          </p>
        </div>

        {/* Instructor + date */}
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "3px",
              }}
            >
              Instructor
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              {ws.instructor}
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "3px",
              }}
            >
              Duration
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              {ws.duration}
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "3px",
              }}
            >
              Dates
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              {ws.date}
            </div>
          </div>
        </div>

        {/* Spots bar */}
        <SpotsBar spots={ws.spots} total={ws.totalSpots} />

        {/* Price + CTA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            marginTop: "auto",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "26px",
                fontWeight: 700,
                color: "#C9A84C",
              }}
            >
              {ws.price}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                color: "rgba(255,255,255,0.45)",
                marginLeft: "6px",
              }}
            >
              / person
            </span>
          </div>
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A0533",
              background: "#C9A84C",
              border: "none",
              borderRadius: "8px",
              padding: "12px 28px",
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
            Book a Spot
          </button>
        </div>
      </div>
    </div>
  );
}

export default function WorkshopsSection() {
  return (
    <section
      id="workshops"
      style={{
        background: "linear-gradient(180deg, #180438 0%, #0D0220 100%)",
        padding: "100px 0 110px",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
        {/* ── Header ── */}
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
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
            Learn & Grow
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
            Upcoming Workshops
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
            Learn directly from Rwanda&rsquo;s top creatives in intimate, hands-on
            sessions — online and in-person.
          </p>
        </div>

        {/* ── Workshop cards ── */}
        <div className="workshops-grid">
          {WORKSHOPS.map((ws) => (
            <WorkshopCard key={ws.id} ws={ws} featured={ws.featured} />
          ))}
        </div>

        {/* ── View all ── */}
        <div style={{ textAlign: "center", marginTop: "56px" }}>
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#C9A84C",
              background: "transparent",
              border: "1.5px solid #C9A84C",
              borderRadius: "8px",
              padding: "14px 40px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#C9A84C";
              e.currentTarget.style.color = "#1A0533";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#C9A84C";
            }}
          >
            View All Workshops →
          </button>
        </div>
      </div>
    </section>
  );
}
