import type { FaqItem } from "@/lib/faq";
import { homeFaqs } from "@/lib/faq";
import { menuSections } from "@/lib/menu";
import { areas, geo, hours, links, mapsName, phone, publicName } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Schema `name` uses the Maps listing name “The 90s Club”.
 * `alternateName` carries the H1-friendly name. Stay 1:1 with the Google Business Profile.
 * Never add aggregateRating or review here (SEO handover Part D).
 */
export function restaurantJsonLd() {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "BarOrPub"],
    "@id": `${url}/#restaurant`,
    name: mapsName,
    alternateName: publicName,
    description:
      "Kerala kitchen and retro taproom at Millennium Plaza, Hebbagodi, Hosur Road, Electronic City, Bangalore. Craft beer from Flying Fox. Open daily from noon to midnight.",
    url,
    image: `${url}/photos/food-spread-chilli-chicken-biryani-cocktails-the-90s-club-electronic-city-2400.jpg`,
    telephone: phone.tel,
    servesCuisine: ["Kerala", "Seafood", "Indian", "Chinese"],
    currenciesAccepted: "INR",
    priceRange: "₹400 to ₹1,000 for two",
    acceptsReservations: true,
    foundingDate: "2026-02",
    founder: [
      { "@type": "Person", name: "Akhil Kumar" },
      { "@type": "Person", name: "Sathish" },
    ],
    hasMenu: { "@id": `${url}/menu#menu` },
    menu: `${url}/menu`,
    hasMap: links.directions,
    sameAs: [links.instagram, links.googleListing],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Millennium Plaza, 396/48 Hosur Rd, Dadi Reddy Layout, Veerasandra, Hebbagodi, Electronic City",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560100",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...hours.days],
        opens: hours.opens,
        closes: hours.closes,
      },
    ],
    areaServed: [...areas, "Huskur Gate", "Bommasandra", "Veerasandra"],
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air conditioning",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Indoor seating on the top floor",
        value: true,
      },
    ],
  };
}

/** Site-wide WebSite entity, published by the restaurant. */
export function websiteJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: "The 90s Club",
    publisher: { "@id": `${url}/#restaurant` },
    inLanguage: "en-IN",
  };
}

/** Mirrors a visible FAQ block. Do not add questions that are not on the page. */
export function faqPageJsonLd(faqs: readonly FaqItem[] = homeFaqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** Home › page. Paths have no trailing slash and never a #fragment. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function webPageJsonLd(name: string, path: string, description: string) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}${path}#webpage`,
    url: `${url}${path}`,
    name,
    description,
    isPartOf: { "@id": `${url}/#website` },
    about: { "@id": `${url}/#restaurant` },
    inLanguage: "en-IN",
  };
}

/** Built from lib/menu.ts so prices never drift. */
export function menuJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${url}/menu#menu`,
    name: "The 90s Club food menu",
    inLanguage: "en-IN",
    hasMenuSection: menuSections.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      hasMenuItem: section.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        offers: { "@type": "Offer", price: item.price, priceCurrency: "INR" },
      })),
    })),
  };
}
