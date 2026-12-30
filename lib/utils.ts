/** الحاق کلاس‌های Tailwind بدون وابستگی به کتابخانهٔ اضافه. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

const FA_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** نمایش عدد با ارقام فارسی — برای شمارهٔ نوبت و شمارش صف. */
export function toFa(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

/** تبدیل ارقام فارسی/عربی ورودی کاربر به لاتین، پیش از اعتبارسنجی. */
export function toEnDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}

/** ساعت محلی به قالب HH:MM برای برچسب زمان نوبت. */
export function formatTime(date: Date | string | null): string {
  if (!date) return "—";
  const value = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tehran",
  }).format(value);
}
