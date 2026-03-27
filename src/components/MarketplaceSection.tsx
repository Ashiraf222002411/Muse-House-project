"use client";

import { useState } from "react";
import Image from "next/image";

const FILTERS = ["All", "Visual Art", "Photography", "Sculpture", "Digital", "Textiles"];

const ARTWORKS = [
  {
    id: 1,
    title: "Gorilla in Bloom",
    artist: "Amani Nkurunziza",
    category: "Sculpture",
    price: "$1,200",
    image: "/robotic_art_gorilla.jpg",
    badge: "Featured",
  },
  {
    id: 2,
    title: "Intore Spirit",
    artist: "Claudette Uwimana",
    category: "Photography",
    price: "$480",
    image: "/intore.jpg",
    badge: "New",
  },
  {
    id: 3,
    title: "Mechanic Dreams",
    artist: "Jean-Paul Habimana",
    category: "Digital",
    price: "$320",
    image: "/robotic_gorilla_art.jpg",
    badge: null,
  },
  {
    id: 4,
    title: "Rwandan Collective",
    artist: "Muse House Artists",
    category: "Photography",
    price: "$750",
    image: "/artists.jpg",
    badge: "Trending",
  },
  {
    id: 5,
    title: "Workshop Series I",
    artist: "Aline Gasana",
    category: "Visual Art",
    price: "$290",
    image: "/drawing_workshops.jpg",
    badge: null,
  },
  {
    id: 6,
    title: "Creative Space",
    artist: "Muse House Collective",
    category: "Visual Art",
    price: "$890",
    image: "/muse_hero.jpg",
    badge: "Limited",
  },
];

const BADGE_COLORS: Record<string, { bg: string; color: string }> = {
  Featured: { bg: "#C9A84C", color: "#1A0533" },
  New:      { bg: "#2D9B6F", color: "#ffffff" },
  Trending: { bg: "#7B2FBE", color: "#ffffff" },
  Limited:  { bg: "#C0392B", color: "#ffffff" },
};

function ArtworkCard({ art }: { art: typeof ARTWORKS[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        background: "#1E0840",
        border: "1px solid rgba(201,168,76,0.15)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.3)"
          : "0 4px 20px rgba(0,0,0,0.3)",
        cursor: "pointer",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", width: "100%", paddingTop: "72%", overflow: "hidden" }}>
        <Image
          src={art.image}
          alt={art.title}
          fill
          style={{
            objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: hovered ? "scale(1.06)" : "scale(1)",
          }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Badge */}
        {art.badge && (
          <span
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              background: BADGE_COLORS[art.badge]?.bg ?? "#C9A84C",
              color: BADGE_COLORS[art.badge]?.color ?? "#1A0533",
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "4px 10px",
              borderRadius: "4px",
            }}
          >
            {art.badge}
          </span>
        )}
        {/* Hover overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(26,5,51,0.85) 0%, transparent 60%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
            display: "flex",
            alignItems: "flex-end",
            padding: "16px",
          }}
        >
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1A0533",
              background: "#C9A84C",
              border: "none",
              borderRadius: "6px",
              padding: "8px 20px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            View Artwork
          </button>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: "16px 18px 18px" }}>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            color: "#C9A84C",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "6px",
          }}
        >
          {art.category}
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "17px",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "4px",
            lineHeight: 1.3,
          }}
        >
          {art.title}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "13px",
            color: "rgba(255,255,255,0.55)",
            marginBottom: "14px",
          }}
        >
          by {art.artist}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "12px",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "20px",
              fontWeight: 700,
              color: "#C9A84C",
            }}
          >
            {art.price}
          </span>
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "12px",
              color: "rgba(255,255,255,0.6)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "6px",
              padding: "6px 14px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.15)";
              e.currentTarget.style.borderColor = "#C9A84C";
              e.currentTarget.style.color = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
              e.currentTarget.style.color = "rgba(255,255,255,0.6)";
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MarketplaceSection() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? ARTWORKS : ARTWORKS.filter((a) => a.category === active);

  return (
    <section
      id="marketplace"
      style={{
        background: "linear-gradient(180deg, #150429 0%, #0D0220 100%)",
        padding: "100px 0 110px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* ── Section header ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "56px",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#C9A84C",
              marginBottom: "14px",
            }}
          >
            Curated Collection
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
            The Marketplace
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "rgba(255,255,255,0.6)",
              maxWidth: "520px",
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Discover and acquire original works from Rwanda&rsquo;s most
            talented creators — paintings, sculptures, photography, and digital art.
          </p>
        </div>

        {/* ── Filter pills ── */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "48px",
          }}
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.04em",
                padding: "8px 20px",
                borderRadius: "100px",
                border: active === f ? "none" : "1px solid rgba(255,255,255,0.2)",
                background: active === f ? "#C9A84C" : "transparent",
                color: active === f ? "#1A0533" : "rgba(255,255,255,0.65)",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* ── Grid ── */}
        <div className="marketplace-grid">
          {filtered.map((art) => (
            <ArtworkCard key={art.id} art={art} />
          ))}
        </div>

        {/* ── View all CTA ── */}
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
            Browse All Works →
          </button>
        </div>
      </div>
    </section>
  );
}
