import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Only the Latin name: this image tool cannot join Arabic letters correctly.
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "assets/alexandria-600.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#7a1f3d",
          color: "#f3f5f8",
        }}
      >
        <div style={{ fontSize: 158, lineHeight: 1, letterSpacing: -4 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 48, color: "#9ad4f0" }}>{site.role}</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Alexandria", data: font, weight: 600 }] },
  );
}
