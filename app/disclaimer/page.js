import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";
import {
  createPageMetadata,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const pagePath = "/disclaimer";
const pageUrl = `${SITE_URL}${pagePath}`;
const pageDescription =
  "Review information about project pricing, availability, plans, visuals and specifications on this site, and verify current details with official documents before deciding.";

export const metadata = createPageMetadata({
  title: "Project Information Disclaimer",
  description: pageDescription,
  path: pagePath,
  keywords: ["Bhartiya City Nikoo Homes disclaimer"],
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Project Information Disclaimer",
      description: pageDescription,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: SITE_NAME,
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Disclaimer",
          item: pageUrl,
        },
      ],
    },
  ],
};

const sections = [
  {
    title: "Informational purpose",
    paragraphs: [
      "The information on bhartiyacitynikoohome.in is provided for general informational purposes to help visitors explore Nikoo Homes projects. It is not a contract, offer, allotment, or a substitute for official project documents or independent professional advice.",
    ],
  },
  {
    title: "Project information may change",
    paragraphs: [
      "Prices, offers, availability, configurations, floor plans, specifications, amenities, project status and possession timelines may change and may differ by project, phase or unit. Information displayed here may not always reflect the latest updates.",
      "Before making a purchase or investment decision, verify all details directly with the authorized sales representative and review current official documents, approvals and agreements.",
    ],
  },
  {
    title: "Images and visual representations",
    paragraphs: [
      "Photographs, renderings, illustrations and other visuals are indicative and may show proposed designs, furnishings, landscaping or surroundings. Actual construction, finishes, views and delivered features may differ.",
    ],
  },
  {
    title: "No investment or legal advice",
    paragraphs: [
      "Nothing on this website should be understood as a promise of appreciation, rental income, investment returns or future performance. Property decisions involve risk. Consult qualified legal, financial and tax professionals where appropriate.",
    ],
  },
  {
    title: "External links",
    paragraphs: [
      "This website may link to third-party websites for convenience. We do not control and are not responsible for the content, availability or privacy practices of external websites. Visiting them is at your discretion.",
    ],
  },
  {
    title: "Limitation and contact",
    paragraphs: [
      "To the extent permitted by applicable law, the website operator is not responsible for losses arising from reliance on information that is incomplete, outdated or inaccurate. This disclaimer does not limit rights that cannot legally be excluded.",
      `For questions about information on this website, contact the team at ${CONTACT_PHONE_DISPLAY}.`,
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredData),
        }}
      />
      <Header />
      <main className="flex-1 bg-[#f7f8fa] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <article className="mx-auto max-w-[900px] rounded-xl border border-[#e5e9ef] bg-white px-5 py-8 shadow-[0_8px_24px_rgba(27,39,58,0.05)] sm:px-10 sm:py-12">
          <header className="border-b border-[#e5e9ef] pb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b72a35]">
              Website information
            </p>
            <h1 className="mt-3 text-3xl leading-tight font-bold tracking-[-1px] text-[#202328] sm:text-4xl">
              Disclaimer
            </h1>
            <p className="mt-4 text-sm leading-7 text-[#62676d] sm:text-base">
              Please read this notice before relying on project information
              published on bhartiyacitynikoohome.in.
            </p>
            <p className="mt-3 text-xs text-[#778399]">
              Last updated: November 30, 2026
            </p>
          </header>

          <div className="divide-y divide-[#e5e9ef]">
            {sections.map((section, index) => (
              <section key={section.title} className="py-6">
                <h2 className="text-lg font-bold text-[#25282d] sm:text-xl">
                  {index + 1}. {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-sm leading-7 text-[#62676d] sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
