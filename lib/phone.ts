/**
 * نرمال‌سازی شمارهٔ موبایل ایران به قالب `+989xxxxxxxxx`.
 * ورودی کاربر می‌تواند با ۰، ۹۸، +۹۸ یا ۹ شروع شود.
 */
export function normalizePhone(input: string): string | null {
  const digits = input.replace(/[^\d]/g, "");
  if (!digits) return null;

  let local = digits;
  if (local.startsWith("0098")) local = local.slice(4);
  else if (local.startsWith("98")) local = local.slice(2);
  else if (local.startsWith("0")) local = local.slice(1);

  if (!/^9\d{9}$/.test(local)) return null;
  return `+98${local}`;
}

/** نمایش خوانا برای کاربر: ۰۹۱۲… */
export function formatPhone(phone: string): string {
  const local = phone.replace(/^\+98/, "0");
  return local;
}

/** بررسی ساختار شمارهٔ موبایل ایران (۰۹xxxxxxxxx). */
export function isValidIranMobile(input: string): boolean {
  return normalizePhone(input) !== null;
}
