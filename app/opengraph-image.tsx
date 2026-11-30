import { ImageResponse } from "next/og";

export const alt = "Sacrament Meeting Planner";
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
          justifyContent: "center",
          alignItems: "center",
          background: "#064e3b",
          color: "white",
          padding: "60px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 30, color: "#a7f3d0" }}>
          COCHABAMBA WARD
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 28 }}>
          Sacrament Meeting Planner
        </div>
        <div style={{ fontSize: 30, marginTop: 28, color: "#d1fae5" }}>
          Plan · Organize · Worship
        </div>
      </div>
    ),
    size,
  );
}
