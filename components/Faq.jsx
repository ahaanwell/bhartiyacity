import { serializeJsonLd } from "@/lib/seo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";

const faqs = [
  {
    question: "Where is Bhartiya City Nikoo Homes located?",
    answer:
      "Nikoo Homes is located at Bhartiya City in North Bangalore, near the Bagalur and KIADB corridor.",
  },
  {
    question: "Which apartment configurations are available at Nikoo Homes?",
    answer:
      "Nikoo Homes projects offer different configurations across their residences, including studio, 1 BHK, 2 BHK and 3 BHK apartments, subject to the selected project.",
  },
  {
    question: "What is the starting price of Nikoo Homes projects?",
    answer:
      "Project prices vary by tower, phase and apartment configuration. Contact the sales team for the latest Nikoo Homes price list and payment plan.",
  },
  {
    question: "Is Bhartiya City Nikoo Homes suitable for investment?",
    answer:
      "North Bangalore has strong residential and employment growth potential. Buyers should review project details, possession timelines and applicable approvals before making an investment decision.",
  },
  {
    question: "How can I get the Nikoo Homes brochure and floor plans?",
    answer:
      "You can submit a project enquiry through this website or call the enquiry number to receive available brochures, floor plans and project updates.",
  },
];

export default function Faq() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faqs"
      className="bg-[#f5f5f3] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqSchema),
        }}
      />

      <div className="mx-auto max-w-[1120px]">
        <div className="mx-auto mb-10 max-w-[660px] text-center sm:mb-12">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#b72a35]">
            Here to help
          </p>
          <h2
            id="faq-heading"
            className="text-3xl leading-tight font-bold tracking-[-1px] text-[#202328] sm:text-[40px]"
          >
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-sm leading-7 text-[#62676d] sm:text-base">
            Get clear answers about Nikoo Homes locations, apartment
            configurations, pricing and how to request project details.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_300px] lg:gap-10">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-md border border-[#e6e5e2] bg-white shadow-[0_4px_16px_rgba(34,36,38,0.035)] open:border-[#d8b7b9]"
                open={index === 0}
              >
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 px-4 py-4 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <span className="hidden text-xs font-bold tracking-wider text-[#b72a35] sm:inline">
                    0{index + 1}
                  </span>
                  <span className="flex-1 text-[14px] font-semibold text-[#25282d] sm:text-[15px]">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7eded] text-lg font-medium text-[#b72a35] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="border-t border-[#f0efed] px-4 py-4 text-sm leading-7 text-[#62676d] sm:px-6 sm:pl-[60px]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <aside className="bg-[#c72f37] p-6 text-white sm:p-8 lg:sticky lg:top-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">
              Need more details?
            </p>
            <h3 className="mt-3 text-2xl leading-tight font-bold text-white">
              Talk to our project team
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Get the latest availability, floor plans and pricing information
              for Nikoo Homes.
            </p>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="mt-6 flex min-h-12 items-center justify-center border border-white px-4 text-sm font-bold text-white transition-colors hover:bg-white hover:!text-[#c72f37]"
            >
              Call {CONTACT_PHONE_DISPLAY}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
