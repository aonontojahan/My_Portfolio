export default function BrandLogo({
  variant = "navbar",
}: {
  variant?: "navbar" | "footer";
}) {
  const isFooter = variant === "footer";

  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex items-end gap-[3px]">
        <span className="flex h-10 w-9 items-center justify-center rounded bg-[#1e293b] font-heading text-lg font-bold text-white">
          A
        </span>
        <span className="flex h-11 w-9 items-center justify-center rounded bg-[#0f172a] font-heading text-lg font-bold text-[#2ee89e]">
          J
        </span>
      </span>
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
