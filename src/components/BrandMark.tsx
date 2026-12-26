import { BRAND } from "../data/siteData";

interface BrandMarkProps {
  variant?: "light" | "dark";
  showMotto?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandMark({
  variant = "dark",
  showMotto = false,
  size = "md",
}: BrandMarkProps) {
  const isLight = variant === "light";
  const titleSize =
    size === "sm"
      ? "text-lg leading-none"
      : size === "lg"
        ? "text-2xl sm:text-3xl leading-none"
        : "text-xl leading-none";

  return (
    <div className="inline-flex items-center gap-3">
      {/* Heritage Botanical Crest Emblem */}

      <img src="public/favicon.ico" alt="logo" className="h-12" />

      <div className="flex flex-col">
        <span
          className={`font-serif font-semibold tracking-tight ${titleSize} ${
            isLight ? "text-ivory" : "text-forest"
          }`}
        >
          {BRAND.name}
        </span>
        {showMotto ? (
          <span
            className={`mt-1 text-xs font-medium tracking-wide ${
              isLight ? "text-saffron-bright" : "text-saffron-ink"
            }`}
          >
            {BRAND.crestMotto}
          </span>
        ) : (
          <span
            className={`mt-1 text-[11px] font-medium ${
              isLight ? "text-saffron-bright" : "text-espresso-muted"
            }`}
          >
            {BRAND.crestMotto}
          </span>
        )}
      </div>
    </div>
  );
}
