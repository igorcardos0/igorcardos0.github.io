// Source of app/opengraph-image.png. GitHub Pages serves extensionless files as
// application/octet-stream, which link previews reject, so the PNG is committed instead.
// To regenerate: move this file to app/, run `npm run build`, copy out/opengraph-image
// to app/opengraph-image.png, then move it back here.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Igor de Souza Cardoso — Engenheiro de Software Full Stack. Back-end, APIs, pagamentos e AWS.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const asset = (file: string) => readFile(join(process.cwd(), "assets/og", file));

const stack = ["NestJS", "Next.js", "TypeScript", "Python", "PostgreSQL", "AWS"];

export default async function OpenGraphImage() {
  const [display, regular, semibold, photo] = await Promise.all([
    asset("InterTight-ExtraBold.ttf"),
    asset("Inter-Regular.ttf"),
    asset("Inter-SemiBold.ttf"),
    asset("igor.jpg"),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#0a0a0a", color: "#ffffff", fontFamily: "Inter" }}>
        {/* photo on the right, fading into the dark background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} width={520} height={691} alt="" style={{ position: "absolute", right: -10, top: -30, opacity: 0.85 }} />
        <div style={{ position: "absolute", right: -160, top: 120, width: 560, height: 560, borderRadius: 999, display: "flex", background: "radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 70%)" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "56px 64px", width: "100%" }}>
          <div style={{ display: "flex", marginTop: 40, fontSize: 18, fontWeight: 600, letterSpacing: "0.3em", color: "#c8c8c8" }}>
            ENGENHEIRO DE SOFTWARE FULL STACK
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 22, fontFamily: "Inter Tight", fontSize: 96, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
            <span>Igor S.</span>
            <span style={{ color: "#9a9a9a" }}>Cardoso</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 28, lineHeight: 1.35, color: "#dcdcdc", maxWidth: 640 }}>
            Back-end, APIs, pagamentos e AWS em produção.
          </div>

          <div style={{ display: "flex", alignItems: "center", marginTop: "auto", fontSize: 18, color: "#aaaaaa" }}>
            {stack.map((name, index) => (
              <span key={name} style={{ display: "flex", alignItems: "center" }}>
                {index > 0 && <span style={{ margin: "0 12px", color: "#666666" }}>•</span>}
                {name}
              </span>
            ))}
            <span style={{ marginLeft: "auto", color: "#ffffff", fontWeight: 600 }}>igorcardos0.github.io</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: display, weight: 800, style: "normal" },
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
