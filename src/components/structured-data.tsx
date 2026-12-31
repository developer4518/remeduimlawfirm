import { firm, siteUrl } from "@/lib/content";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function FirmStructuredData() {
  const base = siteUrl();
  if (!base) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LegalService",
            "@id": `${base}/#firm`,
            name: firm.name,
            url: `${base}/`,
            logo: `${base}/brand/remedium-emblem.png`,
            telephone: firm.telephone.replace("tel:", ""),
            email: firm.email,
            hasMap: firm.maps,
            address: {
              "@type": "PostalAddress",
              streetAddress:
                "316 Basement, near DAV Public School, Gagan Vihar, Krishna Nagar",
              addressLocality: "Delhi",
              addressRegion: "Delhi",
              postalCode: "110051",
              addressCountry: "IN",
            },
            areaServed: { "@type": "City", name: "Delhi" },
          },
          {
            "@type": "WebSite",
            "@id": `${base}/#website`,
            url: `${base}/`,
            name: firm.name,
            inLanguage: "en-IN",
            publisher: { "@id": `${base}/#firm` },
          },
        ],
      }}
    />
  );
}

export function BreadcrumbData({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const base = siteUrl();
  if (!base) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...items].map(
          (item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${base}${item.path}`,
          }),
        ),
      }}
    />
  );
}
