import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "om_admin_session";

function getSecret(): string | null {
  return process.env.ADMIN_PASSWORD?.trim() || null;
}

export function isAdminConfigured(): boolean {
  return Boolean(getSecret());
}

export function isGitHubCmsConfigured(): boolean {
  return Boolean(process.env.GITHUB_TOKEN?.trim());
}

function signToken(secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update("om-site-admin-v1")
    .digest("hex");
}

export function verifyPassword(candidate: string): boolean {
  const secret = getSecret();
  if (!secret || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(secret);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionValue(): string | null {
  const secret = getSecret();
  if (!secret) return null;
  return signToken(secret);
}

export function isAuthenticated(): boolean {
  const secret = getSecret();
  if (!secret) return false;
  const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = signToken(secret);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
