import { useState } from "react";
import { Check, Eye, Package } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PRODUCTS,
  type ProductId,
  type ProductInterest,
  type ProductItem,
} from "../data/siteData";
import { VegMark } from "./VegMark";
import { Reveal } from "./Reveal";

type FilterValue = "all" | ProductId;

interface ProductsProps {
  onSelectProductForQuote: (interest: Exclude<ProductInterest, "All">) => void;
  onInspectProduct: (product: ProductItem) => void;
}

const FILTER_OPTIONS: { value: FilterValue; label: string; dot?: string }[] = [
  { value: "all", label: "All Spices" },
  { value: "turmeric", label: "Turmeric", dot: "#D99B1E" },
  { value: "coriander", label: "Coriander", dot: "#164A2E" },
  { value: "chilli", label: "Chilli", dot: "#B8251E" },
  { value: "garam_masala", label: "Garam Masala", dot: "#6e3f26" },
];

export function Products({
  onSelectProductForQuote,
  onInspectProduct,
}: ProductsProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleProducts =
    filter === "all" ? PRODUCTS : PRODUCTS.filter((item) => item.id === filter);

  return (
    <section
      id="products"
      className="paper-grain border-b border-rule bg-ivory py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-forest">
              Flagship 20 kg Bulk Spice Range
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold leading-[1.1] text-espresso sm:text-4xl lg:text-[2.75rem]">
              Pure single-origin spices packed for commercial and export demand.
            </h2>
          </div>

          {/* Interactive filter pills */}
          <div
            role="group"
            aria-label="Filter spices by variety"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.value)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? "border-forest bg-forest text-white"
                      : "border-rule bg-white text-espresso hover:border-forest"
                  }`}
                >
                  {option.dot && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: active ? "#FBF7F0" : option.dot,
                      }}
                    />
                  )}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Alternating asymmetric editorial product rows */}
        <div className="mt-12 space-y-12 md:space-y-16">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product, index) => {
              const reverse = index % 2 === 1 && filter === "all";
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-sm border bg-white"
                  style={{ borderColor: product.theme.border }}
                >
                  {/* Subtle color-coded top edge echoing the 20 kg packaging */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: product.theme.accent }}
                  />

                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    {/* Photography pane */}
                    <div
                      className={`relative p-4 sm:p-6 lg:col-span-6 ${
                        reverse ? "lg:order-2" : "lg:order-1"
                      }`}
                      style={{ backgroundColor: product.theme.softBg }}
                    >
                      <div className="relative h-full min-h-65 overflow-hidden rounded-sm border border-black/5 bg-white">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        />
                        <div className="absolute top-3 left-3 rounded-sm bg-ivory/95 px-2.5 py-1.5 backdrop-blur-sm">
                          <VegMark compact />
                        </div>
                      </div>
                    </div>

                    {/* Product editorial copy & actions */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10 ${
                        reverse ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
                          <span
                            className="text-sm font-semibold"
                            style={{ color: product.theme.accentText }}
                          >
                            {product.localName}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-espresso-muted">
                            <Package
                              className="h-4 w-4 text-forest"
                              aria-hidden="true"
                            />
                            {product.packSize}
                          </span>
                        </div>

                        <h3 className="mt-5 text-3xl font-semibold text-espresso sm:text-4xl">
                          {product.name}
                        </h3>
                        <p
                          className="mt-1.5 font-serif text-xl italic"
                          style={{ color: product.theme.accentText }}
                        >
                          “{product.tagline}”
                        </p>

                        <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-espresso-muted">
                          {product.description}
                        </p>

                        <ul className="mt-6 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
                          {product.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm font-medium text-espresso"
                            >
                              <span
                                className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full"
                                style={{
                                  backgroundColor: product.theme.softBg,
                                  color: product.theme.accentText,
                                }}
                              >
                                <Check className="h-3 w-3" aria-hidden="true" />
                              </span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row">
                        <button
                          type="button"
                          onClick={() =>
                            onSelectProductForQuote(product.interestValue)
                          }
                          className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-sm px-6 py-3 text-sm font-semibold transition-opacity duration-200 hover:opacity-90"
                          style={{
                            backgroundColor: product.theme.buttonBg,
                            color: product.theme.buttonText,
                          }}
                        >
                          Request Sample / Quote
                        </button>
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-rule bg-white px-5 py-3 text-sm font-semibold text-espresso transition-colors duration-200 hover:border-forest hover:text-forest"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          Quick Specs
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
