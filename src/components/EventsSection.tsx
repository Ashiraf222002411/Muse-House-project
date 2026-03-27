"use client";

import { useState } from "react";

const EVENTS = [
  {
    id: 1,
    day: "12",
    month: "APR",
    year: "2026",
    title: "Kigali Art Night",
    subtitle: "Annual Gallery Walk & Live Performances",
    type: "Exhibition",
    location: "Kigali City Centre, Rwanda",
    time: "6:00 PM – 11:00 PM",
    attendees: 320,
    free: false,
    price: "$15",
    color: "#7B2FBE",
    description:
      "A curated evening walk through Kigali's finest galleries, studios and pop-up spaces, featuring live music, spoken word and interactive installations.",
  },
  {
    id: 2,
    day: "19",
    month: "APR",
    year: "2026",
    title: "Digital Arts Summit",
    subtitle: "The Future of African Digital Creativity",
    type: "Conference",
    location: "Kigali Convention Centre",
    time: "9:00 AM – 5:00 PM",
    attendees: 560,
    free: false,
    price: "$35",
    color: "#C9A84C",
    description:
      "Industry leaders, technologists and artists converge to explore NFTs, AI-generated art, virtual galleries and the evolving digital creative economy.",
  },
  {
    id: 3,
    day: "26",
    month: "APR",
    year: "2026",
    title: "Open Studio Day",
    subtitle: "Behind the Canvas — Artists Open Their Doors",
    type: "Open Day",
    location: "Muse House Creative Hub, Kigali",
    time: "10:00 AM – 4:00 PM",
    attendees: 180,
    free: true,
    price: "Free",
    color: "#2D9B6F",
    description:
      "Visit 20+ working studios, watch artists in action, ask questions and purchase directly. A rare window into Rwanda's creative process.",
  },
  {
    id: 4,
    day: "03",
    month: "MAY",
    year: "2026",
    title: "Craft & Commerce Fair",
    subtitle: "Rwandan Makers Marketplace",
    type: "Market",
    location: "Nyamirambo, Kigali",
    time: "8:00 AM – 6:00 PM",
    attendees: 800,
    free: true,
    price: "Free",
    color: "#C9A84C",
    description:
      "Over 80 artisans, designers and craftspeople selling handmade goods, textiles, jewellery and original artwork direct to the public.",
  },
  {
    id: 5,
    day: "17",
    month: "MAY",
    year: "2026",
    title: "Intore Dance Gala",
    subtitle: "A Celebration of Rwandan Performing Arts",
    type: "Performance",
    location: "Amahoro National Stadium",
    time: "7:00 PM – 10:00 PM",
    attendees: 2400,
    free: false,
    price: "$20",
    color: "#7B2FBE",
    description:
      "An epic evening of Intore dance, drumming, and contemporary fusion performed by Rwanda's leading companies for an international audience.",
  },
];

const TYPE_ICONS: Record<string, string> = {
  Exhibition: "🎨",
  Conference: "🎤",
  "Open Day": "🚪",
  Market: "🛍️",
  Performance: "💃",
};

export default function EventsSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section
      id="events"
      style={{
        background: "linear-gradient(180deg, #0D0220 0%, #12032A 100%)",
        padding: "100px 0 110px",
        position: "relative",
      }}
    >
      {/* Background texture lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(201,168,76,0.03) 0px, rgba(201,168,76,0.03) 1px, transparent 1px, transparent 120px)",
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
            marginBottom: "60px",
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
              What&rsquo;s On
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
              Events &amp; Gatherings
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            {["All", "Free", "This Month"].map((f) => (
              <button
                key={f}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.65)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "100px",
                  padding: "7px 18px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(201,168,76,0.15)";
                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)";
                  e.currentTarget.style.color = "#C9A84C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.65)";
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* ── Timeline ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {EVENTS.map((event, idx) => {
            const isOpen = expanded === event.id;
            return (
              <div
                key={event.id}
                onClick={() => setExpanded(isOpen ? null : event.id)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 4px 1fr",
                  gap: "0 20px",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                {/* Date column */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    paddingTop: "20px",
                    paddingBottom: "20px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "32px",
                      fontWeight: 700,
                      color: isOpen ? "#C9A84C" : "rgba(255,255,255,0.85)",
                      lineHeight: 1,
                      transition: "color 0.2s",
                    }}
                  >
                    {event.day}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      color: isOpen ? "#C9A84C" : "rgba(255,255,255,0.4)",
                      textTransform: "uppercase",
                      transition: "color 0.2s",
                    }}
                  >
                    {event.month}
                  </span>
                </div>

                {/* Timeline line + dot */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: "2px",
                      flex: 1,
                      background:
                        idx === 0
                          ? "transparent"
                          : "rgba(201,168,76,0.15)",
                    }}
                  />
                  <div
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: isOpen ? "#C9A84C" : "rgba(201,168,76,0.35)",
                      border: `2px solid ${isOpen ? "#C9A84C" : "rgba(201,168,76,0.3)"}`,
                      flexShrink: 0,
                      transition: "all 0.2s",
                      zIndex: 1,
                    }}
                  />
                  <div
                    style={{
                      width: "2px",
                      flex: 1,
                      background:
                        idx === EVENTS.length - 1
                          ? "transparent"
                          : "rgba(201,168,76,0.15)",
                    }}
                  />
                </div>

                {/* Event card */}
                <div
                  style={{
                    background: isOpen
                      ? "rgba(201,168,76,0.07)"
                      : "rgba(255,255,255,0.03)",
                    border: isOpen
                      ? "1px solid rgba(201,168,76,0.3)"
                      : "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "12px",
                    padding: "20px 24px",
                    margin: "8px 0",
                    transition: "all 0.25s ease",
                  }}
                >
                  {/* Top row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: isOpen ? "16px" : "8px",
                    }}
                  >
                    <div style={{ flex: 1, minWidth: "200px" }}>
                      {/* Type badge */}
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "10px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "#ffffff",
                          background: event.color + "33",
                          border: `1px solid ${event.color}55`,
                          borderRadius: "4px",
                          padding: "3px 10px",
                          marginBottom: "8px",
                        }}
                      >
                        <span>{TYPE_ICONS[event.type]}</span>
                        {event.type}
                      </span>
                      <h3
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "clamp(17px, 2.5vw, 22px)",
                          fontWeight: 700,
                          color: "#ffffff",
                          margin: "0 0 4px",
                          lineHeight: 1.2,
                        }}
                      >
                        {event.title}
                      </h3>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "13px",
                          color: "#C9A84C",
                          margin: 0,
                          fontStyle: "italic",
                        }}
                      >
                        {event.subtitle}
                      </p>
                    </div>

                    {/* Price + attendees */}
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "22px",
                          fontWeight: 700,
                          color: event.free ? "#2D9B6F" : "#C9A84C",
                          lineHeight: 1,
                          marginBottom: "4px",
                        }}
                      >
                        {event.price}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "11px",
                          color: "rgba(255,255,255,0.45)",
                        }}
                      >
                        {event.attendees.toLocaleString()} going
                      </div>
                    </div>
                  </div>

                  {/* Meta row */}
                  <div
                    style={{
                      display: "flex",
                      gap: "20px",
                      flexWrap: "wrap",
                      marginBottom: isOpen ? "16px" : "0",
                    }}
                  >
                    {[
                      { icon: "📍", text: event.location },
                      { icon: "🕐", text: event.time },
                    ].map((m) => (
                      <span
                        key={m.text}
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "12px",
                          color: "rgba(255,255,255,0.5)",
                          display: "flex",
                          alignItems: "center",
                          gap: "5px",
                        }}
                      >
                        <span style={{ fontSize: "11px" }}>{m.icon}</span>
                        {m.text}
                      </span>
                    ))}
                  </div>

                  {/* Expanded content */}
                  {isOpen && (
                    <div>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "14px",
                          color: "rgba(255,255,255,0.7)",
                          lineHeight: 1.7,
                          margin: "0 0 20px",
                        }}
                      >
                        {event.description}
                      </p>
                      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                        <button
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "13px",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "#1A0533",
                            background: "#C9A84C",
                            border: "none",
                            borderRadius: "8px",
                            padding: "11px 28px",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {event.free ? "Register Free" : "Get Tickets"}
                        </button>
                        <button
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "13px",
                            fontWeight: 500,
                            color: "rgba(255,255,255,0.7)",
                            background: "transparent",
                            border: "1px solid rgba(255,255,255,0.2)",
                            borderRadius: "8px",
                            padding: "11px 24px",
                            cursor: "pointer",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Save to Calendar
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Expand indicator */}
                  <div
                    style={{
                      position: "absolute",
                      right: "24px",
                      top: "50%",
                      transform: `translateY(-50%) rotate(${isOpen ? "180deg" : "0deg"})`,
                      transition: "transform 0.25s ease",
                      color: "rgba(255,255,255,0.3)",
                      fontSize: "18px",
                      lineHeight: 1,
                      pointerEvents: "none",
                    }}
                  >
                    ↓
                  </div>
                </div>
              </div>
            );
          })}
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
            View Full Calendar →
          </button>
        </div>
      </div>
    </section>
  );
}
