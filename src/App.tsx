import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { type ProductInterest, type ProductItem } from "./data/siteData";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { QualityPillars } from "./components/QualityPillars";
import { FacilityStrip } from "./components/FacilityStrip";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ProductModal } from "./components/ProductModal";

export function App() {
  const [selectedInterest, setSelectedInterest] =
    useState<ProductInterest>("All");
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);

  const scrollToContact = useCallback(() => {
    const target = document.getElementById("contact");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleRequestQuoteForProduct = useCallback(
    (interest: Exclude<ProductInterest, "All">) => {
      setSelectedInterest(interest);
      window.setTimeout(() => {
        scrollToContact();
      }, 40);
    },
    [scrollToContact],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-espresso">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onRequestQuote={scrollToContact} />

        <main id="main-content">
          <Hero onRequestQuote={scrollToContact} />
          <About />
          <Products
            onSelectProductForQuote={handleRequestQuoteForProduct}
            onInspectProduct={setModalProduct}
          />
          <QualityPillars />
          <FacilityStrip />
          <ContactSection
            selectedProduct={selectedInterest}
            onProductChange={setSelectedInterest}
          />
        </main>

        <Footer onSelectProduct={handleRequestQuoteForProduct} />

        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(null)}
          onRequestQuote={handleRequestQuoteForProduct}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
