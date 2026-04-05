import QRCode from "qrcode";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  let fg = searchParams.get("fg") || "#000000";
  let bg = searchParams.get("bg") || "#ffffff";
  const size = parseInt(searchParams.get("size") || "256", 10);
  const margin = parseInt(searchParams.get("margin") || "2", 10);

  if (!url) {
    return new NextResponse("Falta el parámetro 'url'", { status: 400 });
  }

  // Asegurar formato hex
  if (!fg.startsWith("#")) fg = `#${fg}`;
  if (!bg.startsWith("#")) bg = `#${bg}`;

  try {
    const buffer = await QRCode.toBuffer(url, {
      color: {
        dark: fg,
        light: bg,
      },
      width: size,
      margin: margin,
      type: "png",
    });

    return new NextResponse(buffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        // Cachear agresivamente (1 año) ya que los códigos QR con los mismos params no cambian
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Error generando QR:", error);
    return new NextResponse("Error interno", { status: 500 });
  }
}
