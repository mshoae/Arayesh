/**
 * این فایل هنگام شروع سرور Next.js اجرا می‌شود.
 * ما از آن برای راه‌اندازی Poller بله استفاده می‌کنیم.
 */
export async function register() {
  // فقط در محیط Node.js اجرا شود (نه در Edge Runtime)
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { startBalePoller } = await import('@/lib/bale/poller');
    startBalePoller();
  }
}