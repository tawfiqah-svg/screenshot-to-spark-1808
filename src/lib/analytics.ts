// Google Ads tag (AW-10945036655).
//
// The bootstrap script is rendered into the document <head> from
// src/routes/__root.tsx so it runs on every page, before the app bundle.
// This module only exposes the helpers the app calls later.

export const GOOGLE_ADS_TAG_ID = "AW-10945036655";

/**
 * Google Ads conversion label for a submitted contact enquiry.
 *
 * Google Ads issues a label per conversion action (Tools & settings ->
 * Measurement -> Conversions -> your action -> "Tag setup"). Paste it here
 * and enquiries are reported as conversions. While it is empty, a generic
 * "generate_lead" event is sent instead so the traffic is still recorded.
 */
export const GOOGLE_ADS_ENQUIRY_LABEL = "";

export const googleAdsTagSrc = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_ADS_TAG_ID}`;

export const googleAdsBootstrap = [
  "window.dataLayer = window.dataLayer || [];",
  "function gtag(){dataLayer.push(arguments);}",
  "gtag('js', new Date());",
  `gtag('config', '${GOOGLE_ADS_TAG_ID}');`,
].join(" ");

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Report a submitted contact enquiry to Google Ads.
 * Safe to call anywhere in the browser: it does nothing if the tag has not
 * loaded, so a blocked or slow tag never breaks the form.
 */
export function trackEnquiryConversion() {
  if (typeof window === "undefined") return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;

  if (GOOGLE_ADS_ENQUIRY_LABEL) {
    gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_TAG_ID}/${GOOGLE_ADS_ENQUIRY_LABEL}`,
    });
  } else {
    gtag("event", "generate_lead", { method: "contact form" });
  }
}
