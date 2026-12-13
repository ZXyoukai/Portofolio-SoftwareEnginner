import { ImageResponse } from "next/og";
import { BRAND_HEX, SITE_NAME } from "@/app/lib/constants";
import { getDictionary } from "@/app/lib/i18n/dictionary";
import type { Locale } from "@/app/lib/i18n/locales";
import { sonaDrawing, type SonaId } from "@/app/lib/sona";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const DRAWING_PX = 400;

/** Title on the left, one-line drawing on the right. Social images cannot read the CSS tokens. */
export function renderCard(title: string, id: SonaId): ImageResponse {
  const { bg, fg, signal } = BRAND_HEX;
  const { path, dots, width, height } = sonaDrawing(id);
  const scale = DRAWING_PX / Math.max(width, height);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: bg,
          color: fg,
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "570px",
            height: "100%",
          }}
        >
          <div style={{ display: "flex", fontSize: 54, lineHeight: 1.12, letterSpacing: "-1px" }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 28, color: signal }}>{SITE_NAME}</div>
        </div>
        <svg
          width={width * scale}
          height={height * scale}
          viewBox={`-0.3 -0.3 ${width + 0.6} ${height + 0.6}`}
        >
          {dots.map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={0.16} fill={signal} />
          ))}
          <path d={path} fill="none" stroke={signal} strokeWidth={0.19} />
        </svg>
      </div>
    ),
    { width: ogSize.width, height: ogSize.height },
  );
}

export async function renderOg(lang: Locale): Promise<ImageResponse> {
  const dict = await getDictionary(lang);
  return renderCard(dict.meta.ogTitle, "domingos-franco");
}
