export function Logo({
  variant = "dark",
  compact = false,
  className = "",
}: {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}) {
  const ring = variant === "light" ? "#8FCBD0" : "#2F8C92";
  const leaf = variant === "light" ? "#F6F3ED" : "#0B0F0E";
  const word = variant === "light" ? "#F6F3ED" : "#0B0F0E";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 64 68"
        role="img"
        aria-label="Ornate Designs monogram"
        className={compact ? "h-8 w-8" : "h-10 w-10 sm:h-11 sm:w-11"}
      >
        <path
          d="M43.5 20.5C40.6 27.2 34.8 31.4 28.2 32.4"
          fill="none"
          stroke={leaf}
          strokeWidth="2"
          opacity="0.35"
        />
        <circle cx="31" cy="42" r="17.5" fill="none" stroke={ring} strokeWidth="8.5" />
        <path
          d="M31.4 31.6C34.2 19.6 44.6 9.6 58.4 6.6c1.4-0.3 2.3 0.5 2 1.9-3 13.6-13.2 23.9-25.4 26.2-1.7 0.3-3.2-0.4-3.6-3.1Z"
          fill={leaf}
        />
        <path
          d="M34.8 31.4C41.4 24.4 48.6 18.8 56.8 15.4"
          fill="none"
          stroke={variant === "light" ? "#2F8C92" : "#F6F3ED"}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className="text-[0.92rem] font-normal tracking-[0.34em] sm:text-[1rem]"
            style={{ color: word }}
          >
            ORNATE
          </span>
          <span className="mt-1 text-[0.5rem] tracking-[0.46em] opacity-70" style={{ color: word }}>
            DESIGNS
          </span>
        </span>
      )}
    </span>
  );
}

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 68" aria-hidden="true" className={className}>
      <circle cx="31" cy="42" r="17.5" fill="none" stroke="#8FCBD0" strokeWidth="8.5" />
      <path
        d="M31.4 31.6C34.2 19.6 44.6 9.6 58.4 6.6c1.4-0.3 2.3 0.5 2 1.9-3 13.6-13.2 23.9-25.4 26.2-1.7 0.3-3.2-0.4-3.6-3.1Z"
        fill="#F6F3ED"
      />
    </svg>
  );
}
