import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BarOrPub",
        "@id": `${siteOrigin}/#barorpub`,
        name: BUSINESS.name,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: BUSINESS.priceRange,
        servesCuisine: ["American", "Pub Food", "Bar Food"],
        telephone: BUSINESS.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "12:00",
            closes: "23:59",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Pool tables", value: true },
          { "@type": "LocationFeatureSpecification", name: "Karaoke nights", value: true },
          { "@type": "LocationFeatureSpecification", name: "Outdoor seating", value: true },
          { "@type": "LocationFeatureSpecification", name: "Sports TVs", value: true },
          { "@type": "LocationFeatureSpecification", name: "On-site parking", value: true },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#barorpub` },
      },
    ],
  };
}
