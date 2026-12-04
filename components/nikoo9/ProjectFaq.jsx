import { serializeJsonLd } from "@/lib/seo";

export const nikooHomes9Faqs = [
  {
    question: "What is Nikoo Homes 9?",
    answer:
      "Nikoo Homes 9 is listed as a new-launch apartment project in KIADB, Bagalur, Bengaluru.",
  },
  {
    question: "Where is Nikoo Homes 9 located?",
    answer:
      "The current project listing places Nikoo Homes 9 in KIADB, Bagalur. Contact the project team to confirm the exact site address and directions.",
  },
  {
    question: "Which apartment configurations are listed?",
    answer:
      "The listed options are Studio, 1 BHK, 2 BHK and 3 BHK apartments, along with Loft options.",
  },
  {
    question: "What is the starting price for Nikoo Homes 9?",
    answer:
      "The current website listing shows a starting price of ₹60 Lakhs onwards. Prices and availability can change, so confirm the latest details with the project team.",
  },
  {
    question: "Are floor plans and unit sizes available?",
    answer:
      "Floor plan drawings and unit sizes are available on request. Submit an enquiry for the latest details for your preferred configuration.",
  },
  {
    question: "Where can I find the amenities and master plan?",
    answer:
      "Request the current amenities list and official master plan from the project team, as detailed information is not listed on this page.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: nikooHomes9Faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ProjectFaq() {
  return (
    <section
      aria-labelledby="project-faq-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="project-faqs"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(faqSchema),
        }}
      />

      <div className="mx-auto max-w-[960px]">
        <div className="mx-auto mb-7 max-w-3xl text-center sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Project information
          </p>
          <h2
            className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
            id="project-faq-title"
          >
            Nikoo Homes 9 FAQs
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Find answers about Nikoo Homes 9 location, configurations, price,
            floor plans, amenities and project information.
          </p>
        </div>

        <div className="space-y-3">
          {nikooHomes9Faqs.map((faq, index) => (
            <details
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white open:border-[#d8b7b9]"
              key={faq.question}
              open={index === 0}
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden sm:px-6">
                <span className="hidden text-xs font-bold tracking-wider text-primary sm:inline">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-semibold text-gray-900 sm:text-base">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-lg font-medium text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="border-t border-gray-100 px-4 py-4 text-sm leading-7 text-gray-600 sm:px-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
