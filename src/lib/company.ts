export const COMPANY_NAME = "SDS Consulting";
export const COMPANY_LEGAL_NAME = "SDS Consulting LLC";
export const COMPANY_EMAIL = "hr@sdsconsultingservice.com";
export const COMPANY_PHONE_DISPLAY = "+1 614-401-1725";
export const COMPANY_PHONE_TEL = "+16144011725";
export const COMPANY_ADDRESS = "6346 Newcastle Ln, Caledonia, WI 53402";
export const COMPANY_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=6346%20Newcastle%20Ln%2C%20Caledonia%2C%20WI%2053402";

export const companyJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY_NAME,
  legalName: COMPANY_LEGAL_NAME,
  email: COMPANY_EMAIL,
  telephone: COMPANY_PHONE_DISPLAY,
  address: {
    "@type": "PostalAddress",
    streetAddress: "6346 Newcastle Ln",
    addressLocality: "Caledonia",
    addressRegion: "WI",
    postalCode: "53402",
    addressCountry: "US",
  },
  areaServed: "North America",
  url: "/",
};
