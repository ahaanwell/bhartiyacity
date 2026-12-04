"use client";

import Link from "next/link";
import { useState } from "react";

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

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 66 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M12 7h37.5c4.2 0 7.5 3.3 7.5 7.5v5.2H19.5c-4.2 0-7.5-3.3-7.5-7.5V7Z"
          fill="#151515"
        />
        <path
          d="M54 41H16.5C12.3 41 9 37.7 9 33.5v-5.2h37.5c4.2 0 7.5 3.3 7.5 7.5V41Z"
          fill="#151515"
        />
        <path
          d="M23 19.7h21.5c4.2 0 7.5 3.3 7.5 7.5v1.1H30.5c-4.2 0-7.5-3.3-7.5-7.5v-1.1Z"
          fill="#C63A3A"
        />
        <path
          d="M9 13.5v11.8c0 4.2 3.3 7.5 7.5 7.5H31l-6.8-6.8H16.5v-5.2h18.2l-6.8-6.8H9v-.5Z"
          fill="#C63A3A"
        />
      </svg>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Bhartiya City Nikoo Homes home">
          <BrandMark />
          <span className="brand-copy">
            <span className="brand-name">
              BHARTIYA <strong>CITY</strong>
            </span>
            <span className="brand-subtitle">NIKOO HOMES</span>
          </span>
        </Link>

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
            <a className="phone-link" href="tel:+918111811710">
              <PhoneIcon />
              <span>+91 8111 811 710</span>
            </a>
            <Link className="enquiry-button" href="/contact" onClick={() => setMenuOpen(false)}>
              Quick Enquiry
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <a className="phone-link" href="tel:+918111811710">
            <PhoneIcon />
            <span>+91 8111 811 710</span>
          </a>
          <Link className="enquiry-button" href="/contact">
            Quick Enquiry
          </Link>
        </div>
      </div>
    </header>
  );
}
