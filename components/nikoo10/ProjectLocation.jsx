import {
  BriefcaseBusiness,
  ExternalLink,
  GraduationCap,
  MapPin,
  Plane,
  School,
  ShoppingBag,
} from "lucide-react";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Bhartiya%20City%2C%20Thanisandra%2C%20Bengaluru";
const googleMapsEmbedUrl =
  "https://maps.google.com/maps?q=Bhartiya%20City%2C%20Thanisandra%2C%20Bengaluru&z=14&output=embed";

const locationHighlights = [
  {
    name: "Manyata Tech Park",
    category: "Workplace",
    description:
      "A major North Bengaluru employment destination listed among the nearby places for the Bhartiya City location.",
    Icon: BriefcaseBusiness,
  },
  {
    name: "Bhartiya Mall of Bengaluru",
    category: "Shopping & entertainment",
    description:
      "A retail and entertainment destination within the Bhartiya City township area.",
    Icon: ShoppingBag,
  },
  {
    name: "Chaman Bhartiya School",
    category: "School",
    description:
      "A school destination named in the project location information for families exploring the area.",
    Icon: School,
  },
  {
    name: "REVA University",
    category: "Higher education",
    description:
      "A nearby higher-education destination in North Bengaluru.",
    Icon: GraduationCap,
  },
  {
    name: "Kempegowda International Airport",
    category: "Airport access",
    description:
      "Road connectivity toward the airport is via the expressway network. Check current routes and traffic before travelling.",
    Icon: Plane,
  },
];

export default function ProjectLocation() {
  return (
    <section
      aria-labelledby="project-location-title"
      className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
      id="location"
    >
      <div className="mx-auto grid max-w-[1120px] gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-center">
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
              Project location
            </p>
            <h2
              className="mt-3 text-3xl leading-tight font-bold tracking-tight text-gray-900 sm:text-4xl"
              id="project-location-title"
            >
              Find Nikoo Homes 10 at Bhartiya City
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Nikoo Homes 10 is located in Thanisandra, North Bengaluru, within
              Bhartiya City.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-gray-200 bg-[#f7f8fa] p-5 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-primary">
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Address
            </p>
            <h3 className="mt-1 text-lg font-bold text-gray-900">
              Bhartiya City
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Thanisandra, North Bengaluru
            </p>
            <a
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              href={googleMapsUrl}
              rel="noopener noreferrer"
              style={{ color: "#fff" }}
              target="_blank"
            >
              Open in Google Maps
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#f7f8fa]">
          <iframe
            allowFullScreen
            className="aspect-[4/3] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={googleMapsEmbedUrl}
            title="Map showing Bhartiya City in Thanisandra, Bengaluru"
          />
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1120px] sm:mt-16">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary sm:text-sm">
            Connectivity & nearby destinations
          </p>
          <h3 className="mt-3 text-2xl leading-tight font-bold tracking-tight text-gray-900 sm:text-3xl">
            Location advantages of Bhartiya City, Thanisandra
          </h3>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Nikoo Homes 10 is part of Bhartiya City township in North Bengaluru.
            Nearby destinations identified for the location include workplaces,
            shopping, schools and higher education. The area also has road
            connectivity toward Kempegowda International Airport.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {locationHighlights.map(({ name, category, description, Icon }) => (
            <li
              className="flex items-start gap-3 rounded-lg border border-gray-200 bg-[#f7f8fa] p-4 sm:p-5"
              key={name}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-primary">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-gray-500">{category}</p>
                <h4 className="mt-1 text-sm font-bold text-gray-900">{name}</h4>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs leading-5 text-gray-500">
          Exact distances and travel times are not listed because they vary by
          route and traffic. Use the map above to check live directions and
          current public-transport information.
        </p>
      </div>
    </section>
  );
}
