import { prisma } from "@/lib/db";

/**
 * ذخیره یا به‌روزرسانی نگاشت شماره تلفن به chat_id بله.
 */
export async function upsertBaleChatId(phone: string, chatId: bigint): Promise<void> {
  await prisma.baleChatMapping.upsert({
    where: { phone },
    update: { chatId },
    create: { phone, chatId },
  });
}

/**
 * دریافت chat_id بله برای یک شماره تلفن.
 * اگر یافت نشود، null برمی‌گرداند.
 */
export async function getBaleChatId(phone: string): Promise<bigint | null> {
  const record = await prisma.baleChatMapping.findUnique({
    where: { phone },
  });
  return record?.chatId ?? null;
}