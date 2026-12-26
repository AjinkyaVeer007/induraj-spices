import { motion } from "framer-motion";
import { PackageCheck, ShieldCheck } from "lucide-react";
import { BRAND } from "../data/siteData";
import { VegMark } from "./VegMark";

interface HeroProps {
  onRequestQuote: () => void;
}

const BAG_STRIP = [
  {
    name: "Turmeric Powder",
    note: "20 kg Export Pack",
    color: "#D99B1E",
    text: "#8A5C04",
  },
  {
    name: "Coriander Powder",
    note: "20 kg Export Pack",
    color: "#164A2E",
    text: "#164A2E",
  },
  {
    name: "Chilli Powder",
    note: "20 kg Export Pack",
    color: "#B8251E",
    text: "#941C16",
  },
  {
    name: "Garam Masala",
    note: "20 kg Export Pack",
    color: "#B8251E",
    text: "#941C16",
  },
];

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section
      id="home"
      className="paper-grain relative overflow-hidden border-b border-rule bg-ivory"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial left column */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule pb-4 text-sm text-espresso-muted">
              <span className="font-medium text-forest">
                Indian Spices Manufacturer
              </span>
              <span
                aria-hidden="true"
                className="hidden text-[#C7B8A3] sm:inline"
              >
                /
              </span>
              <span>Export Quality &amp; Bulk Supply</span>
              <span
                aria-hidden="true"
                className="hidden text-[#C7B8A3] sm:inline"
              >
                /
              </span>
              <VegMark compact />
            </div>

            <h1 className="max-w-[16ch] text-4xl font-semibold leading-[1.03] tracking-[-0.015em] text-espresso sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              {BRAND.heroTagline}
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-espresso-muted sm:text-lg">
              Export-grade Turmeric, Coriander, and Chilli powders processed
              under strict hygiene and modern food safety standards for domestic
              wholesalers, food processors, and international B2B markets.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-sm bg-forest px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-forest-deep"
              >
                Explore Our Spices
              </a>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-forest bg-transparent px-7 py-3.5 text-sm font-semibold text-forest transition-colors duration-200 hover:bg-forest-soft"
              >
                Get Wholesale Pricing
              </button>
            </div>

            {/* Quiet trade metadata ledger */}
            <dl className="mt-12 grid max-w-xl grid-cols-1 gap-5 border-t border-rule pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <PackageCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-saffron-ink"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-espresso">
                    Standard Bulk Format
                  </dt>
                  <dd className="mt-0.5 text-sm text-espresso-muted">
                    20 kg net weight sealed export packs
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold text-espresso">
                    Verified GST Registration
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-espresso-muted">
                    GSTN: {BRAND.gstn}
                  </dd>
                </div>
              </div>
            </dl>
          </motion.div>

          {/* Right studio centerpiece: 20 kg bulk spice bags showcase */}
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-sm border border-rule bg-white p-3 sm:p-4">
              <div className="relative aspect-4/5 w-full overflow-hidden bg-parchment">
                <img
                  src="/images/hero-spices-trio.jpg"
                  alt="Three 20 kg export-grade bulk spice packs with bowls of pure golden turmeric powder, aromatic coriander powder, and vibrant crimson chilli powder"
                  className="h-full w-full object-cover object-center"
                />

                {/* Top corner dietary mark badge on the showcase frame */}
                <div className="absolute top-3 right-3 rounded-sm border border-rule bg-ivory/95 px-2.5 py-1.5 backdrop-blur-sm">
                  <VegMark compact label="100% Veg" />
                </div>

                {/* Bottom subtle caption strip representing the three flagship 20 kg lines */}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/88 via-espresso/55 to-transparent px-4 pt-12 pb-4 text-ivory">
                  <p className="font-serif text-lg font-medium leading-snug">
                    Flagship 20 kg Bulk Range
                  </p>
                  <p className="mt-0.5 text-xs text-parchment">
                    Pure spices processed for aroma retention and transit
                    stability
                  </p>
                </div>
              </div>

              {/* Color-coded trio ledger strip below image */}
              <div className="mt-3 grid grid-cols-4 divide-x divide-rule border-t border-rule pt-3">
                {BAG_STRIP.map((item) => (
                  <div
                    key={item.name}
                    className="px-2 text-center first:pl-0 last:pr-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-1.5 block h-1 w-8 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <p
                      className="text-xs font-semibold leading-tight"
                      style={{ color: item.text }}
                    >
                      {item.name.replace(" Powder", "")}
                    </p>
                    <p className="mt-0.5 text-[11px] text-espresso-muted">
                      200g Pack
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
