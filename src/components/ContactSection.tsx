import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BRAND,
  QUANTITY_OPTIONS,
  type ProductInterest,
} from "../data/siteData";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  selectedProduct: ProductInterest;
  onProductChange: (interest: ProductInterest) => void;
}

interface FormValues {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: ProductInterest;
  quantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const PRODUCT_OPTIONS: { value: ProductInterest; label: string }[] = [
  { value: "Turmeric", label: "Turmeric Powder (20 kg)" },
  { value: "Coriander", label: "Coriander Powder (20 kg)" },
  { value: "Chilli", label: "Chilli Powder (20 kg)" },
  { value: "Garam Masala", label: "Garam Masala (20 kg)" },
  {
    value: "All",
    label: "All Spices (Turmeric, Coriander , Chilli & Garam Masala)",
  },
];

export function ContactSection({
  selectedProduct,
  onProductChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: selectedProduct,
    quantity: QUANTITY_OPTIONS[1],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, product: selectedProduct }));
  }, [selectedProduct]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) next.name = "Enter your full name.";
    if (!data.company.trim())
      next.company = "Enter your company or business name.";
    if (!data.email.trim()) {
      next.email = "Enter a valid email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email =
        "Enter a valid email address (for example, buyer@company.com).";
    }
    const digits = data.phone.replace(/\D/g, "");
    if (!data.phone.trim() || digits.length < 10) {
      next.phone =
        "Enter a valid phone or WhatsApp number (at least 10 digits).";
    }
    if (!data.quantity.trim())
      next.quantity = "Select an estimated quantity or pack size.";
    if (!data.message.trim() || data.message.trim().length < 8) {
      next.message =
        "Add a short note about your requirement, destination, or timeline.";
    }
    return next;
  };

  const handleFieldChange = <K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key === "product") {
      onProductChange(value as ProductInterest);
    }
    if (errors[key]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[key];
        return updated;
      });
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      window.setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 20);
      return;
    }

    setSubmitted(true);
  };

  const errorEntries = Object.entries(errors) as [keyof FormValues, string][];

  const whatsappInquiryUrl = `${BRAND.whatsappHref}?text=${encodeURIComponent(
    `Hello Induraj Food Products, I am inquiring about ${
      values.product === "All"
        ? "your 20 kg bulk spice range (Turmeric, Coriander, and Chilli)"
        : `${values.product} Powder (20 kg export pack)`
    }${values.quantity ? ` — Quantity: ${values.quantity}` : ""}.${
      values.company ? ` Company: ${values.company}.` : ""
    }`,
  )}`;

  const mailtoInquiryUrl = `${BRAND.emailHref}?subject=${encodeURIComponent(
    `Bulk Inquiry: ${values.product} Spice — ${values.company || values.name}`,
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nCompany: ${values.company}\nPhone/WhatsApp: ${values.phone}\nEmail: ${values.email}\nProduct Interest: ${values.product}\nQuantity / Pack Size: ${values.quantity}\n\nMessage:\n${values.message}`,
  )}`;

  return (
    <section
      id="contact"
      className="paper-grain border-b border-rule bg-ivory py-20 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct B2B contact details */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-medium text-forest">
              Contact &amp; Bulk Inquiries
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold leading-[1.1] text-espresso sm:text-4xl lg:text-[2.65rem]">
              Request wholesale pricing or export samples.
            </h2>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-espresso-muted">
              Speak directly with our team in Maharashtra for bulk 20 kg rates,
              product samples, dispatch timelines, and recurring supply
              schedules.
            </p>

            {/* Primary direct contacts */}
            <div className="mt-8 space-y-5 border-t border-rule pt-7">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-forest-soft text-forest">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-espresso-muted">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-0.5 block text-lg font-semibold text-espresso transition-colors hover:text-forest"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-saffron-soft text-saffron-ink">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-espresso-muted">
                    Email
                  </p>
                  <a
                    href={BRAND.emailHref}
                    className="mt-0.5 block text-base font-semibold text-espresso transition-colors hover:text-forest"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white border border-rule text-forest">
                  <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-espresso-muted">
                    Office Address
                  </p>
                  <address className="mt-0.5 not-italic text-sm leading-relaxed text-espresso">
                    {BRAND.officeAddress}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white border border-rule text-saffron-ink">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-espresso-muted">
                    Factory Address
                  </p>
                  <address className="mt-0.5 not-italic text-sm leading-relaxed text-espresso">
                    {BRAND.factoryAddress}
                  </address>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp button */}
            <div className="mt-8 border-t border-rule pt-7">
              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-forest px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep sm:w-auto"
              >
                <MessageCircle
                  className="h-4.5 w-4.5 text-saffron-bright"
                  aria-hidden="true"
                />
                Quick Inquiry on WhatsApp
              </a>
              <p className="mt-2.5 text-xs text-espresso-muted">
                GSTN:{" "}
                <span className="font-semibold text-espresso">
                  {BRAND.gstn}
                </span>
              </p>
            </div>
          </Reveal>

          {/* Right column: B2B Bulk Inquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm border border-rule bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="text-2xl font-semibold text-espresso sm:text-3xl">
                Send a Bulk Quote Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-espresso-muted">
                Share your product interest and volume so we can reply with a
                tailored quotation.
              </p>

              {/* Accessible Error Summary */}
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="inquiry-error-summary-title"
                  className="mt-6 rounded-sm border border-crimson/40 bg-crimson-soft p-4 focus-visible:outline-2 focus-visible:outline-crimson"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-crimson-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <h4
                        id="inquiry-error-summary-title"
                        className="font-sans text-sm font-semibold text-crimson-deep"
                      >
                        Please fix the following before sending your inquiry:
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[#7A1712]">
                        {errorEntries.map(([field, msg]) => (
                          <li key={field}>
                            <a
                              href={`#field-${field}`}
                              className="underline underline-offset-2 hover:text-espresso"
                            >
                              {msg}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Success Confirmation */}
              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-sm border border-forest/35 bg-forest-soft p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-sans text-base font-semibold text-forest">
                        Inquiry prepared for Induraj Food Products
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-espresso">
                        Thank you, {values.name}. Your inquiry for{" "}
                        <strong>
                          {values.product === "All"
                            ? "Turmeric, Coriander & Chilli Powders"
                            : `${values.product} Powder`}
                        </strong>{" "}
                        ({values.quantity}) is validated. Send it immediately
                        via WhatsApp or Email below for the fastest response.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={whatsappInquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-forest px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-forest-deep"
                        >
                          <MessageCircle
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Send via WhatsApp
                        </a>
                        <a
                          href={mailtoInquiryUrl}
                          className="inline-flex items-center gap-2 rounded-sm border border-forest bg-white px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-ivory"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          Open Email Client
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="field-name"
                      className="block text-sm font-medium text-espresso"
                    >
                      Name <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) =>
                        handleFieldChange("name", e.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      placeholder="Your full name"
                      className={`mt-1.5 block w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso placeholder:text-[#8A7B6D] focus:bg-white ${
                        errors.name ? "border-crimson" : "border-rule"
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 text-xs font-medium text-crimson-deep"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-company"
                      className="block text-sm font-medium text-espresso"
                    >
                      Company Name <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="field-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) =>
                        handleFieldChange("company", e.target.value)
                      }
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={
                        errors.company ? "error-company" : undefined
                      }
                      placeholder="Trading / food company"
                      className={`mt-1.5 block w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso placeholder:text-[#8A7B6D] focus:bg-white ${
                        errors.company ? "border-crimson" : "border-rule"
                      }`}
                    />
                    {errors.company && (
                      <p
                        id="error-company"
                        className="mt-1.5 text-xs font-medium text-crimson-deep"
                      >
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="field-email"
                      className="block text-sm font-medium text-espresso"
                    >
                      Email <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "error-email" : undefined
                      }
                      placeholder="buyer@company.com"
                      className={`mt-1.5 block w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso placeholder:text-[#8A7B6D] focus:bg-white ${
                        errors.email ? "border-crimson" : "border-rule"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 text-xs font-medium text-crimson-deep"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-phone"
                      className="block text-sm font-medium text-espresso"
                    >
                      Phone / WhatsApp <span className="text-crimson">*</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) =>
                        handleFieldChange("phone", e.target.value)
                      }
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "error-phone" : undefined
                      }
                      placeholder="+91 98765 43210"
                      className={`mt-1.5 block w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso placeholder:text-[#8A7B6D] focus:bg-white ${
                        errors.phone ? "border-crimson" : "border-rule"
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        className="mt-1.5 text-xs font-medium text-crimson-deep"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="field-product"
                      className="block text-sm font-medium text-espresso"
                    >
                      Product Interest
                    </label>
                    <select
                      id="field-product"
                      name="product"
                      value={values.product}
                      onChange={(e) =>
                        handleFieldChange(
                          "product",
                          e.target.value as ProductInterest,
                        )
                      }
                      className="mt-1.5 block w-full rounded-sm border border-rule bg-ivory px-3.5 py-2.5 text-sm text-espresso focus:bg-white"
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="field-quantity"
                      className="block text-sm font-medium text-espresso"
                    >
                      Quantity / Pack Size{" "}
                      <span className="text-crimson">*</span>
                    </label>
                    <select
                      id="field-quantity"
                      name="quantity"
                      value={values.quantity}
                      onChange={(e) =>
                        handleFieldChange("quantity", e.target.value)
                      }
                      aria-invalid={Boolean(errors.quantity)}
                      aria-describedby={
                        errors.quantity ? "error-quantity" : undefined
                      }
                      className={`mt-1.5 block w-full rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso focus:bg-white ${
                        errors.quantity ? "border-crimson" : "border-rule"
                      }`}
                    >
                      {QUANTITY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.quantity && (
                      <p
                        id="error-quantity"
                        className="mt-1.5 text-xs font-medium text-crimson-deep"
                      >
                        {errors.quantity}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="field-message"
                    className="block text-sm font-medium text-espresso"
                  >
                    Message <span className="text-crimson">*</span>
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "error-message" : undefined
                    }
                    placeholder="Share delivery city or port, preferred packing details, or sample request notes..."
                    className={`mt-1.5 block w-full resize-y rounded-sm border bg-ivory px-3.5 py-2.5 text-sm text-espresso placeholder:text-[#8A7B6D] focus:bg-white ${
                      errors.message ? "border-crimson" : "border-rule"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 text-xs font-medium text-crimson-deep"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-forest px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Bulk Inquiry
                  </button>
                  <p className="text-xs text-espresso-muted">
                    No automated spam — direct B2B response via WhatsApp or
                    email.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
