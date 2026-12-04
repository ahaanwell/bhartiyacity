"use client";

import Link from "next/link";
import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Explore Projects", href: "/projects" },
  { label: "News & Blogs", href: "/news" },
  { label: "About Us", href: "/about" },
];

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.62 10.79a15.91 15.91 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.49a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandLogo
          ariaLabel="Bhartiya City Nikoo Homes home"
          className="brand"
          preload
        >
          
        </BrandLogo>

        <button
          className="menu-toggle cursor-pointer"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item, index) => (
            <Link
              className={index === 0 ? "nav-link active" : "nav-link"}
              href={item.href}
              key={item.label}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <div className="mobile-actions">
            <a className="phone-link" href={`tel:${CONTACT_PHONE}`}>
              <PhoneIcon />
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </a>
            <Link className="enquiry-button" href="/contact" onClick={() => setMenuOpen(false)}>
              Quick Enquiry
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <a className="phone-link" href={`tel:${CONTACT_PHONE}`}>
            <PhoneIcon />
            <span>{CONTACT_PHONE_DISPLAY}</span>
          </a>
          <Link className="enquiry-button" href="/contact">
            Quick Enquiry
          </Link>
        </div>
      </div>
    </header>
  );
}
