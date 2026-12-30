import type { Role } from "@/lib/domain/roles";

/**
 * مسیر پنل هر نقش. تنها مرجعِ «هر نقش کجا زندگی می‌کند» — Middleware،
 * گاردهای سروری و Sidebar همه از همین‌جا می‌خوانند.
 * وقتی بعداً پنل آرایشگر ساخته شد، فقط همین جدول و یک صفحه عوض می‌شود.
 */
export const PANEL_ROUTES: Record<Role, string> = {
  ADMIN: "/dashboard/admin",
  GUEST: "/queue",
  STYLIST: "/dashboard/stylist",
  TRAINEE: "/dashboard/trainee",
};

export function panelFor(role: Role): string {
  return PANEL_ROUTES[role] ?? "/login";
}

/** مسیرهایی که ورود اجباری دارند. */
export const PROTECTED_PREFIXES = ["/queue", "/dashboard"] as const;
