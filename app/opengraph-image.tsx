import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const alt = `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { profile } = PORTFOLIO_DATA;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0B0C",
          color: "#ECEAE4",
          padding: "56px 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                backgroundColor: "#C8FF3D",
                color: "#0B0B0C",
                padding: "8px 16px",
                borderRadius: "999px",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {profile.initials}
            </span>
            <span style={{ fontSize: "22px", color: "#ECEAE4" }}>
              {profile.name}
            </span>
          </div>

          <span
            style={{
              border: "1px solid rgba(236, 234, 228, 0.24)",
              backgroundColor: "#141416",
              color: "#9A9AA0",
              padding: "8px 18px",
              borderRadius: "999px",
              fontSize: "19px",
            }}
          >
            {profile.role}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#ECEAE4",
            }}
          >
            {profile.tagline}
          </div>
          <div style={{ fontSize: "26px", color: "#9A9AA0" }}>
            {profile.specialtyLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236, 234, 228, 0.14)",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#9A9AA0",
          }}
        >
          <span>{profile.availability}</span>
          <span style={{ color: "#C8FF3D" }}>{profile.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
