import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from "@/lib/contactInfo";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-[#f7f8fa]">
      <header className="relative z-10 mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <BrandLogo
          ariaLabel="Bhartiya City home"
          className="inline-flex items-center"
          imageClassName="h-11 w-auto object-contain"
          preload
        />
        <a
          href={`tel:${CONTACT_PHONE}`}
          className="hidden items-center gap-2 text-sm font-semibold text-[#343a40] transition-colors hover:text-[#c72f37] sm:inline-flex"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-[#c72f37]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5.5A2.5 2.5 0 0 1 5.5 3h2a1 1 0 0 1 .97.76l.72 2.87a1 1 0 0 1-.5 1.12l-1.4.8a11.05 11.05 0 0 0 5.16 5.16l.8-1.4a1 1 0 0 1 1.12-.5l2.87.72a1 1 0 0 1 .76.97v2A2.5 2.5 0 0 1 15.5 18C9.15 18 4 12.85 4 6.5"
            />
          </svg>
          {CONTACT_PHONE_DISPLAY}
        </a>
      </header>

      <section className="relative mx-auto grid w-full max-w-[1320px] flex-1 items-center gap-12 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[1fr_0.9fr] md:gap-8 md:py-12 lg:px-10">
        <div className="relative z-10 max-w-[580px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#ead8d9] bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#b72a35]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c72f37]" />
            Error 404
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-[-1.5px] text-[#202326] sm:text-5xl lg:text-[60px]">
            This page has
            <span className="block text-[#c72f37]">moved out.</span>
          </h1>
          <p className="mt-5 max-w-[480px] text-sm leading-7 text-[#626a73] sm:text-base">
            We couldn’t find the page you’re looking for. It may have moved, or
            the address may be incorrect.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#c72f37] px-6 text-sm font-bold text-white transition-colors hover:bg-[#a9232a]"
            >
              Back to homepage
            </Link>
            <Link
              href="/#projects"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#d9dde2] bg-white px-6 text-sm font-bold text-[#30363d] transition-colors hover:border-[#c72f37] hover:text-[#b72a35]"
            >
              Explore projects
            </Link>
          </div>

          <p className="mt-7 text-sm text-[#747b84]">
            Need help finding something?{" "}
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="font-semibold text-[#b72a35] underline decoration-[#d9a1a5] underline-offset-4 hover:text-[#8f2028]"
            >
              Call {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center"
        >
          <div className="absolute inset-[8%] rounded-full bg-[#f0e6e6]" />
          <div className="absolute inset-[16%] rounded-full border border-[#e4d5d6]" />
          <span className="absolute top-[4%] right-[8%] text-8xl leading-none font-extrabold tracking-[-8px] text-white sm:text-9xl">
            404
          </span>
          <svg
            className="relative z-10 w-[78%] drop-shadow-[0_20px_24px_rgba(37,42,49,0.12)]"
            fill="none"
            viewBox="0 0 420 340"
          >
            <path d="M42 298h336" stroke="#c7cbd0" strokeWidth="2" />
            <path
              d="M78 298V151l65-40 65 40v147"
              fill="#fff"
              stroke="#b9bec5"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path
              d="M208 298V91l68-42 68 42v207"
              fill="#e9edef"
              stroke="#aeb4bc"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            <path d="M61 151h164M192 91h168" stroke="#c72f37" strokeWidth="5" />
            <path
              d="M105 180h22v28h-22zm53 0h22v28h-22zm-53 53h22v28h-22zm53 0h22v28h-22z"
              fill="#f3dfe0"
            />
            <path
              d="M239 119h23v31h-23zm58 0h23v31h-23zm-58 55h23v31h-23zm58 0h23v31h-23zm-58 55h23v31h-23zm58 0h23v31h-23z"
              fill="#fff"
            />
            <path d="M242 298v-38h47v38" fill="#c72f37" />
            <path d="M145 298v-49h24v49" fill="#d9dde2" />
            <circle cx="345" cy="65" r="8" fill="#c72f37" />
            <circle cx="69" cy="91" r="5" fill="#d6b3b5" />
          </svg>
        </div>
      </section>

      <footer className="border-t border-[#e6e9ed] px-5 py-4 text-center text-xs text-[#818791] sm:px-8">
        Bhartiya City Nikoo Homes
      </footer>
    </main>
  );
}
