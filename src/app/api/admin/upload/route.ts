import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/require-admin";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.user.twoFactorEnabled) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  try {
    const result = await handleUpload({
      request,
      body: (await request.json()) as HandleUploadBody,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^projects\/[\w.-]+\.(jpe?g|png|webp)$/.test(pathname)) {
          throw new Error("Invalid file name.");
        }
        return {
          // No SVG: it can carry scripts.
          allowedContentTypes: ["image/jpeg", "image/png", "image/webp"],
          maximumSizeInBytes: 10 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload refused", error);
    return NextResponse.json({ error: "Upload refused." }, { status: 400 });
  }
}
