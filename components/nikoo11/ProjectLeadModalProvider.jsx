"use client";

import { createContext, useCallback, useContext, useState } from "react";
import LeadModal from "@/components/LeadModel";

const ProjectLeadModalContext = createContext(null);

export function ProjectLeadButton({
  ariaLabel,
  children,
  className,
  interest,
  modelBtnLabel = "Send Enquiry",
  modelHeading = "Enquire About Nikoo Homes 11",
  onOpen,
  style,
  title,
}) {
  const openLeadModal = useContext(ProjectLeadModalContext);

  if (!openLeadModal) {
    throw new Error(
      "ProjectLeadButton must be rendered inside ProjectLeadModalProvider.",
    );
  }

  return (
    <button
      aria-label={ariaLabel}
      className={`cursor-pointer ${className || ""}`}
      onClick={() => {
        openLeadModal({ interest, modelBtnLabel, modelHeading });
        if (onOpen) onOpen();
      }}
      style={style}
      title={title}
      type="button"
    >
      {children}
    </button>
  );
}

export default function ProjectLeadModalProvider({ children }) {
  const [leadRequest, setLeadRequest] = useState(null);
  const openLeadModal = useCallback((request) => setLeadRequest(request), []);
  const closeLeadModal = useCallback(() => setLeadRequest(null), []);

  return (
    <ProjectLeadModalContext.Provider value={openLeadModal}>
      {children}
      <LeadModal
        isOpen={Boolean(leadRequest)}
        leadInterest={leadRequest?.interest}
        modelBtnLabel={leadRequest?.modelBtnLabel}
        modelHeading={leadRequest?.modelHeading}
        onClose={closeLeadModal}
      />
    </ProjectLeadModalContext.Provider>
  );
}
