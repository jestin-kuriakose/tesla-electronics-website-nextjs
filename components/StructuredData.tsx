import { COMPANY_INFO } from "@/lib/constants";

export default function StructuredData() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://teslaelectronics.ca';

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Tesla Electronics",
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/images/logo/logo-full.png`,
      width: 4953,
      height: 1752,
    },
    image: `${baseUrl}/images/logo/logo-icon.png`,
    description:
      "Tesla Electronics provides comprehensive procurement, consulting, and shipping solutions for mechanical, electrical, and instrumentation products to oil & gas industries worldwide.",
    email: COMPANY_INFO.email,
    telephone: COMPANY_INFO.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kitchener",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      contactType: "Customer Service",
      areaServed: ["CA", "US", "AE", "SA", "KW", "QA"],
      availableLanguage: "English",
    },
    sameAs: [
      // Add your social media URLs here when available
      // "https://www.linkedin.com/company/teslaelectronics",
      // "https://twitter.com/teslaelectronics",
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#localbusiness`,
    name: "Tesla Electronics",
    image: `${baseUrl}/images/logo/logo-icon.png`,
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kitchener",
      addressRegion: "Ontario",
      addressCountry: "Canada",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 43.4516,
      longitude: -80.4925,
    },
    url: baseUrl,
    priceRange: "$$",
    openingHoursSpecification: {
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
      opens: "00:00",
      closes: "23:59",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${baseUrl}/#service`,
    serviceType: "Industrial Procurement and Consulting",
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "Canada",
      },
      {
        "@type": "Country",
        name: "United States",
      },
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
      {
        "@type": "Country",
        name: "Saudi Arabia",
      },
      {
        "@type": "Country",
        name: "Kuwait",
      },
      {
        "@type": "Country",
        name: "Qatar",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Industrial Products and Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Mechanical Products",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Pipes - Seamless and Welded",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Industrial Flanges",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Pipe Fittings",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Industrial Valves",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Electrical Solutions",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Industrial Cables and Wires",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Explosion-Proof Lighting",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Instrumentation",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Seamless Tubes",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Tube Fittings",
              },
            },
          ],
        },
      ],
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: `${baseUrl}/#about`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Services",
        item: `${baseUrl}/#services`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Contact",
        item: `${baseUrl}/#contact`,
      },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Tesla Electronics",
    description:
      "Global industrial procurement and consulting for oil & gas industries",
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
    inLanguage: "en-US",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}
