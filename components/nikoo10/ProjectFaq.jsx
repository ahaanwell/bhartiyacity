import { serializeJsonLd } from "@/lib/seo";

const faqs = [
  {
    question: "What is Nikoo Homes 10?",
    answer:
      "Nikoo Homes 10 is a new-launch apartment project by Bhartiya City in Thanisandra, North Bengaluru. The project details provided include 6.8 acres of land, 580 homes across four towers, and a 2B + G + 24 floor structure.",
  },
  {
    question: "Where is Nikoo Homes 10 located?",
    answer:
      "Nikoo Homes 10 is located within Bhartiya City at Thanisandra in North Bengaluru. Nearby destinations named for the area include Manyata Tech Park, Bhartiya Mall of Bengaluru, Chaman Bhartiya School, and REVA University. Road connectivity toward Kempegowda International Airport is via the expressway network. Check live maps for current routes and travel times.",
  },
  {
    question: "Which apartment configurations are available?",
    answer:
      "The listed apartment configurations are Studio, 1 BHK, 2 BHK, 3 BHK, 3.5 BHK, 4 BHK, and 4.5 BHK.",
  },
  {
    question: "What is the starting price at Nikoo Homes 10?",
    answer:
      "The Studio apartment starting price is ₹1.45 Cr* onwards. Prices for the other listed configurations are available on request; contact the project team for current pricing.",
  },
  {
    question: "Are the apartment sizes available?",
    answer:
      "Unit sizes for the Studio to 4.5 BHK configurations are currently listed as On Request. Ask the project team for the latest size details for a specific configuration.",
  },
  {
    question: "What amenities are listed at Nikoo Homes 10?",
    answer:
      "The listed amenities are a gymnasium, swimming pool, yoga pavilion, video door phone, kids activity zone, mini theater, aerobics room, indoor games room, club house, dance and music facilities, 24/7 CCTV monitoring, jogging track, tennis court, amphitheatre, and EV charging points.",
  },
  {
    question: "Can I view the floor plans and master plan?",
    answer:
      "Floor plan drawings and the master plan can be requested from the project team. Unit sizes and detailed plan information are available on request.",
  },
  {
    question: "What are the project status, RERA, and possession details?",
    answer:
      "The project status is listed as New Launch. The RERA number is Coming Soon, and possession details are On Request. Confirm the latest official information with the project team.",
  },
];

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
            Nikoo Homes 10 FAQs
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Find details about Nikoo Homes 10 apartments, prices, unit sizes,
            floor plans, amenities, project status, and location.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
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
