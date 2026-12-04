"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BadgeCheck,
  House,
  MessageCircle,
  Phone,
  PhoneCall,
  X,
} from "lucide-react";
import { CONTACT_PHONE, CONTACT_WHATSAPP_LINK } from "@/lib/contactInfo";

export default function LeadModal({
  isOpen,
  leadInterest = "General project enquiry",
  onClose,
  modelHeading,
  modelBtnLabel = "Send Enquiry",
}) {
  const [loading, setLoading] = useState(false);
  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    number: "",
    countryCode: "+91",
  });

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLeadData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { name, email, number, countryCode } = leadData;

    try {
      const res = await fetch("/api/send-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          number,
          countryCode,
          interest: leadInterest,
        }),
      });

      if (!res.ok) {
        throw new Error("Lead submission failed");
      }
      alert("Your request has been submitted successfully.");
      setLeadData({
        name: "",
        email: "",
        number: "",
        countryCode: "+91",
      });
      onClose();
    } catch {
      alert("We could not submit your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto px-3 py-3 sm:px-4 sm:py-6">
      <button
        aria-label="Dismiss enquiry dialog backdrop"
        className="absolute inset-0 cursor-pointer bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        type="button"
      />
      <div
        aria-labelledby="lead-modal-title"
        aria-modal="true"
        className="relative z-10 max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-2xl transition-all duration-300 ease-out sm:max-h-[calc(100dvh-3rem)]"
        role="dialog"
      >
        <div className="flex items-center justify-between rounded-t-xl bg-primary px-5 py-4 sm:px-6">
          <h2
            className="flex-1 text-center text-lg font-semibold text-white md:text-xl"
            id="lead-modal-title"
          >
            {modelHeading || "Enquire Now For More Details"}
          </h2>

          <button
            onClick={onClose}
            aria-label="Close enquiry dialog"
            className="ml-4 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition hover:bg-white/15 hover:text-gray-200"
            type="button"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          <div className="hidden flex-col items-center justify-center gap-6 border-r border-gray-100 px-5 py-6 md:flex">
            {[
              { label: "Instant Call Back", Icon: PhoneCall },
              { label: "Plan a Site Visit", Icon: House },
              { label: "Project Details", Icon: BadgeCheck },
            ].map(({ label, Icon }) => (
              <div className="text-center" key={label}>
                <Icon
                  aria-hidden="true"
                  className="mx-auto mb-2 h-9 w-9 text-primary"
                  strokeWidth={1.6}
                />
                <p className="text-xs font-medium text-gray-600">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex-1 px-5 py-5 sm:px-6 sm:py-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <input
                type="text"
                name="name"
                value={leadData.name}
                onChange={handleChange}
                placeholder="Name"
                aria-label="Name"
                required
                className="border-b border-gray-300 pb-2 text-sm text-gray-900 outline-none focus:border-primary"
              />

              <div className="flex gap-2 text-gray-900 border-b border-gray-300 focus-within:border-primary pb-2">
                <select
                  name="countryCode"
                  value={leadData.countryCode}
                  onChange={handleChange}
                  aria-label="Country calling code"
                  className="text-sm outline-none bg-transparent"
                >
                  <option value="+91">+91 (India)</option>
                  <option value="+971">+971 (UAE)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+1">+1 (USA)</option>
                </select>

                <input
                  type="tel"
                  name="number"
                  value={leadData.number}
                  onChange={handleChange}
                  placeholder="Mobile No"
                  aria-label="Mobile number"
                  required
                  className="flex-1 text-gray-900 text-sm outline-none bg-transparent"
                />
              </div>

              <input
                type="email"
                name="email"
                value={leadData.email}
                onChange={handleChange}
                placeholder="E-Mail Address"
                aria-label="Email address"
                className="border-b border-gray-300 pb-2 text-sm text-gray-900 outline-none focus:border-primary"
              />

              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer rounded-md bg-primary py-3 font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : modelBtnLabel || "Send Enquiry"}
              </button>

              <div className="flex gap-3">
                <Link
                  href={CONTACT_WHATSAPP_LINK}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-primary py-2 text-sm text-white"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  WhatsApp
                </Link>

                <Link
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md bg-primary py-2 text-sm text-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}