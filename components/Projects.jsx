import Image from "next/image";
import Link from "next/link";
import { NIKOO_HOMES_11_PATH } from "@/lib/seo";

const projects = [
  {
    name: "Nikoo Homes 11",
    location: "Bhartiya City, North Bangalore",
    image: "/nikoohomes11/banner/nikoohomes11.webp",
    href: NIKOO_HOMES_11_PATH,
    status: "New Launch",
    configurations: "Studio, 1, 2, 3, 3.5, 4 & 4.5 BHK",
    price: "₹1.45 Cr* onwards",
  },
  {
    name: "Nikoo Homes 10",
    location: "Bhartiya City, North Bangalore",
    image: "/banner2.webp",
    href: "/projects/nikoohomes10",
    status: "Project Overview",
    configurations: "Contact for details",
    price: "Enquire for price",
  },
  {
    name: "Nikoo Homes 9",
    location: "KIADB, Bagalur",
    image: "/banner1.webp",
    href: "/projects/nikoohomes9",
    status: "New Launch",
    configurations: "Studio, 1, 2, 3 BHK & Loft",
    price: "₹60 Lakhs onwards",
  },
];

function LocationIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#9aa3b2]"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#f7f8fa] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#b72a35]">
              Our residences
            </p>
            <h2
              id="projects-heading"
              className="text-3xl leading-tight font-bold tracking-[-1px] text-[#202328] sm:text-4xl"
            >
              Nikoo Homes Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden text-sm font-bold text-[#b72a35] underline decoration-[#b72a35]/30 underline-offset-8 transition-colors hover:text-[#8e2029] sm:inline-flex"
          >
            View all projects
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-xl border border-[#e5e9ef] bg-white shadow-[0_8px_24px_rgba(27,39,58,0.06)] transition-shadow hover:shadow-[0_14px_34px_rgba(27,39,58,0.12)]"
            >
              <div className="relative h-[225px] overflow-hidden sm:h-[240px]">
                <Image
                  src={project.image}
                  alt={`${project.name} at Bhartiya City`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#c72f37] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
                  {project.status}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#364152] shadow-sm">
                  Bhartiya City
                </span>
              </div>

              <div className="p-5 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    
                    <h3 className="mt-1 text-xl font-bold text-[#202328]">
                      <Link
                        href={project.href}
                        className="transition-colors hover:text-[#c72f37]"
                      >
                        {project.name}
                      </Link>
                    </h3>
                  </div>
                </div>

                <p className="mt-2 flex items-center gap-2 text-sm text-[#526078]">
                  <LocationIcon />
                  <span>{project.location}</span>
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f6f8fb] p-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#8a96aa]">Configurations</p>
                    <p className="mt-1 text-xs font-medium leading-5 text-[#364152]">
                      {project.configurations}
                    </p>
                  </div>
                  <div className="border-l border-[#e1e6ee] pl-3">
                    <p className="text-[11px] text-[#8a96aa]">Availability</p>
                    <p className="mt-1 text-xs font-medium leading-5 text-[#364152]">
                      Contact for updates
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#8a96aa]">
                      Starting price
                    </p>
                    <p className="mt-1 text-base font-bold text-[#202328]">
                      {project.price}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={project.href}
                      style={{ color: "#ffffff" }}
                      className="flex min-h-10 items-center justify-center gap-1 rounded-lg bg-[#c72f37] px-4 text-xs font-semibold !text-white transition-colors hover:bg-[#a9232a]"
                    >
                      Details
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/projects"
          className="mt-8 flex min-h-12 items-center justify-center rounded-lg border border-[#b72a35] text-sm font-bold text-[#b72a35] sm:hidden"
        >
          View all projects
        </Link>
      </div>
    </section>
  );
}
