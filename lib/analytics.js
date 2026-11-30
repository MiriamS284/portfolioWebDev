// Ereignisse an Google Analytics, nur wenn im Cookie-Banner zugestimmt wurde.
// Es werden keine personenbezogenen Daten übertragen.
import { sendGAEvent } from "@next/third-parties/google";

const CONSENT_KEY = "cookie_consent";

function hasConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/** Erfolgreiche Kontaktanfrage. In GA4 "generate_lead" als Schlüsselereignis markieren. */
export function trackLead(projectType) {
  if (typeof window === "undefined" || !hasConsent()) return;
  sendGAEvent("event", "generate_lead", {
    form: "contact",
    project_type: projectType || "open",
  });
}
