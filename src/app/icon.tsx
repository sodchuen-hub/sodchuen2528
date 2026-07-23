import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #269c54 0%, #0f5029 100%)",
          borderRadius: 14,
          color: "white",
          fontSize: 36,
          fontWeight: 700,
        }}
      >
        S
      </div>
    ),
    { ...size }
  );
}
