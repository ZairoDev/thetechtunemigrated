import { readFile } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const ROOT = path.join(process.cwd(), "public");

export async function GET(request: NextRequest) {
  const rel = request.nextUrl.searchParams.get("path");
  if (!rel || rel.includes("..") || path.isAbsolute(rel)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  const filePath = path.join(ROOT, rel);
  if (!filePath.startsWith(ROOT)) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }

  try {
    const data = await readFile(filePath);
    // JSON + base64 so Console Ninja cannot rewrite the JS bytes mid-response
    return NextResponse.json({
      path: rel,
      b64: data.toString("base64"),
    });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
