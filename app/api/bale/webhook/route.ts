import { NextRequest, NextResponse } from "next/server";
import { upsertBaleChatId } from "@/lib/bale/mapping";
import { env } from "@/lib/env";

/**
 * Webhook دریافت پیام‌های بله.
 * وقتی کاربری به ربات پیام می‌ده (مثلاً /start)، بله این endpoint را صدا می‌زند.
 * ما chat_id و شماره تلفن (اگر موجود باشد) را ذخیره می‌کنیم تا بعداً بتوانیم به او پیام بدهیم.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // بررسی امنیت ساده: اگر توکن تنظیم شده، چک کنیم (اختیاری)
    // در اینجا فرض می‌کنیم هر درخواستی از سمت بله معتبر است یا از طریق secret url محافظت می‌شود.

    const message = body.message;
    if (!message) {
      return NextResponse.json({ ok: true }); // پاسخ سریع به بله
    }

    const chatId = message.chat?.id;
    const contact = message.contact; // اگر کاربر شماره‌اش را_share_ کرده باشد
    const text = message.text;

    // در بله/تلگرام، وقتی کاربر Start می‌زند، معمولاً فقط chat_id داریم.
    // برای اینکه بفهمیم این chat_id مربوط به کدام شماره تلفن است، دو راه داریم:
    // 1. کاربر دکمه "ارسال شماره" را بزند (Contact Request).
    // 2. ما یک لینک یکتا به کاربر بدهیم که شامل شماره‌اش باشد (Deep Linking).
    
    // روش ساده‌تر برای الان: اگر کاربر شماره‌اش را فرستاد، ذخیره کن.
    if (contact && contact.phone_number && chatId) {
      // نرمال‌سازی شماره (حذف + و فاصله)
      let phone = contact.phone_number.replace(/\D/g, "");
      if (!phone.startsWith("98")) {
        phone = "98" + phone;
      }
      phone = "+" + phone;

      await upsertBaleChatId(phone, BigInt(chatId));
      console.log(`[bale-webhook] Mapping saved: ${phone} -> ${chatId}`);
      
      // پاسخ به کاربر
      await fetch(`${env.baleApiBase}/bot${env.baleApiToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "✅ شماره شما با موفقیت ثبت شد. حالا می‌توانید از سامانه نوبت‌دهی استفاده کنید.",
        }),
      });
    } 
    // اگر کاربر فقط /start زد، به او بگوییم شماره‌اش را بفرستد
    else if (text === "/start" && chatId) {
      await fetch(`${env.baleApiBase}/bot${env.baleApiToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "سلام! برای فعال‌سازی دریافت کد تأیید، لطفاً دکمه زیر را بزنید و شماره خود را ارسال کنید.",
          reply_markup: {
            keyboard: [
              [{ text: "📱 ارسال شماره موبایل", request_contact: true }]
            ],
            resize_keyboard: true,
            one_time_keyboard: true
          }
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[bale-webhook] Error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}