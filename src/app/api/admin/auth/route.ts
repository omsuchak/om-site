import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionValue,
  isAdminConfigured,
  isAuthenticated,
  isGitHubCmsConfigured,
  verifyPassword,
} from "@/lib/adminAuth";

export async function GET() {
  return NextResponse.json({
    configured: isAdminConfigured(),
    githubConfigured: isGitHubCmsConfigured(),
    authenticated: isAuthenticated(),
  });
}

export async function POST(req: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD is not set in environment variables yet." },
      { status: 503 }
    );
  }

  const body = (await req.json().catch(() => ({}))) as { password?: string };
  if (!verifyPassword(String(body.password ?? ""))) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const value = createSessionValue();
  if (!value) {
    return NextResponse.json({ error: "Auth unavailable." }, { status: 500 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
