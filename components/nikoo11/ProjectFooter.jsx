import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";
import { NIKOO_HOMES_11_PATH } from "@/lib/seo";
import { ProjectLeadButton } from "@/components/nikoo11/ProjectLeadModalProvider";

const sectionLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Pricing", href: "#price" },
  { label: "Floor Plans", href: "#floor-plans" },
  { label: "Master Plan", href: "#master-plan" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQs", href: "#project-faqs" },
];

export default function ProjectFooter() {
  return (
    <footer className="bg-[#202326] text-white">
      <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-9 px-4 py-11 sm:px-6 sm:py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_0.9fr] lg:gap-12 lg:px-8">
        <div>
          <div className="flex w-fit flex-col items-start">
            <BrandLogo
              ariaLabel="Bhartiya City Nikoo Homes 11"
              className="inline-flex rounded bg-white p-1.5"
              href={NIKOO_HOMES_11_PATH}
              imageClassName="h-10 w-auto object-contain"
            />
            <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
              Nikoo Homes 11
            </span>
          </div>
          <p className="mt-4 max-w-[360px] text-sm leading-6 text-white/70">
            Discover the Nikoo Homes 11 proposal at Bhartiya City in
            Thanisandra, North Bengaluru.
          </p>
        </div>

        <nav aria-label="Nikoo Homes 11 footer navigation">
          <h2 className="text-sm font-bold text-white">Explore the Project</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            {sectionLinks.map((item) => (
              <li key={item.href}>
                <Link
                  className="text-sm text-white/70 transition-colors hover:text-white"
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-sm font-bold text-white">Talk to Our Team</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Request current pricing, availability, and project documents from
            the team.
          </p>
          <a
            className="mt-4 inline-flex min-h-11 items-center justify-center bg-[#c72f37] px-5 text-sm font-bold text-white transition-colors hover:bg-[#a9232a]"
            href={`tel:${CONTACT_PHONE}`}
          >
            Call {CONTACT_PHONE_DISPLAY}
          </a>
          <ProjectLeadButton
            className="mt-3 block text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            interest="General Nikoo Homes 11 enquiry"
          >
            Send an enquiry
          </ProjectLeadButton>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
            <Link className="transition-colors hover:text-white" href="/privacy-policy">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-white" href="/disclaimer">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-4 py-4 text-xs leading-5 text-white/55 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© Bhartiya City Nikoo Homes 11. All rights reserved.</p>
          <p className="max-w-[680px] md:text-right">
            Project specifications, images, pricing, and availability may
            change. Verify current details with official project documents.
          </p>
        </div>
      </div>
    </footer>
  );
}
