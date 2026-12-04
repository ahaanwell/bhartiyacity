import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { NIKOO_HOMES_9_PATH } from "@/lib/seo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Explore Projects", href: "#projects" },
  { label: "About Bhartiya City", href: "#about" },
  { label: "Frequently Asked Questions", href: "#faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const projectLinks = [
  { label: "Nikoo Homes 11", href: "/projects/nikoo-homes-11" },
  { label: "Nikoo Homes 10", href: "/projects/nikoo-homes-10" },
  { label: "Nikoo Homes 9", href: NIKOO_HOMES_9_PATH },
];

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-[#202326] text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-12 lg:px-10">
        <div>
          <div className="flex w-fit flex-col items-start">
            <BrandLogo
              ariaLabel="Bhartiya City Nikoo Homes home"
              className="inline-flex rounded bg-white p-1.5"
              imageClassName="h-10 w-auto object-contain"
            />
            <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
              Nikoo Homes
            </span>
          </div>
          <p className="mt-5 max-w-[340px] text-sm leading-6 text-white/70">
            Explore Nikoo Homes residences at Bhartiya City, North Bangalore.
            Find project information and connect with our team for assistance.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-bold text-white">Quick Links</h2>
          <ul className="mt-4 space-y-3">
            {navigationLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Nikoo Homes projects">
          <h2 className="text-sm font-bold text-white">Nikoo Homes Projects</h2>
          <ul className="mt-4 space-y-3">
            {projectLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Get in Touch</h2>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Have questions about a Nikoo Homes project? Speak with our team.
          </p>
          <a
            href={`tel:${CONTACT_PHONE}`}
            className="mt-4 inline-flex min-h-11 items-center justify-center bg-[#c72f37] px-5 text-sm font-bold text-white transition-colors hover:bg-[#9e202b]"
          >
            {CONTACT_PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            className="mt-3 block text-sm font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
          >
            Send an enquiry
          </Link>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 py-5 text-xs text-white/55 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <p>
            © {currentYear} Bhartiya City Nikoo Homes. All rights
            reserved.
          </p>
          <p>Project details are subject to change. Please verify with the team.</p>
        </div>
      </div>
    </footer>
  );
}
