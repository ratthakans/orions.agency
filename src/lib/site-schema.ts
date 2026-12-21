import { brand, capabilities, services } from "@/data/practice";

/** Site-wide structured data, rendered once in <head> by the root route.
 *
 *  Two kinds of content, kept apart on purpose. The business facts below —
 *  legal name, address, contact points, tax ID — are the studio's and change
 *  rarely. Everything about the offer (slogan, description, what we know, the
 *  services we sell) is computed from src/data/practice.ts, so
 *  renaming a service updates the pages and the structured data together. */
import { contact, SITE_URL } from "@/lib/site";

const [organization, professionalService, website] = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ORIONS",
    "legalName": "ORIONS Creative Co., Ltd.",
    "url": SITE_URL,
    "logo": `${SITE_URL}/favicon.jpg`,
    "founder": {
      "@type": "Person",
      "name": "Ratthakans Suwanphakdee",
      "jobTitle": "Founder & Creative Director"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "246/8 Soi Yothin Phatthana",
      "addressLocality": "Khlong Chan, Bang Kapi",
      "addressRegion": "Bangkok",
      "postalCode": "10240",
      "addressCountry": "TH"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": contact.phone,
      "email": contact.email,
      "contactType": "customer service",
      "availableLanguage": [
        "English",
        "Thai"
      ]
    },
    "foundingDate": "2025",
    "taxID": "0105568063442",
    "areaServed": ["Thailand", "Southeast Asia"],
    "sameAs": [
      "https://www.instagram.com/orions.agency",
      "https://www.facebook.com/orions.agency"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "image": `${SITE_URL}/og-brand.jpg`,
    "url": SITE_URL,
    "telephone": contact.phone,
    "email": contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "246/8 Soi Yothin Phatthana",
      "addressLocality": "Khlong Chan, Bang Kapi",
      "addressRegion": "Bangkok",
      "postalCode": "10240",
      "addressCountry": "TH"
    },
    "areaServed": ["Thailand", "Southeast Asia"],
    "knowsLanguage": [
      "Thai",
      "English"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "ORIONS",
    "url": SITE_URL,
    "inLanguage": "th-TH",
    "publisher": {
      "@type": "Organization",
      "name": "ORIONS",
      "url": SITE_URL
    }
  }
] as Record<string, unknown>[];

const description = `ORIONS is a ${brand.descriptor.toLowerCase()}. ${brand.belief.en}`;

export const siteSchema: Record<string, unknown>[] = [
  {
    ...organization,
    slogan: brand.master,
    description,
    knowsAbout: [...services.map((s) => s.name), ...capabilities.map((c) => c.name)],
  },
  {
    ...professionalService,
    name: `ORIONS — ${brand.descriptor}`,
    description,
    slogan: brand.master,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Core services",
      itemListElement: services.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item.name, url: `${SITE_URL}/services#${item.slug}` },
      })),
    },
  },
  { ...website, alternateName: brand.master, description },
];
