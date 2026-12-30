export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 520"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-labelledby="hero-art-title"
      className={className}
    >
      <title id="hero-art-title">تصویرسازی انتزاعی از موج‌های مو روی زمینه‌ای گرم</title>
      <defs>
        <linearGradient id="hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4e3cc" />
          <stop offset="0.52" stopColor="#e0b992" />
          <stop offset="1" stopColor="#b26a43" />
        </linearGradient>
        <linearGradient id="hero-ribbon" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#10211c" />
          <stop offset="0.55" stopColor="#1d3a31" />
          <stop offset="1" stopColor="#2f5749" />
        </linearGradient>
        <linearGradient id="hero-ribbon-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c16a3e" />
          <stop offset="1" stopColor="#7f3417" />
        </linearGradient>
        <radialGradient id="hero-glow" cx="0.22" cy="0.16" r="0.6">
          <stop offset="0" stopColor="#fff7e9" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff7e9" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="440" height="520" fill="url(#hero-bg)" />
      <rect width="440" height="520" fill="url(#hero-glow)" />

      <g fill="none" stroke="#fff8ec">
        <circle cx="96" cy="108" r="66" strokeOpacity="0.38" strokeWidth="1.4" />
        <circle cx="96" cy="108" r="46" strokeOpacity="0.28" strokeWidth="1.2" />
        <circle cx="96" cy="108" r="24" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M350 76c26 10 44 26 58 48" strokeOpacity="0.32" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M372 56c18 7 32 18 42 34" strokeOpacity="0.24" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M84 132c-36 76-12 138 42 190 52 50 54 112 8 176"
          stroke="#8d3f1f"
          strokeWidth="38"
          strokeOpacity="0.85"
        />
        <path
          d="M322 38c74 68 82 140 14 200-68 60-72 140 2 206 26 24 34 50 24 84"
          stroke="url(#hero-ribbon)"
          strokeWidth="62"
        />
        <path
          d="M262 34c68 72 70 132 4 190-68 60-72 142 4 210 24 22 32 46 26 76"
          stroke="url(#hero-ribbon)"
          strokeWidth="28"
          strokeOpacity="0.92"
        />
        <path
          d="M366 58c58 66 50 136-10 186-72 60-86 128-18 186"
          stroke="url(#hero-ribbon-warm)"
          strokeWidth="14"
        />
        <path
          d="M292 34c72 70 78 138 12 196"
          stroke="#f0d5ad"
          strokeWidth="4"
          strokeOpacity="0.9"
        />
        <path
          d="M118 188c-8 44 12 76 44 106 40 38 44 86 14 132"
          stroke="#f0d5ad"
          strokeWidth="3.5"
          strokeOpacity="0.75"
        />
        <path
          d="M56 320c22 10 42 12 62 6M70 362c20 8 38 8 54 2"
          stroke="#13251f"
          strokeOpacity="0.35"
          strokeWidth="3"
        />
      </g>

      <g fill="#fff6e7">
        <path d="m352 214 4.2 11.3 11.3 4.2-11.3 4.2-4.2 11.3-4.2-11.3-11.3-4.2 11.3-4.2L352 214Z" opacity="0.85" />
        <path d="m322 258 2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4 2.4-6.4Z" opacity="0.65" />
      </g>
    </svg>
  );
}
