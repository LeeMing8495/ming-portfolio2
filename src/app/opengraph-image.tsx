import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";
export const alt = "Senior Software Engineer portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#080D19",
        color: "#f1f5f9",
        width: "100%",
        height: "100%",
        padding: 80,
        justifyContent: "center",
      }}
    >
      <div style={{ color: "#22d3ee", fontSize: 24, marginBottom: 40 }}>
        {DATA.name}
      </div>
      <div style={{ fontSize: 90, fontWeight: 700 }}>Senior Software Engineer.</div>
      <div style={{ fontSize: 28, color: "#c4b5fd", marginTop: 35 }}>
        LLM Applications · RAG Systems · AI Agents
      </div>
    </div>,
    size,
  );
}
