// TODO: Adicionar configurações do site
export const siteConfig = {
  name: "",
  handle: "",
  title: "",
  shortTitle: "",
  description:
    "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/opengraph-image",
  locale: "pt_BR",
  city: "",
  state: "",
  country: "",
  instagram: "",
  whatsapp: "",
};

export type SiteConfig = typeof siteConfig;
