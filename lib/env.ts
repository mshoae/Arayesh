/**
 * خواندن و اعتبارسنجی متغیرهای محیطی در یک نقطهٔ واحد.
 * اگر کانفیگ ناقص باشد، همان اول که کد اجرا می‌شود خطا می‌دهد
 * (به‌جای اینکه وسط کار بنشیند و دیباگ کنیم).
 */

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`متغیر محیطی ${name} تنظیم نشده است.`);
  }
  return value;
}

export const env = {
  get sessionSecret() {
    const value = process.env.SESSION_SECRET;
    if (value && value.length >= 16) return value;
    // در production هرگز نباید با کلید حدس‌زدنی امضا کرد.
    if (process.env.NODE_ENV === "production") {
      throw new Error("متغیر محیطی SESSION_SECRET در محیط production باید تنظیم شود.");
    }
    return "dev-only-insecure-session-secret";
  },
  get smsProvider() {
    return (process.env.SMS_PROVIDER ?? "mock") as "mock" | "kavenegar" | "melipayamak" | "custom";
  },
  get smsApiKey() {
    return process.env.SMS_API_KEY ?? "";
  },
  get smsSenderLine() {
    return process.env.SMS_SENDER_LINE ?? "";
  },
  get baleApiToken() {
    return process.env.BALE_API_TOKEN ?? "";
  },
  get baleApiBase() {
    return (process.env.BALE_API_BASE ?? "https://tapi.bale.ai").replace(/\/+$/, "");
  },
  get isProduction() {
    return process.env.NODE_ENV === "production";
  },
} as const;
