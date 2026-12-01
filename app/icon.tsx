import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default async function Icon() {
  const fileBuffer = await readFile(
    join(process.cwd(), "public", "images", "hero-avatar.png")
  );
  const base64Image = `data:image/png;base64,${fileBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: "8px",
          backgroundColor: "#141311",
        }}
      >
        <img
          src={base64Image}
          alt="Javeria avatar favicon"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}