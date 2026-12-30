import { z } from "zod";
import { normalizePhone } from "@/lib/phone";
import { TICKET_STATUSES } from "@/lib/domain/tickets";

/** شمارهٔ موبایل ایران — خروجی همیشه به شکل نرمال‌شدهٔ ‎+98…`` است. */
export const phoneSchema = z
  .string()
  .trim()
  .min(10, "شمارهٔ موبایل را کامل وارد کنید.")
  .refine((value) => normalizePhone(value) !== null, "شمارهٔ موبایل معتبر نیست.")
  .transform((value) => normalizePhone(value) as string);

export const fullNameSchema = z
  .string()
  .trim()
  .min(3, "نام و نام خانوادگی را کامل وارد کنید.")
  .max(80, "نام و نام خانوادگی خیلی طولانی است.");

export const otpRequestSchema = z.object({
  phone: phoneSchema,
  channel: z.enum(["sms", "bale"]).default("sms"),
});

export const otpVerifySchema = z.object({
  phone: phoneSchema,
  code: z.string().trim().regex(/^\d{6}$/, "کد تأیید باید ۶ رقم باشد."),
});

/** مرحلهٔ دوم ورود مهمان: شماره تأیید شده، فقط نام را می‌گیریم. */
export const profileSetupSchema = z.object({
  profileToken: z.string().min(10, "لایهٔ احراز هویت نامعتبر است. دوباره کد بگیرید."),
  fullName: fullNameSchema,
});

export const passwordLoginSchema = z.object({
  username: z.string().trim().min(3, "نام کاربری را وارد کنید."),
  password: z.string().min(6, "رمز عبور حداقل ۶ کاراکتر است."),
});

export const createTicketSchema = z.object({
  stationId: z.string().min(1, "صندلی را انتخاب کنید."),
  note: z.string().trim().max(200, "توضیح خیلی طولانی است.").optional(),
});

export const stationCreateSchema = z.object({
  name: z.string().trim().min(1, "نام صندلی را وارد کنید.").max(50),
});

export const stationUpdateSchema = z
  .object({
    name: z.string().trim().min(1).max(50).optional(),
    isActive: z.boolean().optional(),
  })
  .refine((value) => value.name !== undefined || value.isActive !== undefined, {
    message: "چیزی برای تغییر وارد نشده است.",
  });

export const ticketStatusSchema = z.object({
  status: z.enum(TICKET_STATUSES),
});

export const advanceQueueSchema = z.object({
  stationId: z.string().min(1, "صندلی را انتخاب کنید."),
});
