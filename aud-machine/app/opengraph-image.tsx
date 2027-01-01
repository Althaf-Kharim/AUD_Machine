import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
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
          backgroundColor: "#011958",
          padding: "72px 84px",
        }}
      >
        <div
          style={{
            width: "120px",
            height: "12px",
            backgroundColor: "#b0d503",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              fontSize: "38px",
              fontWeight: 500,
              color: "#b0d503",
              lineHeight: 1.25,
            }}
          >
            {site.tagline}
          </div>
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "#ffffff",
            opacity: 0.85,
          }}
        >
          {site.description}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}

