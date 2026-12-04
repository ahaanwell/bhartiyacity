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

const pagePath = "/privacy-policy";
const pageUrl = `${SITE_URL}${pagePath}`;
const pageDescription =
  "Learn how this website handles information submitted through Nikoo Homes project enquiries, including communications, retention, privacy choices and service providers.";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: pageDescription,
  path: pagePath,
  keywords: ["Bhartiya City Nikoo Homes privacy policy"],
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Privacy Policy",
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
          name: "Privacy Policy",
          item: pageUrl,
        },
      ],
    },
  ],
};

const sections = [
  {
    title: "Information you provide",
    paragraphs: [
      "If you contact us or submit a project enquiry, you may choose to provide details such as your name, phone number, email address, preferred project and the message you send.",
      "Please avoid sharing sensitive personal information unless it is specifically needed to respond to your request.",
    ],
  },
  {
    title: "How information is used",
    paragraphs: [
      "Information you provide may be used to respond to your questions, share requested project information, follow up on an enquiry and improve the way this website presents its content.",
      "We do not use the information in your enquiry for unrelated purposes without an appropriate legal basis or your permission where required.",
    ],
  },
  {
    title: "Cookies and similar technologies",
    paragraphs: [
      "This website may use essential technologies needed for its operation. If analytics, advertising or other optional cookies are enabled, this policy should be updated to identify those tools and explain how you can manage your preferences.",
    ],
  },
  {
    title: "Sharing and service providers",
    paragraphs: [
      "Information may be processed by service providers that support website hosting, communications or enquiry handling, where those services are in use. Information may also be disclosed when required by law or to protect legal rights.",
    ],
  },
  {
    title: "Retention and security",
    paragraphs: [
      "Information is retained only for as long as reasonably needed to handle the enquiry, meet applicable legal requirements or resolve disputes. Appropriate safeguards are used to help protect information, although no method of online transmission or storage can be guaranteed completely secure.",
    ],
  },
  {
    title: "Your choices and questions",
    paragraphs: [
      `You may contact us to ask about, correct or request deletion of information you have submitted, subject to applicable law. To make a request or ask a privacy question, call ${CONTACT_PHONE_DISPLAY}.`,
    ],
  },
  {
    title: "Third-party websites and policy updates",
    paragraphs: [
      "Links to third-party websites are provided for convenience. Their privacy practices are governed by their own policies. We may update this notice when website practices or legal requirements change; the latest version will be posted on this page.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm leading-7 text-[#62676d] sm:text-base">
              This notice explains how this website handles personal
              information you choose to share while exploring Nikoo Homes
              project information or contacting us.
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

          <p className="mt-2 border-t border-[#e5e9ef] pt-6 text-xs leading-6 text-[#778399]">
            This policy should be checked against the website&apos;s actual
            forms, analytics, advertising and enquiry-processing services
            before publication.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
