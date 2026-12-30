export function BrandMark({
  tone = "light",
  className = "h-11 w-11",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const seal = tone === "light" ? "bg-pine text-sand" : "bg-sand text-pine";
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-[1.05rem] shadow-soft ${seal} ${className}`}
    >
      <span className="absolute -left-2 -top-2 h-7 w-7 rounded-full border border-current opacity-25" />
      <span className="absolute -bottom-3 -right-1 h-7 w-7 rounded-full bg-clay/70" />
      <span className="relative z-10 -mt-0.5 block text-[1.3rem] font-black leading-none">آ</span>
    </span>
  );
}
