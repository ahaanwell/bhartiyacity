"use client";

import Link from "next/link";
import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";
import { NIKOO_HOMES_11_PATH } from "@/lib/seo";
import { ProjectLeadButton } from "@/components/nikoo11/ProjectLeadModalProvider";

const sectionLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Pricing", href: "#price" },
  { label: "Layouts", href: "#floor-plans" },
  { label: "Master Plan", href: "#master-plan" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQs", href: "#project-faqs" },
];

export default function ProjectHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo
          ariaLabel="Bhartiya City Nikoo Homes 11"
          href={NIKOO_HOMES_11_PATH}
          preload
        />

        <nav
          aria-label="Nikoo Homes 11 sections"
          className="hidden items-center gap-1 xl:flex"
        >
          {sectionLinks.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-primary"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <a
            className="text-sm font-semibold text-gray-700 transition-colors hover:text-primary"
            href={`tel:${CONTACT_PHONE}`}
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          <ProjectLeadButton
            className="enquiry-button"
            interest="General Nikoo Homes 11 enquiry"
          >
            Enquire Now
          </ProjectLeadButton>
        </div>

        <div className="relative xl:hidden">
          <button
            aria-controls="nikoo11-mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close project navigation" : "Open project navigation"}
            className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-md border border-gray-200 text-gray-800 transition-colors hover:border-primary hover:text-primary"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span aria-hidden="true" className="h-0.5 w-5 rounded bg-current" />
            <span aria-hidden="true" className="h-0.5 w-5 rounded bg-current" />
            <span aria-hidden="true" className="h-0.5 w-5 rounded bg-current" />
          </button>
          {menuOpen && (
            <div
              className="absolute right-0 top-[calc(100%+12px)] w-[min(88vw,340px)] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl"
              id="nikoo11-mobile-menu"
            >
              <nav
                aria-label="Nikoo Homes 11 sections"
                className="flex flex-col gap-1 border-t border-gray-100 px-5 py-4"
              >
                {sectionLinks.map((item) => (
                  <Link
                    className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-red-50 hover:text-primary"
                    href={item.href}
                    key={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <ProjectLeadButton
                  className="enquiry-button mt-3 w-full"
                  interest="General Nikoo Homes 11 enquiry"
                  onOpen={() => setMenuOpen(false)}
                >
                  Enquire Now
                </ProjectLeadButton>
              </nav>
              <a
                className="block border-t border-gray-100 px-5 py-3 text-sm font-semibold text-gray-700"
                href={`tel:${CONTACT_PHONE}`}
                onClick={() => setMenuOpen(false)}
              >
                Call {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
