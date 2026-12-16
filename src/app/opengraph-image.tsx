import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0d12",
          color: "#e8edf3",
          padding: "72px",
          border: "2px solid rgba(34,211,238,0.35)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 8, color: "#22d3ee" }}>
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#94a3b8" }}>Hello, I&apos;m</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 8 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#94a3b8", marginTop: 20 }}>
            {profile.title}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#64748b" }}>
          github.com/{profile.github.username}
        </div>
      </div>
    ),
    size,
  );
}
