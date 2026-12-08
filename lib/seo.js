export const SITE_URL = "https://www.bhartiyacitynikoohome.in";
export const SITE_NAME = "Bhartiya City Nikoo Homes";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const NIKOO_HOMES_9_PATH = "/projects/nikoohomes9";
export const NIKOO_HOMES_9_URL = `${SITE_URL}${NIKOO_HOMES_9_PATH}`;
export const NIKOO_HOMES_11_PATH = "/projects/nikoohomes11";
export const NIKOO_HOMES_11_URL = `${SITE_URL}${NIKOO_HOMES_11_PATH}`;
export const PROJECT_PATH = "/projects/nikoohomes10";
export const PROJECT_URL = `${SITE_URL}${PROJECT_PATH}`;
export const SOCIAL_IMAGE_PATH = "/nikoohomes10/banners/nikoohomes10.webp";
export const SOCIAL_IMAGE_ALT =
  "Nikoo Homes 10 entrance at Bhartiya City, Bengaluru";

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  imagePath = SOCIAL_IMAGE_PATH,
  imageAlt = SOCIAL_IMAGE_ALT,
  socialTitle,
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const resolvedSocialTitle = socialTitle ?? `${title} | Bhartiya City`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedSocialTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: imagePath,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedSocialTitle,
      description,
      images: [imagePath],
    },
  };
}
