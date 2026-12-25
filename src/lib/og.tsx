import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Brand-consistent Open Graph card rendered at request/build time. */
export function brandOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#121214",
          color: "#EBE8E1",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(235,232,225,0.05) 0 1px, transparent 1px 28px), repeating-linear-gradient(-45deg, rgba(235,232,225,0.05) 0 1px, transparent 1px 28px)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: "#E04F2E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#121214",
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              V
            </div>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
              {siteConfig.shortName}
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#EBE8E1",
              opacity: 0.75,
            }}
          >
            {eyebrow}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: title.length > 46 ? 56 : 72,
              lineHeight: 1,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 26, lineHeight: 1.35, color: "#EBE8E1", opacity: 0.8, maxWidth: 900 }}>
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(235,232,225,0.2)",
            paddingTop: 24,
            fontSize: 18,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: 0.75,
          }}
        >
          <span>Crafted in Indore — rooted in heritage, built for the world.</span>
          <span style={{ color: "#E04F2E" }}>vighnova.studio</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
