import { ImageResponse } from "next/og";

export const alt = "Artiq — Solusi digital untuk bisnis yang ingin berkembang";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px",
          background: "#f7f8fa",
          color: "#111827",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 10,
              background: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 25,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1 }}>ARTIQ</span>
          <span style={{ marginLeft: 8, color: "#64748b", fontSize: 18 }}>STUDIO DIGITAL INDEPENDEN</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ color: "#2563eb", fontSize: 20, fontWeight: 700, letterSpacing: 4 }}>
            STRATEGI · DESAIN · PENGEMBANGAN
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.08, fontWeight: 700, letterSpacing: -4 }}>
            Solusi digital untuk bisnis yang ingin berkembang.
          </div>
          <div style={{ color: "#475569", fontSize: 26 }}>
            Website dan aplikasi web yang dirancang sesuai kebutuhan bisnis Anda.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #cbd5e1", paddingTop: 22, color: "#64748b", fontSize: 20 }}>
          <span>artiq-studio.vercel.app</span>
          <span>Indonesia · 2026</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
