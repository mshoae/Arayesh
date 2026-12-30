import { env } from "@/lib/env";
import { upsertBaleChatId } from "@/lib/bale/mapping";

let isPolling = false;
let lastUpdateId = 0;

/**
 * شروع دریافت خودکار پیام‌های بله (Long Polling).
 * این تابع در پس‌زمینه اجرا می‌شود و نیازی به webhook عمومی ندارد.
 */
export function startBalePoller() {
  if (isPolling || !env.baleApiToken) {
    return;
  }
  
  isPolling = true;
  console.log("[bale-poller] 🚀 Starting Bale message poller...");
  
  // اجرای حلقه پولینگ
  poll();
}

async function poll() {
  while (isPolling) {
    try {
      const url = `${env.baleApiBase}/bot${env.baleApiToken}/getUpdates?offset=${lastUpdateId + 1}&timeout=30`;
      
      // استفاده از fetch با timeout طولانی (Long Polling)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 35000); // 35 seconds
      
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        console.error(`[bale-poller] HTTP Error: ${response.status}`);
        await new Promise(r => setTimeout(r, 5000)); // صبر قبل از تلاش مجدد
        continue;
      }
      
      const data = await response.json();
      
      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          lastUpdateId = Math.max(lastUpdateId, update.update_id);
          
          const message = update.message;
          if (!message) continue;
          
          const chatId = message.chat?.id;
          const contact = message.contact;
          const text = message.text;
          
          // اگر کاربر شماره‌اش را فرستاد
          if (contact && contact.phone_number && chatId) {
            let phone = contact.phone_number.replace(/\D/g, "");
            if (!phone.startsWith("98")) phone = "98" + phone;
            phone = "+" + phone;
            
            await upsertBaleChatId(phone, BigInt(chatId));
            console.log(`[bale-poller] ✅ Mapping saved: ${phone} -> ${chatId}`);
            
            // پاسخ به کاربر
            await fetch(`${env.baleApiBase}/bot${env.baleApiToken}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                text: "✅ شماره شما با موفقیت ثبت شد! حالا می‌توانید از سامانه نوبت‌دهی استفاده کنید.",
              }),
            });
          } 
          // اگر کاربر فقط /start زد
          else if (text === "/start" && chatId) {
            await fetch(`${env.baleApiBase}/bot${env.baleApiToken}/sendMessage`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                text: "سلام! 👋\nبرای فعال‌سازی دریافت کد تأیید آرایشگاه، لطفاً دکمه زیر را بزنید و شماره خود را ارسال کنید.",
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
        }
      }
    } catch (error: any) {
      if (error.name !== 'AbortError') {
        console.error("[bale-poller] Error:", error.message);
      }
      // صبر کوتاه قبل از تلاش مجدد در صورت خطا
      await new Promise(r => setTimeout(r, 3000));
    }
  }
}