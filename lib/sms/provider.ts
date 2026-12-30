import { env } from "@/lib/env";
import { getBaleChatId } from "@/lib/bale/mapping";

/**
 * لایهٔ ارسال پیامک / پیام بله.
 *
 * دو کانال داریم:
 *  - `sms`  → پیامک متنی به شمارهٔ تلفن (کاوه‌نگار، ملی‌پیامک، سرویس سفارشی، mock)
 *  - `bale` → ارسال به پیام‌رسان «بله» (Bot API سازگار با Telegram) با همان شماره
 *
 * برای افزودن سرویس جدید کافی است کلاس جدیدی بنویسید و در `createSmsProvider`
 * ثبتش کنید؛ بقیهٔ اپلیکیشن تغییری نمی‌کند.
 */
export type SmsChannel = "sms" | "bale";

export interface SmsProvider {
  readonly name: string;
  readonly channel: SmsChannel;
  send(input: { to: string; text: string }): Promise<{ ok: true; providerId?: string }>;
}

/** ارائه‌دهندهٔ نمایشی: پیام را در کنسول سرور چاپ می‌کند. برای توسعه و دمو. */
class MockSmsProvider implements SmsProvider {
  readonly name = "mock";
  readonly channel: SmsChannel;

  constructor(channel: SmsChannel = "sms") {
    this.channel = channel;
  }

  async send({ to, text }: { to: string; text: string }) {
    console.info(`[sms:mock:${this.channel}] به ${to} → ${text}`);
    return { ok: true as const, providerId: "mock" };
  }
}

/** کاوه‌نگار — پیامک تأییدشده. */
class KavenegarSmsProvider implements SmsProvider {
  readonly name = "kavenegar";
  readonly channel = "sms" as const;

  constructor(
    private readonly apiKey: string,
    private readonly senderLine: string,
  ) {}

  async send({ to, text }: { to: string; text: string }) {
    const url = `https://api.kavenegar.com/v1/${this.apiKey}/sms/send.json`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ receptor: to.replace(/^\+98/, "0"), sender: this.senderLine, message: text }),
    });
    if (!response.ok) {
      throw new Error(`کاوه‌نگار: خطای ${response.status}`);
    }
    const body = (await response.json()) as { return?: { status: number; message: string } };
    if (body.return?.status !== 200) {
      throw new Error(`کاوه‌نگار: ${body.return?.message ?? "خطای نامشخص"}`);
    }
    return { ok: true as const, providerId: body.return.message };
  }
}

/** ملی‌پیامک (melipayamak) — endpoint عمومی REST. */
class MelipayamakSmsProvider implements SmsProvider {
  readonly name = "melipayamak";
  readonly channel = "sms" as const;

  constructor(
    private readonly apiKey: string,
    private readonly senderLine: string,
  ) {}

  async send({ to, text }: { to: string; text: string }) {
    const url = `https://rest.payamak-panel.com/api/SendSMS/SendSMS`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        username: this.apiKey,
        password: this.apiKey,
        to: to.replace(/^\+98/, "0"),
        from: this.senderLine,
        text,
        isFlash: false,
      }),
    });
    if (!response.ok) throw new Error(`ملی‌پیامک: خطای ${response.status}`);
    const body = (await response.json()) as { value?: boolean; retmessage?: string };
    if (body.value !== true) throw new Error(`ملی‌پیامک: ${body.retmessage ?? "خطا"}`);
    return { ok: true as const };
  }
}

/** ارائه‌دهندهٔ سفارشی؛ آدرس endpoint را مستقیم در env قرار می‌دهید. */
class CustomSmsProvider implements SmsProvider {
  readonly name = "custom";
  readonly channel = "sms" as const;

  constructor(private readonly endpoint: string) {}

  async send({ to, text }: { to: string; text: string }) {
    const response = await fetch(this.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(env.smsApiKey ? { Authorization: `Bearer ${env.smsApiKey}` } : {}),
      },
      body: JSON.stringify({ to, text, from: env.smsSenderLine }),
    });
    if (!response.ok) throw new Error(`سرویس پیامک: خطای ${response.status}`);
    return { ok: true as const };
  }
}

/**
 * بله — پیام‌رسان داخلی با Bot API سازگار با Telegram.
 * ارسال به کاربر با `chat_id` (شمارهٔ تلفن یا شناسهٔ چت) انجام می‌شود؛
 * توکن ربات از `BALE_API_TOKEN` و آدرس پایه از `BALE_API_BASE` خوانده می‌شود.
 */
class BaleBotSmsProvider implements SmsProvider {
  readonly name = "bale";
  readonly channel = "bale" as const;

  constructor(
    private readonly apiToken: string,
    private readonly baseUrl: string,
  ) {}

  async send({ to, text }: { to: string; text: string }) {
    // ابتدا سعی می‌کنیم chat_id عددی را از دیتابیس پیدا کنیم
    // چون API بله با شماره تلفن کار نمی‌کند و نیاز به chat_id داخلی دارد.
    const chatId = await getBaleChatId(to);
    console.log(`[bale-provider] Looking up chatId for ${to}: found ${chatId}`);
    
    if (!chatId) {
      // اگر نگاشت پیدا نشد، نمی‌توانیم پیام بدهیم.
      // در محیط واقعی باید کاربر را هدایت کنیم که اول ربات را استارت کند
      // و سیستم chat_id او را ذخیره کند.
      throw new Error("بله: شناسه چت یافت نشد. لطفاً ابتدا در بله به ربات پیام دهید تا ارتباط برقرار شود.");
    }

    const url = `${this.baseUrl}/bot${this.apiToken}/sendMessage`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ chat_id: chatId.toString(), text }),
    });
    if (!response.ok) {
      throw new Error(`بله: خطای HTTP ${response.status}`);
    }
    const body = (await response.json().catch(() => null)) as
      | { ok?: boolean; result?: { message_id?: number }; description?: string }
      | null;
    if (body && body.ok === false) {
      const desc = body.description ?? "ارسال ناموفق بود";
      if (desc.includes("no such group or user") || desc.includes("chat not found")) {
        throw new Error("بله: کاربر هنوز ربات را استارت نکرده است. لطفاً ابتدا در بله به ربات پیام دهید.");
      }
      throw new Error(`بله: ${desc}`);
    }
    return { ok: true as const, providerId: body?.result?.message_id ? String(body.result.message_id) : undefined };
  }
}

/** ساخت ارائه‌دهندهٔ فعال برای کانال درخواستی. */
export function createSmsProvider(channel: SmsChannel = "sms"): SmsProvider {
  if (channel === "bale") {
    if (env.baleApiToken) {
      return new BaleBotSmsProvider(env.baleApiToken, env.baleApiBase);
    }
    // بدون توکن: در توسعه پیام mock می‌شود؛ در production این حالت را route رد می‌کند.
    return new MockSmsProvider("bale");
  }

  switch (env.smsProvider) {
    case "kavenegar":
      if (!env.smsApiKey) return new MockSmsProvider("sms");
      return new KavenegarSmsProvider(env.smsApiKey, env.smsSenderLine);
    case "melipayamak":
      if (!env.smsApiKey) return new MockSmsProvider("sms");
      return new MelipayamakSmsProvider(env.smsApiKey, env.smsSenderLine);
    case "custom": {
      const endpoint = process.env.SMS_ENDPOINT ?? "";
      if (!endpoint) return new MockSmsProvider("sms");
      return new CustomSmsProvider(endpoint);
    }
    case "mock":
    default:
      return new MockSmsProvider("sms");
  }
}
