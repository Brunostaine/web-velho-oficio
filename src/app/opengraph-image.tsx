import { ImageResponse } from "next/og";

export const alt = "Velho Ofício Barbearia: tradição na navalha, hora marcada";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de prévia ao compartilhar o link (WhatsApp, LinkedIn, etc.), feita com as cores do tema.
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 90px",
        background: "#1b1917",
        color: "#efe6d3",
      }}
    >
      <svg width="110" height="110" viewBox="0 0 64 64">
        <polygon points="13,14 25,14 32,38 39,14 51,14 37,48 27,48" fill="#d9a15b" />
        <rect x="16" y="53" width="32" height="3" rx="1.5" fill="#efe6d3" />
      </svg>
      <div style={{ display: "flex", fontSize: 96, marginTop: 36, fontWeight: 700 }}>
        Velho Ofício
      </div>
      <div style={{ display: "flex", fontSize: 40, marginTop: 16, color: "#d9a15b" }}>
        Tradição na navalha, hora marcada.
      </div>
      <div style={{ display: "flex", fontSize: 28, marginTop: 40, color: "#b9ad98" }}>
        Barbearia · Corte e barba · Brasília – DF
      </div>
    </div>,
    size,
  );
}
