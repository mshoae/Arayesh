import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // تنظیمات برای دیپلوی روی GitHub Pages
  output: "export",
  images: {
    unoptimized: true, // GitHub Pages از Image Optimization پشتیبانی نمی‌کنه
  },
  // مسیر پایه برای GitHub Pages (اسم ریپو)
  basePath: process.env.NODE_ENV === "production" ? "/Arayesh" : "",
  assetPrefix: process.env.NODE_ENV === "production" ? "/Arayesh/" : "",
  async redirects() {
    // سامانهٔ قدیمی بر پایهٔ «اسلات زمانی» با صف نوبت حضوری جایگزین شد.
    // این مسیرها نگه داشته می‌شوند تا لینک‌های موجود و QRهای چاپ‌شده نشکنند.
    return [
      { source: "/booking", destination: "/queue", permanent: false },
      { source: "/booking/:path*", destination: "/queue", permanent: false },
    ];
  },
};

export default nextConfig;
