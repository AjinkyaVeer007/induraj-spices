import {
  Globe2,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { BRAND, QUALITY_PILLARS } from "../data/siteData";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  shield: ShieldCheck,
  sprout: Sprout,
  sparkles: Sparkles,
  package: PackageCheck,
  globe: Globe2,
};

export function QualityPillars() {
  return (
    <section
      id="quality"
      className="relative overflow-hidden bg-forest py-20 text-ivory md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-ivory/20 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-saffron-bright">
              Why Choose Induraj
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold leading-[1.1] text-ivory sm:text-4xl lg:text-[2.75rem]">
              Quality, hygiene, and sourcing discipline at every step.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E3ECE6] sm:text-base">
            Every 20 kg bulk pack carries our commitment to natural color,
            uncompromised aroma, and dependable B2B fulfillment.
          </p>
        </Reveal>

        {/* Clean ruled 5-pillar grid — structural hairline dividers instead of noisy cards */}
        <div className="mt-2 grid grid-cols-1 divide-y divide-ivory/20 md:grid-cols-2 md:divide-y-0 lg:grid-cols-3">
          {QUALITY_PILLARS.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.icon];
            const isTopRowDesktop = index < 3;
            const isRightColDesktop = index === 2;
            const isLeftColDesktop = index === 0 || index === 3;
            return (
              <Reveal
                key={pillar.title}
                delay={index * 0.04}
                className={`flex flex-col justify-between border-ivory/20 py-9 md:border-b ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                } ${isLeftColDesktop ? "lg:pl-0 lg:pr-8" : "lg:px-8"} ${
                  !isRightColDesktop ? "lg:border-r" : "lg:border-r-0 lg:pr-0"
                } ${isTopRowDesktop ? "lg:border-b" : "lg:border-b-0"}`}
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-saffron-bright/50 bg-forest-deep text-saffron-bright">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-sm leading-[1.68] text-[#DCE7E0] sm:text-[0.95rem]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}

          {/* Sixth slot closes the 3x2 grid gracefully with the brand crest statement */}
          <Reveal
            delay={0.22}
            className="flex flex-col justify-between border-ivory/20 py-9 md:pl-8 lg:px-8 lg:pr-0"
          >
            <div className="flex h-full flex-col justify-center rounded-sm border border-saffron-bright/35 bg-forest-deep p-6">
              <p className="font-serif text-2xl font-medium italic text-saffron-bright">
                “{BRAND.crestMotto}”
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E3ECE6]">
                Direct manufacturer pricing and consistent batch quality for
                wholesalers, food processors, and export partners.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex w-fit items-center justify-center rounded-sm bg-saffron px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-saffron-bright"
              >
                Request Trade Pricing
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
