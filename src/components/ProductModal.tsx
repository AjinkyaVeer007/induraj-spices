import { useEffect, useRef } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BRAND,
  type ProductInterest,
  type ProductItem,
} from "../data/siteData";
import { VegMark } from "./VegMark";

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (productInterest: Exclude<ProductInterest, "All">) => void;
}

export function ProductModal({
  product,
  onClose,
  onRequestQuote,
}: ProductModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close control once modal mounts
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus?.();
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-espresso/70 backdrop-blur-[2px]"
          />

          {/* Modal dialog sheet */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-rule bg-ivory shadow-2xl"
          >
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: product.theme.accent }}
            />

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-rule pb-5">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-3">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: product.theme.accentText }}
                    >
                      {product.localName} — Quick Specification Sheet
                    </span>
                    <VegMark compact />
                  </div>
                  <h2
                    id="product-modal-title"
                    className="text-3xl font-semibold text-espresso sm:text-4xl"
                  >
                    {product.name}
                  </h2>
                  <p
                    className="mt-1 font-serif text-lg italic"
                    style={{ color: product.theme.accentText }}
                  >
                    “{product.tagline}”
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close specification modal"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-rule bg-white text-espresso transition-colors hover:border-forest hover:text-forest"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="overflow-hidden rounded-sm border border-rule bg-white">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-espresso-muted">
                    {product.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-espresso"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: product.theme.accentText }}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-7">
                  <h3 className="text-xl font-semibold text-espresso">
                    Pack &amp; Product Details
                  </h3>
                  <dl className="mt-3 divide-y divide-rule border-y border-rule">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3"
                      >
                        <dt className="text-xs font-semibold text-espresso-muted sm:col-span-5">
                          {spec.label}
                        </dt>
                        <dd className="text-sm font-medium text-espresso sm:col-span-7">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 rounded-sm border border-rule bg-white p-4">
                    <p className="text-xs font-semibold text-espresso">
                      Trade &amp; Culinary Applications
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-espresso-muted">
                      {product.culinaryUses}
                    </p>
                  </div>

                  {/*
                    Optional future slot: Verified lab test / certificate parameters
                    (e.g., curcumin %, ASTA color, moisture %, volatile oil %)
                    can be added here once provided by Induraj Food Products.
                  */}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestQuote(product.interestValue);
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold transition-colors"
                      style={{
                        backgroundColor: product.theme.buttonBg,
                        color: product.theme.buttonText,
                      }}
                    >
                      Request Sample / Quote
                    </button>
                    <a
                      href={`${BRAND.whatsappHref}?text=${encodeURIComponent(
                        `Hello Induraj Food Products, I would like bulk pricing and specifications for ${product.name} (20 kg export pack).`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-forest bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest-soft"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
