import { allServices, audiences, siteConfig, siteUrl } from "@/config/site";

/**
 * Structured data for search engines and AI answer engines.
 *
 * Only claims that the rest of the page also makes are encoded here: the
 * organization, its parent, what it offers and who it serves. No ratings,
 * reviews, awards, addresses or contact points are asserted, because none
 * have been confirmed. Schema types are included because they describe this
 * page — not to inflate a count.
 */

const ORG_ID = `${siteUrl}/#organization`;
const SITE_ID = `${siteUrl}/#website`;
const PAGE_ID = `${siteUrl}/#webpage`;

export function JsonLd() {
  const graph = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: siteConfig.name,
      alternateName: "CauseVille Tech Official",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/android-chrome-512x512.png`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/og-image.png`,
      slogan: siteConfig.tagline,
      description: siteConfig.description,
      parentOrganization: {
        "@type": "Organization",
        name: siteConfig.parentCompany,
        url: siteConfig.parentCompanyUrl,
      },
      areaServed: siteConfig.markets.map((name) => ({
        "@type": "AdministrativeArea",
        name,
      })),
      knowsAbout: [
        "Nonprofit technology",
        "NGO digital transformation",
        "Nonprofit web development",
        "Donation and fundraising platforms",
        "AI and automation for social impact",
        "Nonprofit data security",
      ],
      makesOffer: allServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          serviceType: service.title,
          provider: { "@id": ORG_ID },
          areaServed: siteConfig.markets.map((name) => ({
            "@type": "AdministrativeArea",
            name,
          })),
          audience: audiences.map((audience) => ({
            "@type": "Audience",
            audienceType: audience.title,
          })),
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: siteUrl,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": PAGE_ID,
      url: siteUrl,
      name: siteConfig.title,
      description: siteConfig.description,
      isPartOf: { "@id": SITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en",
      audience: audiences.map((audience) => ({
        "@type": "Audience",
        audienceType: audience.title,
      })),
    },
  ];

  const payload = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      // Serialised from values we control; `<` is escaped so the JSON can
      // never terminate the script element early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
      }}
    />
  );
}
