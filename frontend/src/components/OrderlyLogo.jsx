export function OrderlyMark({ className = "h-10 w-10", iconClassName = "h-6 w-6" }) {
  return (
    <div
      className={`${className} rounded-2xl bg-[#F97316] flex items-center justify-center text-white shadow-sm shadow-orange-500/25 shrink-0`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={iconClassName}
      >
        <path
          d="M15 39C15 29.6 22.6 22 32 22C41.4 22 49 29.6 49 39H15Z"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="17" r="3" fill="currentColor" />
        <path
          d="M11 45H53"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M25.5 33.5L30 37.5L39 28.5"
          stroke="#FFF7ED"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function OrderlyLogo({
  size = "md",
  showTagline = false,
  subtitle = null,
}) {
  const sizes = {
    sm: { box: "h-8 w-8", icon: "h-5 w-5", title: "text-sm", sub: "text-[10px]" },
    md: { box: "h-10 w-10", icon: "h-6 w-6", title: "text-base", sub: "text-[11px]" },
    lg: { box: "h-12 w-12", icon: "h-7 w-7", title: "text-2xl", sub: "text-xs" },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div className="inline-flex items-center gap-3">
      <OrderlyMark className={s.box} iconClassName={s.icon} />
      <div className="text-left min-w-0">
        <div
          className={`${s.title} font-extrabold tracking-tight text-[#1F2937] dark:text-white leading-none`}
        >
          Order<span className="text-[#F97316]">ly</span>
        </div>
        {(showTagline || subtitle) && (
          <div className={`${s.sub} font-medium text-[#6B7280] dark:text-slate-400 mt-1 truncate`}>
            {subtitle || "Digital Ordering & Canteen Management Platform"}
          </div>
        )}
      </div>
    </div>
  );
}
