import { ImageResponse } from "next/og";

export const alt = "GoEasyAI: banquet hall marketing in Surrey — fill your weekdays";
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
          padding: "72px",
          background: "#0a1c3f",
          color: "#f7f4ec",
          borderLeft: "16px solid #c9a84c",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700, color: "#c9a84c" }}>
          GoEasyAI
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#e0c069" }}>
            Banquet hall marketing · Surrey, BC
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 66, fontWeight: 700, lineHeight: 1.1 }}>
            Your hall is busy Saturday. What about Wednesday?
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.75 }}>goeasyai.ca</div>
      </div>
    ),
    size
  );
}
