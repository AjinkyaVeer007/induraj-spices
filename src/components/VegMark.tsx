interface VegMarkProps {
  label?: string;
  compact?: boolean;
  tone?: "light" | "dark";
}

/**
 * Standard Indian vegetarian square-and-dot indicator symbol.
 */
export function VegMark({
  label = "100% Vegetarian",
  compact = false,
  tone = "light",
}: VegMarkProps) {
  const isDark = tone === "dark";

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap ${
        compact ? "text-xs" : "text-sm"
      } font-medium ${isDark ? "text-ivory" : "text-forest"}`}
    >
      <span
        aria-hidden="true"
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border-[1.5px] ${
          isDark ? "border-[#73C991] bg-forest-deep" : "border-forest bg-white"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            isDark ? "bg-[#73C991]" : "bg-forest"
          }`}
        />
      </span>
      <span>{label}</span>
    </span>
  );
}
