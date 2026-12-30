/** نقش‌های کاربر در سیستم. */
export const ROLES = ["ADMIN", "GUEST", "STYLIST", "TRAINEE"] as const;
export type Role = (typeof ROLES)[number];

/** برچسب فارسی هر نقش، برای نمایش در پنل‌ها. */
export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "مدیر",
  GUEST: "مشتری مهمان",
  STYLIST: "آرایشگر",
  TRAINEE: "هنرجو",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}
