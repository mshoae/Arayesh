import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
