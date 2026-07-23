import { ImageResponse } from "next/og";
import { company, heroCopy } from "@/lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0c3f21 0%, #17191a 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "linear-gradient(135deg, #47b671 0%, #146736 100%)",
            fontSize: 40,
            fontWeight: 700,
            marginBottom: 36,
          }}
        >
          S
        </div>
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700, lineHeight: 1.15 }}>
          {company.legalNameTh}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#ade4bd" }}>
          {heroCopy.subtitle}
        </div>
      </div>
    ),
    { ...size }
  );
}
