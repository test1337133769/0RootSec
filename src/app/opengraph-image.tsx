import { ImageResponse } from "next/og";

export const alt = "0RootSec — Offensive Security. Measurable Resilience.";
export const size = { width: 1200, height: 630 };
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
          backgroundColor: "#080B0A",
          padding: "64px",
          border: "1px solid #29332C",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "4px",
              backgroundColor: "#B5FF45",
            }}
          />
          <span
            style={{
              color: "#F1F5F2",
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            0RootSec
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <span
            style={{
              color: "#76C94B",
              fontSize: "20px",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
            }}
          >
            Offensive Security • VAPT Consultancy
          </span>
          <div
            style={{
              color: "#F1F5F2",
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            Find the Weakness Before Someone Else Does.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #29332C",
            paddingTop: "24px",
            color: "#929C95",
            fontSize: "22px",
          }}
        >
          <span>Offensive Security. Measurable Resilience.</span>
          <span style={{ color: "#B5FF45" }}>Web • API • Cloud • Network • Red Team</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
