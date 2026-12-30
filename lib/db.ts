import { Prisma, PrismaClient } from "@prisma/client";

/**
 * نمونهٔ یکتای Prisma در سطح ماژول.
 * در حالت توسعه Next.js هر بار hot-reload می‌شود؛ بدون این الگو هر بار
 * یک connection pool جدید ساخته می‌شد.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

/**
 * تشخیص نقض محدودیت یکتایی (کد P2002).
 * سرویس‌ها روی این کد منطق تلاش دوباره (retry) را سوار می‌کنند؛ مثلاً وقتی
 * دو درخواست هم‌زمان یک شمارهٔ نوبت را می‌سازند.
 */
export function isUniqueViolation(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002"
  );
}
