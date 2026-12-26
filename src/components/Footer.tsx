import {
  BRAND,
  NAV_LINKS,
  PRODUCTS,
  type ProductInterest,
} from "../data/siteData";
import { BrandMark } from "./BrandMark";

interface FooterProps {
  onSelectProduct: (interest: Exclude<ProductInterest, "All">) => void;
}

export function Footer({ onSelectProduct }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-ivory/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandMark variant="light" size="md" showMotto />
            <p className="mt-5 font-serif text-xl italic text-saffron-bright">
              {BRAND.footerTrustLine}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8CEC3]">
              Export-grade Indian spices processed with strict hygiene standards
              in 20 kg bulk packs for domestic and international B2B trade.
            </p>
            <p className="mt-4 inline-block rounded-sm border border-saffron-bright/35 bg-[#2E231C] px-3 py-1.5 text-xs font-semibold tracking-wide text-saffron-bright">
              GSTN: {BRAND.gstn}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-sm font-semibold text-ivory">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CEC3]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-saffron-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ivory">
              Flagship 20 kg Spices
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CEC3]">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.interestValue)}
                    className="cursor-pointer text-left transition-colors hover:text-saffron-bright"
                  >
                    {product.name} ({product.localName})
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-ivory">
              Direct Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#D8CEC3]">
              <p>
                <a
                  href={BRAND.phoneHref}
                  className="font-medium text-ivory transition-colors hover:text-saffron-bright"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BRAND.emailHref}
                  className="transition-colors hover:text-saffron-bright"
                >
                  {BRAND.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[#C9BEB2]">
                <strong className="text-ivory">Office:</strong>{" "}
                {BRAND.officeAddress}
              </p>
              <p className="text-xs leading-relaxed text-[#C9BEB2]">
                <strong className="text-ivory">Factory:</strong>{" "}
                {BRAND.factoryAddress}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-xs text-[#C9BEB2] sm:flex-row sm:items-center">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p>Maharashtra, India — Pure Indian Spices in 20 kg Bulk Packs</p>
        </div>
      </div>
    </footer>
  );
}
