import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
} from "@/lib/contactInfo";
import { ProjectLeadButton } from "@/components/nikoo10/ProjectLeadModalProvider";
import { PROJECT_PATH } from "@/lib/seo";

const sectionLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Price", href: "#price" },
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
              ariaLabel="Bhartiya City Nikoo Homes 10"
              className="inline-flex rounded bg-white p-1.5"
              href={PROJECT_PATH}
              imageClassName="h-10 w-auto object-contain"
            />
            <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
              Nikoo Homes 10
            </span>
          </div>
          <p className="mt-4 max-w-[360px] text-sm leading-6 text-white/70">
            Explore Nikoo Homes 10, a new-launch apartment project at Bhartiya
            City in Thanisandra, North Bengaluru.
          </p>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Bhartiya City, Thanisandra,
            <br />
            North Bengaluru, Karnataka
          </p>
        </div>

        <nav aria-label="Nikoo Homes 10 footer navigation">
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
          <h2 className="text-sm font-bold text-white">Speak with Our Team</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Contact us for current pricing, availability, and project
            information.
          </p>
          <a
            className="mt-4 inline-flex min-h-11 items-center justify-center bg-[#c72f37] px-5 text-sm font-bold text-white transition-colors hover:bg-[#a9232a]"
            href={`tel:${CONTACT_PHONE}`}
            style={{ color: "#fff" }}
          >
            Call {CONTACT_PHONE_DISPLAY}
          </a>
          <ProjectLeadButton
            className="mt-3 block text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            interest="General Nikoo Homes 10 project enquiry"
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
          <p>
            © Bhartiya City Nikoo Homes. All rights reserved.
          </p>
          <p className="max-w-[680px] md:text-right">
            <span className="font-semibold text-white/70">Disclaimer:</span>{" "}
            Project information and images are indicative, not an offer, and
            may change. Confirm prices, availability, plans, and specifications
            with the team and official documents.{" "}
            <Link
              className="font-semibold text-white/75 underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
              href="/disclaimer"
            >
              Read full disclaimer
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
