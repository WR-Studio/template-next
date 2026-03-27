import { siteConfig } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}#person`,
      name: siteConfig.name,
      jobTitle: "", // TODO: Adicionar cargo
      description: siteConfig.description,
      url: siteConfig.url,
      image: `${siteConfig.url}${siteConfig.ogImage}`,
      sameAs: [
        `https://instagram.com/${siteConfig.instagram}`,
        `https://wa.me/${siteConfig.whatsapp}`,
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.city,
        addressRegion: siteConfig.state,
        addressCountry: siteConfig.country,
      },
      knowsAbout: [
        // TODO: Adicionar knowAbout
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}#website`,
      name: siteConfig.shortTitle,
      url: siteConfig.url,
      inLanguage: "pt-BR",
      publisher: {
        "@id": `${siteConfig.url}#person`,
      },
      potentialAction: {
        "@type": "ContactAction",
        target: `https://wa.me/${siteConfig.whatsapp}`,
        name: "Falar no WhatsApp",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}#service`,
      name: `${siteConfig.shortTitle} - `, // TODO: Adicionar nome do serviço
      description: siteConfig.description,
      areaServed: "BR",
      telephone: `+${siteConfig.whatsapp}`,
      availableLanguage: ["pt-BR"],
      provider: {
        "@id": `${siteConfig.url}#person`,
      },
      url: siteConfig.url,
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
