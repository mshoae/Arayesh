import { createHash, randomInt } from "node:crypto";
import { prisma } from "@/lib/db";

const OTP_LENGTH = 6;
const OTP_TTL_MINUTES = 5;
const MAX_ATTEMPTS = 5;
const RESEND_COOLDOWN_SECONDS = 60;
const MAX_SENDS_PER_HOUR = 5;

/** ساخت کد یک‌بارمصرف ۶ رقمی. */
export function generateOtp(): string {
  return String(randomInt(0, 10 ** OTP_LENGTH)).padStart(OTP_LENGTH, "0");
}

/**
 * هش کد OTP با SHA-256 به‌همراه نمک روز؛ کد هرگز به‌صورت خام ذخیره نمی‌شود.
 * `at` تاریخ صدور کد است؛ هنگام بررسی هم همان تاریخ استفاده می‌شود تا کدی که
 * چند ثانیه قبل از نیمه‌شب صادر شده بعد از نیمه‌شب هم پذیرفته شود.
 */
export function hashOtp(phone: string, code: string, at: Date = new Date()): string {
  const salt = at.toISOString().slice(0, 10);
  return createHash("sha256").update(`${salt}:${phone}:${code}`).digest("hex");
}

export type OtpRequestResult =
  | { ok: true; code: string; expiresAt: Date }
  | { ok: false; reason: "cooldown" | "rate_limited"; retryAfterSeconds: number };

/**
 * ثبت یک درخواست کد جدید برای شماره.
 * محدودیت‌ها: فاصلهٔ ۶۰ ثانیه بین ارسال‌ها و حداکثر ۵ ارسال در هر ساعت.
 */
export async function requestOtp(phone: string): Promise<OtpRequestResult> {
  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

  const recent = await prisma.otpCode.findMany({
    where: { phone, createdAt: { gte: oneHourAgo } },
    orderBy: { createdAt: "desc" },
  });

  if (recent.length >= MAX_SENDS_PER_HOUR) {
    return { ok: false, reason: "rate_limited", retryAfterSeconds: 3600 };
  }

  const last = recent[0];
  if (last) {
    const elapsed = Math.floor((now.getTime() - last.createdAt.getTime()) / 1000);
    if (elapsed < RESEND_COOLDOWN_SECONDS) {
      return {
        ok: false,
        reason: "cooldown",
        retryAfterSeconds: RESEND_COOLDOWN_SECONDS - elapsed,
      };
    }
  }

  const code = generateOtp();
  const expiresAt = new Date(now.getTime() + OTP_TTL_MINUTES * 60 * 1000);

  await prisma.otpCode.create({
    data: { phone, codeHash: hashOtp(phone, code), expiresAt },
  });

  return { ok: true, code, expiresAt };
}

export type OtpVerifyResult =
  | { ok: true }
  | { ok: false; reason: "not_found" | "expired" | "too_many_attempts" | "mismatch" };

/** بررسی صحت کد OTP برای یک شماره. */
export async function verifyOtp(phone: string, code: string): Promise<OtpVerifyResult> {
  const record = await prisma.otpCode.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: "desc" },
  });

  if (!record) return { ok: false, reason: "not_found" };
  if (record.expiresAt.getTime() < Date.now()) return { ok: false, reason: "expired" };
  if (record.attempts >= MAX_ATTEMPTS) return { ok: false, reason: "too_many_attempts" };

  if (record.codeHash !== hashOtp(phone, code, record.createdAt)) {
    await prisma.otpCode.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return { ok: false, reason: "mismatch" };
  }

  await prisma.otpCode.update({
    where: { id: record.id },
    data: { consumedAt: new Date() },
  });
  return { ok: true };
}

/** پاک‌سازی کدهای منقضی (قابل اجرا در cron یا هنگام راه‌اندازی). */
export async function purgeExpiredOtps(): Promise<number> {
  const result = await prisma.otpCode.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });
  return result.count;
}
