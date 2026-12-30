/**
 * خطای قابل‌انتظار HTTP.
 * سرویس‌ها به‌جای ساخت `Response`، این خطا را throw می‌کنند؛
 * `handleRouteError` آن را به پاسخ استاندارد تبدیل می‌کند.
 * این‌طور منطق کسب‌وکار به لایهٔ HTTP گره نمی‌خورد و بعداً می‌توان
 * همان سرویس‌ها را در بک‌اند مستقل هم استفاده کرد.
 */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly extra?: Record<string, unknown>,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export const unauthorized = (message = "برای ادامه وارد شوید.") =>
  new HttpError(401, "UNAUTHENTICATED", message);

export const forbidden = (message = "اجازهٔ دسترسی به این بخش را ندارید.") =>
  new HttpError(403, "FORBIDDEN", message);

export const notFound = (message = "مورد یافت نشد.") =>
  new HttpError(404, "NOT_FOUND", message);

export const conflict = (code: string, message: string, extra?: Record<string, unknown>) =>
  new HttpError(409, code, message, extra);
