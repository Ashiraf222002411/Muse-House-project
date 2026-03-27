"use client";

import { useState } from "react";
import Image from "next/image";

const ARTISTS = [
  {
    id: 1,
    name: "Amani Nkurunziza",
    discipline: "Sculptor & Installation Artist",
    works: 34,
    followers: "2.1k",
    image: "/robotic_art_gorilla.jpg",
    bio: "Blending traditional Rwandan craftsmanship with futurist aesthetics, Amani creates large-scale sculptures that interrogate post-colonial identity.",
    tags: ["Sculpture", "Installation", "Mixed Media"],
  },
  {
    id: 2,
    name: "Claudette Uwimana",
    discipline: "Performance & Photographer",
    works: 58,
    followers: "3.4k",
    image: "/intore.jpg",
    bio: "Claudette documents the living art of Intore dance, capturing the electric moment where history, body, and spirit converge.",
    tags: ["Photography", "Performance", "Culture"],
  },
  {
    id: 3,
    name: "Jean-Paul Habimana",
    discipline: "Digital Artist & Illustrator",
    works: 92,
    followers: "5.7k",
    image: "/robotic_gorilla_art.jpg",
    bio: "A pioneer in Rwandan digital art, Jean-Paul fuses African symbolism with cyberpunk visual language into vivid, provocative worlds.",
    tags: ["Digital", "Illustration", "Concept Art"],
  },
  {
    id: 4,
    name: "Aline Gasana",
    discipline: "Painter & Drawing Artist",
    works: 41,
    followers: "1.8k",
    image: "/drawing_workshops.jpg",
    bio: "Through oil and charcoal, Aline traces the emotional landscapes of everyday Rwandan life — markets, mothers, and morning light.",
    tags: ["Painting", "Drawing", "Portrait"],
  },
];

function ArtistCard({ artist }: { artist: typeof ARTISTS[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "16px",
        overflow: "hidden",
        aspectRatio: "3/4",
        cursor: "pointer",
        background: "#1E0840",
        border: "1px solid rgba(201,168,76,0.15)",
        boxShadow: hovered
          ? "0 24px 60px rgba(0,0,0,0.55)"
          : "0 8px 24px rgba(0,0,0,0.3)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Background image */}
      <Image
        src={artist.image}
        alt={artist.name}
        fill
        style={{
          objectFit: "cover",
          objectPosition: "center top",
          transition: "transform 0.5s ease",
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />

      {/* Always-visible gradient + name at bottom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(13,2,32,0.97) 0%, rgba(13,2,32,0.55) 40%, transparent 70%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "24px",
        }}
      >
        {/* Tags */}
        <div
          style={{
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
            marginBottom: "10px",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
        >
          {artist.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "10px",
                fontWeight: 500,
                letterSpacing: "0.08em",
                color: "#C9A84C",
                background: "rgba(201,168,76,0.15)",
                border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: "4px",
                padding: "3px 8px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Name & discipline */}
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "20px",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.2,
            marginBottom: "4px",
          }}
        >
          {artist.name}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "12px",
            color: "rgba(255,255,255,0.6)",
            marginBottom: "14px",
          }}
        >
          {artist.discipline}
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: hovered ? "16px" : "0",
            transition: "margin 0.3s ease",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "16px",
                color: "#C9A84C",
              }}
            >
              {artist.works}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                color: "rgba(255,255,255,0.5)",
                marginLeft: "4px",
              }}
            >
              works
            </span>
          </div>
          <div>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "16px",
                color: "#C9A84C",
              }}
            >
              {artist.followers}
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                color: "rgba(255,255,255,0.5)",
                marginLeft: "4px",
              }}
            >
              followers
            </span>
          </div>
        </div>

        {/* Bio — revealed on hover */}
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "13px",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.6,
            maxHeight: hovered ? "80px" : "0px",
            overflow: "hidden",
            transition: "max-height 0.35s ease",
            marginBottom: hovered ? "14px" : "0",
          }}
        >
          {artist.bio}
        </div>

        {/* CTA */}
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
            padding: "10px",
            cursor: "pointer",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s",
          }}
        >
          View Portfolio
        </button>
      </div>
    </div>
  );
}

export default function ArtistsSection() {
  return (
    <section
      id="artists"
      style={{
        background: "linear-gradient(180deg, #0D0220 0%, #180438 100%)",
        padding: "100px 0 110px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative large circle */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          right: "-200px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.08)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.06)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 24px" }}>
        {/* ── Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
            marginBottom: "56px",
          }}
        >
          <div>
            <span
              style={{
                display: "block",
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#C9A84C",
                marginBottom: "12px",
              }}
            >
              Creative Voices
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 700,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.1,
              }}
            >
              Meet the Artists
            </h2>
          </div>
          <button
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "#C9A84C",
              background: "transparent",
              border: "1.5px solid rgba(201,168,76,0.4)",
              borderRadius: "8px",
              padding: "12px 28px",
              cursor: "pointer",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(201,168,76,0.1)";
              e.currentTarget.style.borderColor = "#C9A84C";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
            }}
          >
            Browse All Artists →
          </button>
        </div>

        {/* ── Artists grid ── */}
        <div className="artists-grid">
          {ARTISTS.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>

        {/* ── Join CTA banner ── */}
        <div
          style={{
            marginTop: "72px",
            borderRadius: "20px",
            background:
              "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(123,47,190,0.2) 100%)",
            border: "1px solid rgba(201,168,76,0.25)",
            padding: "48px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 10px",
              }}
            >
              Are you a Rwandan creator?
            </h3>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                color: "rgba(255,255,255,0.65)",
                margin: 0,
                maxWidth: "480px",
                lineHeight: 1.6,
              }}
            >
              Join 500+ artists already selling their work and reaching global
              audiences through Muse House Rwanda.
            </p>
          </div>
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
              padding: "16px 36px",
              cursor: "pointer",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
              flexShrink: 0,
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
            Apply to Join
          </button>
        </div>
      </div>
    </section>
  );
}
