import { SignJWT, jwtVerify } from "jose";
import { env } from "@/lib/env";

/**
 * هستهٔ نشست — فقط رمزنگاری و تجزیهٔ هدر/کوکی.
 * هیچ وابستگی به `next/headers` یا دیتابیس ندارد تا بتوان آن را
 * در Middleware (اجرای edge) هم بدون مشکل استفاده کرد.
 */

export const SESSION_COOKIE = "salon_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // ۱۲ ساعت
const PROFILE_SETUP_MAX_AGE_SECONDS = 60 * 10; // ۱۰ دقیقه

export type SessionRole = "ADMIN" | "GUEST" | "STYLIST" | "TRAINEE";

export interface SessionPayload {
  sub: string;
  role: SessionRole;
  name: string;
  phone?: string | null;
}

export interface CookieSpec {
  name: string;
  value: string;
  httpOnly: boolean;
  sameSite: "lax";
  secure: boolean;
  path: string;
  maxAge: number;
}

function getKey(): Uint8Array {
  return new TextEncoder().encode(env.sessionSecret);
}

/** ساخت توکن نشست امضاشده (JWT/HS256). */
export async function signSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({ role: payload.role, name: payload.name, phone: payload.phone ?? null })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getKey());
}

/** اعتبارسنجی توکن نشست؛ توکن نامعتبر یا منقضی ⇒ null. */
export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getKey(), { algorithms: ["HS256"] });
    if (!payload.sub || typeof payload.role !== "string") return null;
    return {
      sub: payload.sub,
      role: payload.role as SessionRole,
      name: typeof payload.name === "string" ? payload.name : "",
      phone: typeof payload.phone === "string" ? payload.phone : null,
    };
  } catch {
    return null;
  }
}

/**
 * توکن کوتاه‌مدت برای شکاف «کد پیامکی تأیید شد، اما نام هنوز گرفته نشده».
 * کد OTP یک‌بارمصرف است و نمی‌شود دوباره استفاده‌اش کرد؛ بنابراین پس از
 * تأیید شماره، این توکن صادر می‌شود و فقط اجازهٔ ثبت نام را می‌دهد.
 */
export async function signProfileSetupToken(phone: string): Promise<string> {
  return new SignJWT({ purpose: "profile_setup" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(phone)
    .setIssuedAt()
    .setExpirationTime(`${PROFILE_SETUP_MAX_AGE_SECONDS}s`)
    .sign(getKey());
}

export async function verifyProfileSetupToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, getKey(), { algorithms: ["HS256"] });
    if (!payload.sub || payload.purpose !== "profile_setup") return null;
    return payload.sub;
  } catch {
    return null;
  }
}

export function sessionCookie(token: string): CookieSpec {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function clearedSessionCookie(): CookieSpec {
  return { ...sessionCookie(""), maxAge: 0 };
}

export function serializeCookie(cookie: CookieSpec): string {
  const parts = [
    `${cookie.name}=${encodeURIComponent(cookie.value)}`,
    `Path=${cookie.path}`,
    `Max-Age=${cookie.maxAge}`,
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (cookie.secure) parts.push("Secure");
  return parts.join("; ");
}

/**
 * خواندن نشست از درخواست HTTP (کوکی یا Bearer).
 * مسیر کوکی دستی تجزیه می‌شود تا در Route Handlerها بدون وابستگی به
 * `next/headers` کار کند و از کلاینت هم قابل استفاده باشد.
 */
export async function readSessionFromRequest(req: Request): Promise<SessionPayload | null> {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const raw = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);

  if (raw) {
    const payload = await verifySession(decodeURIComponent(raw));
    if (payload) return payload;
  }

  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return verifySession(authHeader.slice("Bearer ".length).trim());
  }
  return null;
}
