"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const ROLES = [
  {
    id: "artist",
    title: "Artist / Creator",
    description: "Sell your work, get commissions, join workshops",
    icon: "🎨",
  },
  {
    id: "collector",
    title: "Collector / Buyer",
    description: "Discover and purchase unique Rwandan art",
    icon: "🖼️",
  },
  {
    id: "both",
    title: "Both",
    description: "Create and collect — full platform access",
    icon: "✦",
  },
];

export default function JoinPage() {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [k]: e.target.value }));

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (role) setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    fontFamily: "'Inter', sans-serif",
    fontSize: "15px",
    color: "#ffffff",
    background: "rgba(255,255,255,0.06)",
    border: "1.5px solid rgba(255,255,255,0.12)",
    borderRadius: "10px",
    padding: "14px 16px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Inter', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    color: "rgba(255,255,255,0.65)",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "8px",
  };

  const focusGold = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "#C9A84C";
  };
  const blurGold = (e: React.FocusEvent<HTMLInputElement>) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
  };

  return (
    <div
      style={{
        minHeight: "100svh",
        background: "#0D0220",
        display: "flex",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Left decorative panel ── */}
      <div
        className="auth-left-panel"
        style={{ flex: "0 0 45%", position: "relative", overflow: "hidden" }}
      >
        <Image
          src="/artists.jpg"
          alt="Rwandan artists"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center top" }}
          sizes="45vw"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(45,11,78,0.88) 0%, rgba(13,2,32,0.5) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "40px 48px",
          }}
        >
          <Link href="/" style={{ textDecoration: "none" }}>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#ffffff",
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
              }}
            >
              RWANDA
            </div>
          </Link>

          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(22px, 3vw, 30px)",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 16px",
                lineHeight: 1.3,
              }}
            >
              Join Rwanda&rsquo;s creative revolution
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {[
                "Sell your art to a global audience",
                "Get discovered by collectors & curators",
                "Join live workshops & events",
                "Connect with 500+ creatives",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "15px",
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  <span
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: "rgba(201,168,76,0.25)",
                      border: "1.5px solid #C9A84C",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                      <path d="M1 3L3 5L7 1" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px",
          overflowY: "auto",
        }}
      >
        {/* Mobile logo */}
        <div className="auth-mobile-logo">
          <Link href="/" style={{ textDecoration: "none" }}>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "20px",
                color: "#ffffff",
                letterSpacing: "0.04em",
                textAlign: "center",
              }}
            >
              MUSE HOUSE
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "11px",
                color: "#C9A84C",
                letterSpacing: "0.22em",
                textAlign: "center",
                marginTop: "2px",
                marginBottom: "32px",
              }}
            >
              RWANDA
            </div>
          </Link>
        </div>

        <div style={{ width: "100%", maxWidth: "440px" }}>
          {/* Step indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "32px",
            }}
          >
            {[1, 2].map((s) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: step >= s ? "#C9A84C" : "rgba(255,255,255,0.1)",
                    border: `2px solid ${step >= s ? "#C9A84C" : "rgba(255,255,255,0.15)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    color: step >= s ? "#1A0533" : "rgba(255,255,255,0.4)",
                    transition: "all 0.25s",
                    flexShrink: 0,
                  }}
                >
                  {step > s ? (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#1A0533" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    s
                  )}
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    color: step >= s ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)",
                    fontWeight: step === s ? 600 : 400,
                  }}
                >
                  {s === 1 ? "Choose your role" : "Create account"}
                </span>
                {s < 2 && (
                  <div
                    style={{
                      flex: 1,
                      height: "1px",
                      background: step > s ? "#C9A84C" : "rgba(255,255,255,0.1)",
                      width: "24px",
                      transition: "background 0.25s",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* ── Step 1: role ── */}
          {step === 1 && (
            <form onSubmit={handleStep1}>
              <h1
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(24px, 4vw, 32px)",
                  fontWeight: 700,
                  color: "#ffffff",
                  margin: "0 0 8px",
                }}
              >
                Join Muse House
              </h1>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  color: "rgba(255,255,255,0.55)",
                  margin: "0 0 32px",
                }}
              >
                How would you like to use the platform?
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "28px" }}>
                {ROLES.map((r) => (
                  <div
                    key={r.id}
                    onClick={() => setRole(r.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "18px 20px",
                      borderRadius: "12px",
                      border: `2px solid ${role === r.id ? "#C9A84C" : "rgba(255,255,255,0.1)"}`,
                      background:
                        role === r.id
                          ? "rgba(201,168,76,0.08)"
                          : "rgba(255,255,255,0.03)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      if (role !== r.id) {
                        (e.currentTarget as HTMLDivElement).style.borderColor =
                          "rgba(201,168,76,0.35)";
                        (e.currentTarget as HTMLDivElement).style.background =
                          "rgba(255,255,255,0.05)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (role !== r.id) {
                        (e.currentTarget as HTMLDivElement).style.borderColor =
                          "rgba(255,255,255,0.1)";
                        (e.currentTarget as HTMLDivElement).style.background =
                          "rgba(255,255,255,0.03)";
                      }
                    }}
                  >
                    <span style={{ fontSize: "26px", flexShrink: 0 }}>{r.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#ffffff",
                          marginBottom: "3px",
                        }}
                      >
                        {r.title}
                      </div>
                      <div
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.5)",
                        }}
                      >
                        {r.description}
                      </div>
                    </div>
                    {/* Radio dot */}
                    <div
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        border: `2px solid ${role === r.id ? "#C9A84C" : "rgba(255,255,255,0.2)"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "all 0.15s",
                      }}
                    >
                      {role === r.id && (
                        <div
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#C9A84C",
                          }}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={!role}
                style={{
                  width: "100%",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#1A0533",
                  background: role ? "#C9A84C" : "rgba(201,168,76,0.3)",
                  border: "none",
                  borderRadius: "10px",
                  padding: "16px",
                  cursor: role ? "pointer" : "not-allowed",
                  transition: "all 0.2s",
                }}
              >
                Continue →
              </button>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.5)",
                  textAlign: "center",
                  marginTop: "24px",
                }}
              >
                Already have an account?{" "}
                <Link
                  href="/sign-in"
                  style={{ color: "#C9A84C", fontWeight: 600, textDecoration: "none" }}
                >
                  Sign in
                </Link>
              </p>
            </form>
          )}

          {/* ── Step 2: details ── */}
          {step === 2 && (
            <form onSubmit={handleStep2} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <h1
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(24px, 4vw, 32px)",
                    fontWeight: 700,
                    color: "#ffffff",
                    margin: "0 0 6px",
                  }}
                >
                  Create your account
                </h1>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    color: "rgba(255,255,255,0.5)",
                    margin: 0,
                  }}
                >
                  Joining as:{" "}
                  <span style={{ color: "#C9A84C", fontWeight: 600 }}>
                    {ROLES.find((r) => r.id === role)?.title}
                  </span>
                  {"  "}
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "rgba(255,255,255,0.4)",
                      cursor: "pointer",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      textDecoration: "underline",
                      padding: 0,
                    }}
                  >
                    change
                  </button>
                </p>
              </div>

              {/* Social sign-up */}
              <div style={{ display: "flex", gap: "12px" }}>
                {[
                  { label: "Google", color: "#EA4335", path: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" },
                  { label: "Facebook", color: "#1877F2", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                ].map((provider) => (
                  <button
                    key={provider.label}
                    type="button"
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#ffffff",
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      borderRadius: "8px",
                      padding: "11px",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.06)";
                    }}
                  >
                    <span
                      style={{
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        background: provider.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <svg viewBox="0 0 24 24" fill="white" width={11} height={11} aria-hidden="true">
                        <path d={provider.path} />
                      </svg>
                    </span>
                    {provider.label}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>
                  or with email
                </span>
                <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.1)" }} />
              </div>

              {/* Name row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>First name</label>
                  <input
                    type="text"
                    value={form.firstName}
                    onChange={update("firstName")}
                    placeholder="Amani"
                    required
                    style={inputStyle}
                    onFocus={focusGold}
                    onBlur={blurGold}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Last name</label>
                  <input
                    type="text"
                    value={form.lastName}
                    onChange={update("lastName")}
                    placeholder="Nkurunziza"
                    required
                    style={inputStyle}
                    onFocus={focusGold}
                    onBlur={blurGold}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Email address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@example.com"
                  required
                  style={inputStyle}
                  onFocus={focusGold}
                  onBlur={blurGold}
                />
              </div>

              {/* Password */}
              <div>
                <label style={labelStyle}>Password</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    value={form.password}
                    onChange={update("password")}
                    placeholder="Min. 8 characters"
                    required
                    minLength={8}
                    style={{ ...inputStyle, paddingRight: "52px" }}
                    onFocus={focusGold}
                    onBlur={blurGold}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute",
                      right: "14px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "rgba(255,255,255,0.4)",
                      fontSize: "13px",
                      padding: "4px",
                    }}
                  >
                    {showPass ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label style={labelStyle}>Confirm password</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={update("confirm")}
                  placeholder="Repeat password"
                  required
                  style={inputStyle}
                  onFocus={focusGold}
                  onBlur={blurGold}
                />
              </div>

              {/* Terms */}
              <label
                style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer" }}
              >
                <div
                  onClick={() => setAgreed(!agreed)}
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "4px",
                    border: `2px solid ${agreed ? "#C9A84C" : "rgba(255,255,255,0.25)"}`,
                    background: agreed ? "#C9A84C" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.15s",
                    flexShrink: 0,
                    marginTop: "2px",
                    cursor: "pointer",
                  }}
                >
                  {agreed && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="#1A0533" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: 1.5,
                  }}
                >
                  I agree to the{" "}
                  <a href="#" style={{ color: "#C9A84C", textDecoration: "none" }}>
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" style={{ color: "#C9A84C", textDecoration: "none" }}>
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading || !agreed}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#1A0533",
                  background:
                    loading || !agreed ? "rgba(201,168,76,0.4)" : "#C9A84C",
                  border: "none",
                  borderRadius: "10px",
                  padding: "16px",
                  cursor: loading || !agreed ? "not-allowed" : "pointer",
                  transition: "all 0.2s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
                onMouseEnter={(e) => {
                  if (!loading && agreed)
                    e.currentTarget.style.filter = "brightness(1.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.filter = "none";
                }}
              >
                {loading ? (
                  <>
                    <span
                      style={{
                        width: "16px",
                        height: "16px",
                        border: "2px solid rgba(26,5,51,0.3)",
                        borderTop: "2px solid #1A0533",
                        borderRadius: "50%",
                        display: "inline-block",
                        animation: "spin 0.7s linear infinite",
                      }}
                    />
                    Creating account…
                  </>
                ) : (
                  "Create Free Account"
                )}
              </button>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.5)",
                  textAlign: "center",
                  margin: "4px 0 0",
                }}
              >
                Already a member?{" "}
                <Link
                  href="/sign-in"
                  style={{ color: "#C9A84C", fontWeight: 600, textDecoration: "none" }}
                >
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .auth-mobile-logo { display: none; }
        @media (max-width: 767px) {
          .auth-left-panel { display: none !important; }
          .auth-mobile-logo { display: block; }
        }
      `}</style>
    </div>
  );
}
