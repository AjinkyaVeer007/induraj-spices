import { Compass, Target } from "lucide-react";
import { BRAND, COMPANY_COPY } from "../data/siteData";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-rule bg-white py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial overview */}
          <Reveal className="lg:col-span-6">
            <p className="text-sm font-medium text-saffron-ink">
              About Induraj Food Products
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] text-espresso sm:text-4xl lg:text-[2.75rem]">
              Grounded in purity, built for domestic and global trade.
            </h2>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-espresso-muted sm:text-[1.0625rem]">
              {COMPANY_COPY.overview}
            </p>

            {/* Heritage motto pull-quote */}
            <blockquote className="mt-8 border-l-2 border-saffron pl-5">
              <p className="font-serif text-2xl font-medium italic text-forest">
                “{BRAND.crestMotto}”
              </p>
              <footer className="mt-1 text-sm text-espresso-muted">
                Crest motto of {BRAND.name}, Maharashtra
              </footer>
            </blockquote>
          </Reveal>

          {/* Right stacked Vision & Mission ledger */}
          <Reveal
            delay={0.1}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="border-t border-rule">
              <article className="border-b border-rule py-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-forest-soft text-forest">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-espresso">
                      Our Vision
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-base leading-[1.68] text-espresso-muted">
                      {COMPANY_COPY.vision}
                    </p>
                  </div>
                </div>
              </article>

              <article className="border-b border-rule py-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-saffron-soft text-saffron-ink">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-espresso">
                      Our Mission
                    </h3>
                    <p className="mt-3 max-w-[54ch] text-base leading-[1.68] text-espresso-muted">
                      {COMPANY_COPY.mission}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
