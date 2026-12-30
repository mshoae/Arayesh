import { prisma } from "@/lib/db";

/**
 * تنظیمات کلیدی سیستم که از دیتابیس خوانده می‌شوند تا بدون deploy قابل تغییر باشند.
 * مقدار پیش‌فرض وقتی رکوردی وجود ندارد استفاده می‌شود.
 */
export const DEFAULT_SETTINGS = {
  /** حداکثر تعداد نفری که در صف هر صندلی می‌توانند منتظر بمانند. */
  MAX_WAITING_PER_STATION: "10",
  /** حداکثر تعداد نوبت فعال (در حال خدمت) به‌ازای هر صندلی. */
  MAX_SERVING_PER_STATION: "1",
} as const;

export type SettingKey = keyof typeof DEFAULT_SETTINGS;

export async function getSetting(key: SettingKey): Promise<number> {
  const record = await prisma.setting.findUnique({ where: { key } });
  const raw = record?.value ?? DEFAULT_SETTINGS[key];
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : Number.parseInt(DEFAULT_SETTINGS[key], 10);
}

export async function setSetting(key: SettingKey, value: string | number): Promise<void> {
  await prisma.setting.upsert({
    where: { key },
    update: { value: String(value) },
    create: { key, value: String(value) },
  });
}

/** خواندن همهٔ تنظیمات به‌صورت یک‌جا. */
export async function getAllSettings(): Promise<Record<SettingKey, number>> {
  const entries = await Promise.all(
    (Object.keys(DEFAULT_SETTINGS) as SettingKey[]).map(async (key) => [key, await getSetting(key)] as const),
  );
  return Object.fromEntries(entries) as Record<SettingKey, number>;
}
