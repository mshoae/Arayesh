/**
 * اسکریپت تنظیم Webhook برای ربات بله.
 * 
 * برای استفاده:
 * 1. سرور خود را با ngrok یا سرویس مشابه به اینترنت متصل کنید:
 *    ngrok http 3000
 * 2. آدرس HTTPS تولید شده را کپی کنید (مثلاً https://abc123.ngrok.io).
 * 3. این اسکریپت را اجرا کنید:
 *    node scripts/set-bale-webhook.js https://abc123.ngrok.io
 */

const token = process.env.BALE_API_TOKEN || "1520973168:7hoh7hroewJL5mx2YB6sSvi1-uEH7MoFKdY";
const baseUrl = process.argv[2];

if (!baseUrl) {
  console.error("❌ لطفاً آدرس پایه سرور عمومی خود را وارد کنید.");
  console.error("   مثال: node scripts/set-bale-webhook.js https://abc123.ngrok.io");
  process.exit(1);
}

const webhookUrl = `${baseUrl.replace(/\/$/, "")}/api/bale/webhook`;

async function setWebhook() {
  console.log(`🚀 Setting webhook to: ${webhookUrl}`);
  
  const res = await fetch(`https://tapi.bale.ai/bot${token}/setWebhook`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: webhookUrl }),
  });

  const data = await res.json();
  
  if (data.ok) {
    console.log("✅ Webhook با موفقیت تنظیم شد!");
    console.log("   حالا وقتی کاربران به ربات پیام دهند، اطلاعاتشان ذخیره می‌شود.");
  } else {
    console.error("❌ خطا در تنظیم webhook:", data);
  }
}

setWebhook();