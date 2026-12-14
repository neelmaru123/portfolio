import { ImageResponse } from "next/og";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { getProjectBySlug } from "@/lib/portfolio-utils";

export const alt = `${PORTFOLIO_DATA.profile.name}: Project overview`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? PORTFOLIO_DATA.profile.name;
  const subtitle = project?.subtitle ?? PORTFOLIO_DATA.profile.role;
  const summary = project?.summary ?? PORTFOLIO_DATA.profile.metaDescription;
  const number = project?.number ?? "00";
  const badge = project?.badge ?? PORTFOLIO_DATA.profile.specialtyLine;
  const stack = (project?.techStack ?? []).slice(0, 4);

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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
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
              {number}
            </span>
            <span
              style={{
                border: "1px solid rgba(236, 234, 228, 0.24)",
                backgroundColor: "#141416",
                color: "#9A9AA0",
                padding: "8px 18px",
                borderRadius: "999px",
                fontSize: "20px",
              }}
            >
              {badge}
            </span>
          </div>

          <span style={{ color: "#9A9AA0", fontSize: "22px" }}>
            {PORTFOLIO_DATA.profile.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#ECEAE4",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: "30px", color: "#ECEAE4", opacity: 0.88 }}>
            {subtitle}
          </div>
          <div
            style={{
              fontSize: "21px",
              lineHeight: 1.35,
              color: "#9A9AA0",
              maxWidth: "960px",
            }}
          >
            {summary}
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {stack.map((item) => (
            <span
              key={item}
              style={{
                border: "1px solid rgba(236, 234, 228, 0.18)",
                backgroundColor: "#1B1B1E",
                color: "#ECEAE4",
                padding: "10px 18px",
                borderRadius: "999px",
                fontSize: "20px",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
