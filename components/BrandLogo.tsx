export default function BrandLogo({
  variant = "navbar",
}: {
  variant?: "navbar" | "footer";
}) {
  const isFooter = variant === "footer";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={isFooter ? 30 : 28}
        height={isFooter ? 30 : 28}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={`ajLogoGrad1-${variant}`}
            x1="4"
            y1="32"
            x2="28"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#4ef2c8" />
          </linearGradient>
          <linearGradient
            id={`ajLogoGrad2-${variant}`}
            x1="12"
            y1="10"
            x2="32"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4ef2c8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <path
          d="M18 4L5 31H11.5L18 17L24.5 31H31L18 4Z"
          fill={`url(#ajLogoGrad1-${variant})`}
        />
        <path
          d="M18 13L12.5 25H23.5L18 13Z"
          fill={`url(#ajLogoGrad2-${variant})`}
          opacity="0.85"
        />
      </svg>
      <span
        className={
          isFooter
            ? "font-heading text-lg font-bold uppercase tracking-[0.08em] text-[#4ef2c8]"
            : "font-heading text-lg font-bold tracking-tight text-white sm:text-xl"
        }
      >
        {isFooter ? (
          "AONONTO JAHAN"
        ) : (
          <>
            Aononto Jahan<span className="text-[#4ef2c8]">.</span>
          </>
        )}
      </span>
    </span>
  );
}
