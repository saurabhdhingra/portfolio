import { ImageResponse } from "next/og";

export const alt = "Saurabh Dhingra — Backend, AI and systems engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08090a",
          color: "#e8eaed",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 2, color: "#7fb3ff" }}>
          SDE 1 · APNA MART
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 90, height: 6, background: "#7fb3ff", marginBottom: 28 }} />
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, fontWeight: 600 }}>
            Software that holds when the load arrives.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#9aa0a6" }}>
          Saurabh Dhingra · Backend · AI · Systems
        </div>
      </div>
    ),
    size,
  );
}
