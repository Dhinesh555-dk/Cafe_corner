import { site } from "@/content/site";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Story from "@/components/Story";
import CoffeeBand from "@/components/CoffeeBand";
import MenuHighlights from "@/components/MenuHighlights";
import Amenities from "@/components/Amenities";
import Party from "@/components/Party";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: "114, North Andar Street",
  addressLocality: "Tiruchirappalli",
  addressRegion: "Tamil Nadu",
  postalCode: "620012",
  addressCountry: "IN",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${site.url}/#cafe`,
  name: "Cafe Corner",
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  image: `${site.url}/images/og.jpg`,
  logo: `${site.url}/icon.svg`,
  telephone: site.phone.tel,
  foundingDate: "2024-05-10",
  servesCuisine: ["Coffee", "Cafe", "Fast Food", "Desserts"],
  priceRange: "₹",
  address: postalAddress,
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
      opens: "11:30",
      closes: "21:30",
    },
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Charging points", value: true },
  ],
  hasMenu: `${site.url}${site.links.menu}`,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Static, developer-authored structured data.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <Ticker />
        <Story />
        <CoffeeBand />
        <MenuHighlights />
        <Amenities />
        <Party />
        <Reviews />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
