import { ImageResponse } from "next/og";
import { getMonsterBySlug } from "@/data/monsters";
import { BRAND_META } from "@/data/guidelines";

export const alt = "Sugar Is Monster — Bongkar Gula Tersembunyi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function MonsterOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const monster = getMonsterBySlug(slug);

  const title = monster ? `${monster.number} ${monster.monsterName}` : BRAND_META.name;
  const drink = monster ? monster.drinkName : BRAND_META.hookLine;
  const sugarText = monster
    ? `±${monster.sweetness.normal.teaspoonsMin}–${monster.sweetness.normal.teaspoonsMax} sendok teh gula (±${monster.sweetness.normal.gramsMin}–${monster.sweetness.normal.gramsMax} g)`
    : BRAND_META.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#311832",
          color: "#FEFDF9",
          fontFamily: "sans-serif",
          border: "14px solid #6D4467",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: "999px",
              backgroundColor: "#7EC499",
              color: "#311832",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            SUGAR IS MONSTER · {BRAND_META.handle}
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: "999px",
              backgroundColor: "#E75B62",
              color: "#FEFDF9",
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            MODE BONGKAR
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 34, fontWeight: 700, color: "#DA934B" }}>{drink}</div>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.05, color: "#FEFDF9" }}>
            {title}
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "16px 28px",
              borderRadius: "20px",
              backgroundColor: "#FCEBD1",
              color: "#311832",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            {sugarText}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px solid #6D4467",
            paddingTop: "22px",
            fontSize: 24,
            color: "#FCEBD1",
          }}
        >
          <span>&ldquo;{BRAND_META.tagline}&rdquo;</span>
          <span style={{ color: "#7EC499", fontWeight: 800 }}>Acuan Kemenkes RI &amp; WHO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
