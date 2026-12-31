import type { Metadata } from "next";

export type Language = "fr" | "en";
const domain =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const origin = domain ? new URL(domain).origin : undefined;
const path = { fr: "/", en: "/en" };
export const languages = origin
  ? { fr: origin + "/", en: origin + "/en", "x-default": origin + "/" }
  : undefined;
const copy = {
  fr: {
    title: "Tiana Ismael | Data Analyst et développeur web",
    description:
      "Basé à Antananarivo, je cherche un stage ou une alternance. Découvrez mes analyses avec Python et SQL, mes tableaux de bord Power BI et mes applications React.",
  },
  en: {
    title: "Tiana Ismael | Data Analyst and Web Developer",
    description:
      "Based in Antananarivo and looking for an internship or work-study role. Explore my Python and SQL analyses, Power BI dashboards and React applications.",
  },
};

export function metadataFor(lang: Language): Metadata {
  const { title, description } = copy[lang];
  const url = origin ? origin + path[lang] : undefined;
  const images = origin
    ? [
        {
          url: origin + "/tiana.webp",
          alt: "Tiana Ismael",
          width: 661,
          height: 661,
        },
      ]
    : undefined;
  return {
    title,
    description,
    authors: [{ name: "Tiana Ismael" }],
    alternates: url ? { canonical: url, languages } : undefined,
    openGraph: {
      type: "profile",
      title,
      description,
      url,
      images,
      siteName: "Tiana Ismael",
      locale: lang === "fr" ? "fr_MG" : "en_GB",
    },
    twitter: { card: "summary", title, description, images },
  };
}

export function structuredData(lang: Language) {
  const { title, description } = copy[lang];
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: title,
    description,
    inLanguage: lang,
    url: origin ? origin + path[lang] : undefined,
    mainEntity: {
      "@type": "Person",
      name: "Tiana Ismael",
      jobTitle: "Data & Web Developer",
      image: origin ? origin + "/tiana.webp" : undefined,
      homeLocation: {
        "@type": "City",
        name: "Antananarivo",
        containedInPlace: { "@type": "Country", name: "Madagascar" },
      },
      knowsAbout: [
        "Data analysis",
        "Business Intelligence",
        "Power BI",
        "Python",
        "SQL",
        "React",
        "Next.js",
        "TypeScript",
      ],
      knowsLanguage: ["mg", "fr", "en"],
      sameAs: [
        "https://github.com/Kamil-ismael",
        "https://www.linkedin.com/in/ismael-tiana-825145368/",
      ],
    },
  };
}
