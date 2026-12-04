import ProjectFooter from "@/components/nikoo11/ProjectFooter";
import ProjectHeader from "@/components/nikoo11/ProjectHeader";
import ProjectLeadModalProvider from "@/components/nikoo11/ProjectLeadModalProvider";
import {
  ProjectAmenities,
  ProjectFaq,
  ProjectFloorPlans,
  ProjectGallery,
  ProjectHero,
  ProjectLocation,
  ProjectMasterPlan,
  ProjectOverview,
  ProjectPrice,
} from "@/components/nikoo11/ProjectContent";
import {
  createPageMetadata,
  NIKOO_HOMES_11_PATH,
  NIKOO_HOMES_11_URL,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  serializeJsonLd,
} from "@/lib/seo";

const pageDescription =
  "Review Nikoo Homes 11 at Bhartiya City, Thanisandra. Explore Studio to 4.5 BHK options, the listed Studio price, project specifications, amenities and location information.";

export const metadata = createPageMetadata({
  title: "Nikoo Homes 11 at Bhartiya City",
  description: pageDescription,
  path: NIKOO_HOMES_11_PATH,
  keywords: [
    "Nikoo Homes 11",
    "Nikoo Homes 11 price",
    "Nikoo Homes 11 floor plans",
    "Nikoo Homes 11 amenities",
    "Nikoo Homes 11 Thanisandra",
    "Bhartiya City apartments",
    "apartments in North Bengaluru",
  ],
  imagePath: "/nikoohomes11/banner/nikoohomes11.webp",
  imageAlt: "Nikoo Homes 11 at Bhartiya City",
});

const projectStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ApartmentComplex",
      "@id": `${NIKOO_HOMES_11_URL}#apartment-complex`,
      name: "Nikoo Homes 11",
      description: pageDescription,
      url: NIKOO_HOMES_11_URL,
      image: [
        `${SITE_URL}/nikoohomes11/banner/nikoohomes11.webp`,
        `${SITE_URL}/nikoohomes11/gallery/image1.webp`,
        `${SITE_URL}/nikoohomes11/gallery/image2.webp`,
        `${SITE_URL}/nikoohomes11/master-plan.jpg`,
        `${SITE_URL}/nikoohomes11/floorplans/studio.webp`,
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bhartiya City, Thanisandra",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      amenityFeature: [
        "Gymnasium",
        "Swimming pool",
        "Yoga pavilion",
        "Video door phone",
        "Kids activity zone",
        "Mini theater",
        "Aerobics room",
        "Indoor games room",
        "Club house",
        "Dance and music facilities",
        "24/7 CCTV monitoring",
        "Jogging track",
        "Tennis court",
        "Amphitheatre",
        "EV charging points",
      ].map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
      additionalProperty: [
        { "@type": "PropertyValue", name: "Land area", value: "6.8 acres" },
        { "@type": "PropertyValue", name: "Towers", value: "4" },
        { "@type": "PropertyValue", name: "Homes", value: "580" },
        {
          "@type": "PropertyValue",
          name: "Floor structure",
          value: "2B + G + 24",
        },
        {
          "@type": "PropertyValue",
          name: "Apartment configurations",
          value: "Studio, 1, 2, 3, 3.5, 4 and 4.5 BHK",
        },
        {
          "@type": "PropertyValue",
          name: "Studio starting price",
          value: "₹1.45 Cr* onwards",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${NIKOO_HOMES_11_URL}#webpage`,
      url: NIKOO_HOMES_11_URL,
      name: "Nikoo Homes 11 at Bhartiya City",
      description: pageDescription,
      inLanguage: "en-IN",
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": `${NIKOO_HOMES_11_URL}#apartment-complex`,
      },
      mainEntity: {
        "@id": `${NIKOO_HOMES_11_URL}#apartment-complex`,
      },
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      breadcrumb: {
        "@id": `${NIKOO_HOMES_11_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${NIKOO_HOMES_11_URL}#breadcrumb`,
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
          name: "Nikoo Homes 11",
          item: NIKOO_HOMES_11_URL,
        },
      ],
    },
  ],
};

export default function NikooHomes11Page() {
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
