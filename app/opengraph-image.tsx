import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

// The picture shown when a link to the site is shared (Telegram, LinkedIn, Slack, X, iMessage …).
// Next renders it to a PNG at build time and adds the og:image tags to every page that
// doesn't set its own (project pages use their cover photo instead).

export const alt = `${profile.name} — ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const cyan = "#67e8f9"; // cyan-300
const ink = "#040b0f";
const fade = (a: number) => `rgba(4,11,15,${a})`; // ink at opacity a

export default async function OpenGraphImage() {
  const root = process.cwd();
  const font = (file: string) => readFile(join(root, "node_modules/geist/dist/fonts", file));
  const [portrait, sansBold, sansSemi, mono] = await Promise.all([
    readFile(join(root, "public/profile.jpg")),
    font("geist-sans/Geist-Bold.ttf"),
    font("geist-sans/Geist-SemiBold.ttf"),
    font("geist-mono/GeistMono-Regular.ttf"),
  ]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  const [firstName, ...lastName] = profile.name.split(" ");
  const host = new URL(siteUrl).host;
  const stat = profile.stats[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: ink,
          fontFamily: "Geist",
          color: "#fff",
        }}
      >
        {/* Portrait. The renderer can't mask photos, so its edges fade into the ink colour instead. */}
        <div style={{ position: "absolute", top: 26, right: 46, width: 520, height: 578, display: "flex", overflow: "hidden" }}>
          <img src={photo} width={520} height={780} style={{ objectFit: "cover" }} alt="" />
          <div
            style={{
              position: "absolute",
              top: 0, left: 0, width: "100%", height: "100%",
              display: "flex",
              backgroundImage: [
                `linear-gradient(to right, ${fade(1)} 0%, ${fade(0)} 40%)`,
                `linear-gradient(to left, ${fade(1)} 0%, ${fade(0)} 22%)`,
                `linear-gradient(to bottom, ${fade(1)} 0%, ${fade(0)} 16%)`,
                `linear-gradient(to top, ${fade(1)} 0%, ${fade(0)} 44%)`,
              ].join(", "),
            }}
          />
        </div>

        {/* Glows, over the photo too so it sits in the same light */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, width: "100%", height: "100%",
            display: "flex",
            backgroundImage:
              "radial-gradient(circle at 12% 18%, rgba(34,211,238,0.20), rgba(34,211,238,0) 42%), radial-gradient(circle at 88% 92%, rgba(20,184,166,0.18), rgba(20,184,166,0) 48%)",
          }}
        />

        {/* Faint grid, kept off the face */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, width: "100%", height: "100%",
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(103,232,249,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 22% 42% at 74% 42%, transparent 40%, #000 100%)",
          }}
        />

        {/* Portal frame */}
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 26,
            right: 26,
            bottom: 26,
            display: "flex",
            borderRadius: 34,
            border: "1px solid rgba(103,232,249,0.28)",
            backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01) 55%, rgba(34,211,238,0.04))",
            boxShadow: "0 0 60px rgba(34,211,238,0.12)",
          }}
        />

        {/* Glass cube */}
        <svg width="92" height="92" viewBox="0 0 100 100" style={{ position: "absolute", top: 60, left: 610 }}>
          <defs>
            <linearGradient id="t" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ecfeff" stopOpacity="0.5" />
              <stop offset="1" stopColor="#67e8f9" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="l" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.3" />
              <stop offset="1" stopColor="#0e7490" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="r" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a5f3fc" stopOpacity="0.2" />
              <stop offset="1" stopColor="#164e63" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d="M50 6 L90 28 L50 50 L10 28 Z" fill="url(#t)" />
          <path d="M10 28 L50 50 L50 96 L10 74 Z" fill="url(#l)" />
          <path d="M90 28 L50 50 L50 96 L90 74 Z" fill="url(#r)" />
          <path
            d="M50 6 L90 28 L90 74 L50 96 L10 74 L10 28 Z M10 28 L50 50 L90 28 M50 50 L50 96"
            fill="none"
            stroke="#a5f3fc"
            strokeOpacity="0.8"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>

        {/* Text */}
        <div
          style={{
            position: "absolute",
            top: 26,
            left: 26,
            bottom: 26,
            width: 680,
            padding: "0 0 0 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              border: "1px solid rgba(103,232,249,0.3)",
              backgroundColor: "rgba(34,211,238,0.07)",
              fontFamily: "Geist Mono",
              fontSize: 18,
              letterSpacing: "0.18em",
              color: cyan,
            }}
          >
            EMBEDDED · ROBOTICS · CLOUD
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 30,
              fontSize: 104,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
            }}
          >
            <span>{firstName.toUpperCase()}</span>
            <span style={{ color: cyan, textShadow: "0 0 28px rgba(34,211,238,0.55)" }}>
              {lastName.join(" ").toUpperCase()}
            </span>
          </div>

          <div style={{ display: "flex", marginTop: 30, fontSize: 38, fontWeight: 600, color: "#f5f5f5" }}>
            {profile.tagline}.
          </div>

          <div style={{ display: "flex", alignItems: "center", marginTop: 16, fontFamily: "Geist Mono", fontSize: 26 }}>
            <span style={{ color: cyan, marginRight: 14 }}>$</span>
            <span style={{ color: "rgba(165,243,252,0.9)" }}>{profile.headline}</span>
            <span
              style={{
                width: 13,
                height: 28,
                marginLeft: 10,
                backgroundColor: cyan,
                boxShadow: "0 0 12px rgba(34,211,238,0.8)",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 44,
              fontFamily: "Geist Mono",
              fontSize: 19,
              letterSpacing: "0.04em",
              color: "rgba(212,212,212,0.75)",
            }}
          >
            {host}
          </div>
        </div>

        {/* Stat card */}
        {stat && (
          <div
            style={{
              position: "absolute",
              right: 66,
              bottom: 66,
              display: "flex",
              flexDirection: "column",
              padding: "18px 26px",
              borderRadius: 22,
              border: "1px solid rgba(103,232,249,0.3)",
              backgroundImage: "linear-gradient(135deg, rgba(8,40,50,0.85), rgba(4,20,26,0.75))",
              boxShadow: "0 0 30px rgba(34,211,238,0.18)",
            }}
          >
            <span style={{ fontSize: 50, fontWeight: 700, color: cyan, lineHeight: 1, textShadow: "0 0 20px rgba(34,211,238,0.6)" }}>
              {stat.value}
            </span>
            <span
              style={{
                marginTop: 8,
                fontFamily: "Geist Mono",
                fontSize: 15,
                letterSpacing: "0.18em",
                color: "rgba(212,212,212,0.8)",
              }}
            >
              {stat.label.toUpperCase()}
            </span>
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: sansBold, weight: 700, style: "normal" },
        { name: "Geist", data: sansSemi, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
