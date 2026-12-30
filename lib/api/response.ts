import { ZodError } from "zod";
import { HttpError } from "@/lib/api/http-error";

/** پاسخ خطای استاندارد API. */
export function apiError(
  status: number,
  code: string,
  message: string,
  extra?: Record<string, unknown>,
) {
  return Response.json({ error: { code, message, ...extra } }, { status });
}

/** تبدیل خطای اعتبارسنجی zod به پاسخ HTTP مناسب. */
export function validationError(error: ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return apiError(422, "VALIDATION_ERROR", "اطلاعات واردشده معتبر نیست.", { fieldErrors });
}

/**
 * پوشش استاندارد خطاها در Route Handlerها.
 * هر route فقط `try/catch` می‌زند و این تابع را صدا می‌کند؛
 * دیگر هیچ‌جا منطق ساخت پاسخ خطا تکرار نمی‌شود.
 */
export function handleRouteError(error: unknown) {
  if (error instanceof ZodError) return validationError(error);
  if (error instanceof HttpError) return apiError(error.status, error.code, error.message, error.extra);
  console.error("[api] خطای پیش‌بینی‌نشده:", error);
  return apiError(500, "INTERNAL_ERROR", "خطایی در سرور رخ داد. لطفاً دوباره تلاش کنید.");
}
