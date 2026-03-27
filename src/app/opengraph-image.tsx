import { siteConfig } from "@/lib/site";
import { ImageResponse } from "next/og";

export const alt = "CE Baumgratz — Consultoria Online, Treino e Dieta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          fontFamily: "sans-serif",
          backgroundColor: "#0b0f16",
          backgroundImage:
            "radial-gradient(circle at 82% 14%, rgba(255,26,34,0.22), transparent 34%), radial-gradient(circle at 8% 90%, rgba(255,26,34,0.12), transparent 40%)",
          padding: "52px 56px",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(145,158,171,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(145,158,171,0.09) 1px, transparent 1px)",
            backgroundSize: "58px 58px",
            opacity: 0.2,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid hsla(5,85%,50%,0.35)",
              borderRadius: 999,
              padding: "6px 14px",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                background: "hsl(5,85%,50%)",
              }}
            />
            <span
              style={{
                fontSize: 13,
                color: "hsl(5,85%,60%)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              CE Baumgratz
            </span>
          </div>

          <span
            style={{
              fontSize: 14,
              color: "hsla(220,10%,96%,0.6)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Lima Duarte - MG
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            zIndex: 2,
            marginTop: "auto",
            marginBottom: 28,
            maxWidth: 860,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 78,
              fontWeight: 900,
              color: "hsl(220,10%,96%)",
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            <span>Consultoria online</span>
            <span style={{ color: "hsl(5,85%,50%)" }}>Treino + dieta + suporte</span>
          </div>

          <p
            style={{
              fontSize: 26,
              color: "hsla(220,10%,96%,0.75)",
              margin: 0,
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            // TODO: Adicionar descrição
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
            zIndex: 2,
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 900,
              color: "hsl(220,10%,96%)",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              gap: 0,
            }}
          >
            <span>BAUM</span>
            <span style={{ color: "hsl(5,85%,50%)" }}>GRATZ</span>
          </div>
          <span
            style={{
              fontSize: 17,
              color: "hsla(220,10%,96%,0.5)",
              letterSpacing: "0.04em",
            }}
          >
            @{siteConfig.instagram}
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            right: -58,
            top: 60,
            width: 320,
            height: 320,
            borderRadius: 44,
            border: "18px solid rgba(255,26,34,0.95)",
            transform: "rotate(30deg)",
            opacity: 0.28,
            boxSizing: "border-box",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 125,
            width: 200,
            height: 200,
            borderRadius: 28,
            border: "12px solid rgba(255,26,34,0.9)",
            transform: "rotate(30deg)",
            opacity: 0.45,
            boxSizing: "border-box",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 148,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 20,
            border: "2px solid rgba(255,26,34,0.45)",
            background: "rgba(8,11,18,0.65)",
            color: "rgba(255,26,34,0.92)",
            fontSize: 27,
            fontWeight: 900,
            letterSpacing: "-0.04em",
          }}
        >
          // TODO: Adicionar nome do site
        </div>
      </div>
    ),
    { ...size },
  );
}
