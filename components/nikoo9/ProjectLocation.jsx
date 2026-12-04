import { ExternalLink, MapPin } from "lucide-react";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=KIADB%2C%20Bagalur%2C%20Bengaluru";
const googleMapsEmbedUrl =
  "https://maps.google.com/maps?q=KIADB%2C%20Bagalur%2C%20Bengaluru&z=13&output=embed";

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
              Find Nikoo Homes 9 in Bagalur
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              The project is listed in KIADB, Bagalur, Bengaluru. Confirm the
              exact site location and directions with the project team.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-gray-200 bg-[#f7f8fa] p-5 sm:p-7">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-primary">
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Listed location
            </p>
            <h3 className="mt-1 text-lg font-bold text-gray-900">
              KIADB, Bagalur
            </h3>
            <p className="mt-1 text-sm text-gray-600">Bengaluru, Karnataka</p>
            <a
              className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              href={googleMapsUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Search Google Maps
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
            title="Map search for KIADB, Bagalur, Bengaluru"
          />
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-[1120px] text-xs leading-5 text-gray-500">
        The map shows a general area search, not a confirmed project pin. Check
        the exact address and current directions before travelling.
      </p>
    </section>
  );
}
