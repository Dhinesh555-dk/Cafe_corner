import type { Metadata } from "next";
import { site } from "@/content/site";
import { menuDishCount, menuSections } from "@/content/menu";
import MenuHeader from "@/components/MenuHeader";
import MenuExplorer from "@/components/MenuExplorer";
import Footer from "@/components/Footer";

const pageTitle = "Full Menu — Filter Coffee, Shakes, Momos, Pizza & More";
const pageDescription = `Filter coffee, thick milkshakes, momos, pizza, pasta, fries and desserts — browse all ${menuDishCount} dishes on the Cafe Corner Trichy menu, with prices.`;
const pageUrl = `${site.url}/menu`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/menu" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/menu",
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Golden light inside Cafe Corner, Trichy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/og.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Menu", item: pageUrl },
      ],
    },
    {
      "@type": "Menu",
      "@id": `${pageUrl}#menu`,
      name: "Cafe Corner Menu",
      description: pageDescription,
      url: pageUrl,
      inLanguage: "en-IN",
      provider: { "@id": `${site.url}/#cafe`, "@type": "CafeOrCoffeeShop", name: site.name },
      hasMenuSection: menuSections.map((section) => ({
        "@type": "MenuSection",
        name: section.name,
        description: section.blurb,
        hasMenuItem: section.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(item.nonVeg ? {} : { suitableForDiet: "https://schema.org/VegetarianDiet" }),
          offers: {
            "@type": "Offer",
            price: item.price.toFixed(2),
            priceCurrency: "INR",
          },
        })),
      })),
    },
  ],
};

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, developer-authored structured data.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grain" aria-hidden="true" />
      <MenuHeader />
      <main id="main" className="flex-1">
        <MenuExplorer />
      </main>
      <Footer homeBase="/" />
    </>
  );
}
