import { cookies } from "next/headers";
import { prisma } from "./db";

const SESSION_COOKIE = "tw-admin-session";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "techiewise-admin-secret-change-me";

function hashPassword(password: string): string {
  const crypto = require("crypto");
  return crypto.createHash("sha256").update(password + SESSION_SECRET).digest("hex");
}

export function verifyPassword(password: string, hashed: string): boolean {
  return hashPassword(password) === hashed;
}

export function createPasswordHash(password: string): string {
  return hashPassword(password);
}

function createSessionToken(userId: string): string {
  const crypto = require("crypto");
  const payload = JSON.stringify({ userId, ts: Date.now() });
  const hmac = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return Buffer.from(payload).toString("base64") + "." + hmac;
}

function verifySessionToken(token: string): { userId: string } | null {
  try {
    const crypto = require("crypto");
    const [payloadB64, sig] = token.split(".");
    if (!payloadB64 || !sig) return null;
    const payload = Buffer.from(payloadB64, "base64").toString();
    const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
    if (sig !== expectedSig) return null;
    const data = JSON.parse(payload);
    // Sessions expire after 24 hours
    if (Date.now() - data.ts > 24 * 60 * 60 * 1000) return null;
    return { userId: data.userId };
  } catch {
    return null;
  }
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = verifySessionToken(token);
  if (!session) return null;
  const user = await prisma.adminUser.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, name: true },
  });
  return user;
}

export async function createAdminSession(userId: string) {
  const token = createSessionToken(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60,
    path: "/",
  });
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
