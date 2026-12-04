import ProjectAmenities from "@/components/nikoo9/ProjectAmenities";
import ProjectFaq from "@/components/nikoo9/ProjectFaq";
import ProjectFloorPlans from "@/components/nikoo9/ProjectFloorPlans";
import ProjectFooter from "@/components/nikoo9/ProjectFooter";
import ProjectGallery from "@/components/nikoo9/ProjectGallery";
import ProjectHeader from "@/components/nikoo9/ProjectHeader";
import ProjectHero from "@/components/nikoo9/ProjectHero";
import ProjectLocation from "@/components/nikoo9/ProjectLocation";
import ProjectMasterPlan from "@/components/nikoo9/ProjectMasterPlan";
import ProjectOverview from "@/components/nikoo9/ProjectOverview";
import ProjectPrice from "@/components/nikoo9/ProjectPrice";
import ProjectLeadModalProvider from "@/components/nikoo10/ProjectLeadModalProvider";
import {
  createPageMetadata,
  NIKOO_HOMES_9_PATH,
  NIKOO_HOMES_9_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const pageDescription =
  "Explore Nikoo Homes 9 in KIADB, Bagalur, Bengaluru. View Studio, 1, 2 and 3 BHK apartment and Loft options, the listed starting price, and request current floor plans and availability.";

export const metadata = createPageMetadata({
  title: "Nikoo Homes 9 in Bagalur",
  description: pageDescription,
  path: NIKOO_HOMES_9_PATH,
  keywords: [
    "Nikoo Homes 9",
    "Nikoo Homes 9 price",
    "Nikoo Homes 9 floor plans",
    "Nikoo Homes 9 Bagalur",
    "KIADB Bagalur apartments",
    "apartments in Bagalur Bengaluru",
  ],
  imagePath: "/banner1.webp",
  imageAlt: "Nikoo Homes 9 project image",
});

const projectStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      "@id": `${NIKOO_HOMES_9_URL}#apartment-complex`,
      name: "Nikoo Homes 9",
      description: pageDescription,
      url: NIKOO_HOMES_9_URL,
      image: `${SITE_URL}/banner1.webp`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bagalur",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Project location",
          value: "KIADB, Bagalur",
        },
        {
          "@type": "PropertyValue",
          name: "Apartment configurations",
          value: "Studio, 1, 2, 3 BHK and Loft",
        },
        {
          "@type": "PropertyValue",
          name: "Listed starting price",
          value: "₹60 Lakhs onwards",
        },
        {
          "@type": "PropertyValue",
          name: "Project status",
          value: "New Launch",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${NIKOO_HOMES_9_URL}#webpage`,
      url: NIKOO_HOMES_9_URL,
      name: "Nikoo Homes 9 in Bagalur | Bhartiya City",
      description: pageDescription,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": `${NIKOO_HOMES_9_URL}#apartment-complex`,
      },
      mainEntity: {
        "@id": `${NIKOO_HOMES_9_URL}#apartment-complex`,
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      breadcrumb: {
        "@id": `${NIKOO_HOMES_9_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${NIKOO_HOMES_9_URL}#breadcrumb`,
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
          name: "Nikoo Homes 9",
          item: NIKOO_HOMES_9_URL,
        },
      ],
    },
  ],
};

export default function NikooHomes9Route() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(projectStructuredData),
        }}
      />
      <ProjectLeadModalProvider>
        <ProjectHeader />
        <main>
          <ProjectHero />
          <ProjectOverview />
          <ProjectPrice />
          <ProjectFloorPlans />
          <ProjectMasterPlan />
          <ProjectAmenities />
          <ProjectLocation />
          <ProjectGallery />
          <ProjectFaq />
        </main>
        <ProjectFooter />
      </ProjectLeadModalProvider>
    </>
  );
}
