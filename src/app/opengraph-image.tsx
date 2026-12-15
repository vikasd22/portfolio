import { ImageResponse } from "next/og";

/* The card shown when the site is shared on LinkedIn, Slack, X and in search previews. */

export const dynamic = "force-static";
export const alt = "Vikas Dubey, senior AI engineer and technical leader in Copenhagen";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ecebe6",
          color: "#121211",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#e5482b" }} />
          vikas-dubey.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 46, lineHeight: 1.2, maxWidth: 900 }}>Senior AI engineer &amp; technical leader</div>
          <div style={{ fontSize: 30, lineHeight: 1.3, marginTop: 14, color: "#6b6a65" }}>
            LLM agents, ML platforms · PhD, computational biology · Copenhagen
          </div>
          <div style={{ fontSize: 168, letterSpacing: -8, lineHeight: 1, marginTop: 36 }}>Vikas Dubey</div>
        </div>
      </div>
    ),
    size,
  );
}
