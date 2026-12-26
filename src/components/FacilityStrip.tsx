import { Building2, FileCheck2, MapPin } from "lucide-react";
import { BRAND } from "../data/siteData";
import { Reveal } from "./Reveal";

export function FacilityStrip() {
  return (
    <section
      aria-labelledby="facility-heading"
      className="border-b border-rule bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Real factory photography space */}
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-rule bg-ivory p-3">
              {/*
                REPLACEABLE PHOTO SLOT:
                Swap `/images/manufacturing-facility.jpg` with Induraj Food Products'
                real Hingoli factory photograph when available.
              */}
              <div className="relative overflow-hidden bg-parchment">
                <img
                  src="/images/manufacturing-facility.jpg"
                  alt="Clean, stainless-steel spice processing facility with sealed bulk 20 kg spice sacks stacked on export pallets"
                  loading="lazy"
                  className="aspect-video w-full object-cover object-center"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-espresso-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-espresso">
                  <Building2
                    className="h-3.5 w-3.5 text-forest"
                    aria-hidden="true"
                  />
                  Hingoli Processing Facility, Maharashtra
                </span>
                <span>
                  Clean bulk processing &amp; sealed 20 kg export packing
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Compliance & Verified GSTN plaque */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm font-medium text-saffron-ink">
              Manufacturing &amp; Business Compliance
            </p>
            <h2
              id="facility-heading"
              className="mt-2.5 text-3xl font-semibold leading-[1.1] text-espresso sm:text-4xl"
            >
              Built for transparent, reliable B2B partnerships.
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-espresso-muted">
              Our manufacturing unit in Hingoli, Maharashtra is structured for
              hygienic spice processing, clean bulk packaging, and seamless
              dispatch for domestic distributors and export buyers.
            </p>

            {/* Verified GSTN Credential Plaque */}
            <div className="mt-7 rounded-sm border border-forest/25 bg-ivory p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest text-saffron-bright">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-forest">
                    Verified Business Registration
                  </p>
                  <p className="mt-1 font-sans text-xl font-bold tracking-wide text-espresso sm:text-2xl">
                    GSTN: {BRAND.gstn}
                  </p>
                  <p className="mt-1 text-xs text-espresso-muted">
                    Registered under Goods &amp; Services Tax, Government of
                    India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 text-sm text-espresso-muted">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-saffron-ink"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-espresso">
                  Factory:
                </strong>{" "}
                {BRAND.factoryAddress}
              </span>
            </div>

            {/*
              OPTIONAL FUTURE COMPLIANCE SLOTS:
              Add verified FSSAI license number, IEC (Import Export Code),
              APEDA / Spices Board registration, or ISO/HACCP certificates
              here strictly once supplied by Induraj Food Products.
            */}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
