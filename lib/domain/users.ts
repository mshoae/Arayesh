import type { Role } from "./roles";

/**
 * نمای کاربر که هم در سرور و هم در کلاینت استفاده می‌شود.
 * بدون وابستگی به دیتابیس، تا در کامپوننت‌های «use client» هم قابل import باشد.
 */
export interface UserDto {
  id: string;
  fullName: string;
  role: Role;
  phone: string | null;
  username: string | null;
}
