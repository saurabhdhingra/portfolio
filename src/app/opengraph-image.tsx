import { ImageResponse } from "next/og";

export const alt = "Saurabh Dhingra — Mobile developer";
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
          background: "#0b0b0c",
          color: "#f4f2ef",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 2, color: "#ff6a3d" }}>
          MOBILE APPLICATION DEVELOPER
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 90, height: 6, background: "#ff6a3d", marginBottom: 28 }} />
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, fontWeight: 600 }}>
            Interfaces that feel like they weigh something.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a7a39d" }}>Saurabh Dhingra</div>
      </div>
    ),
    size,
  );
}
