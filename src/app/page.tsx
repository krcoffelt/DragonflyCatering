import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { HolidayDinnerPopup } from "@/components/HolidayDinnerPopup";
import { TrustSignal } from "@/components/TrustSignal";
import { Reveal } from "@/components/Reveal";
import { AboutBand } from "@/components/verde/AboutBand";
import { FoodGallery } from "@/components/verde/FoodGallery";
import { MenuBand } from "@/components/verde/MenuBand";
import { DrinksMenu } from "@/components/verde/DrinksMenu";
import { PrivateEventsBand } from "@/components/verde/PrivateEventsBand";
import { ReviewsBand } from "@/components/verde/ReviewsBand";
import { FinalTableCta } from "@/components/verde/FinalTableCta";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { assets, alt, homepageGalleryPhotos } from "@/lib/site";
import { googleReviewsUrl, homepageReviews } from "@/lib/reviews";
import { holidayOrderingHasClosed } from "@/lib/holiday-dinner";

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title:
    "Chester County Caterer in Downingtown, PA | Dragonfly Catering",
  description:
    "Chef-led custom catering, private chef dinners, bartending, and an intimate event space in Downingtown, PA, serving Chester County and the Main Line.",
  path: "/",
});

const faqs = [
  {
    question: "What's included in a catering proposal?",
    answer:
      "Every proposal is written for your event: a custom menu, service style, staffing, setup and breakdown, and clear pricing.",
  },
  {
    question: "How far in advance should we book?",
    answer:
      "Popular spring and fall dates fill early. Reach out as soon as you have a date in mind.",
  },
  {
    question: "Can you accommodate dietary restrictions?",
    answer:
      "Yes. Vegetarian, vegan, gluten-free, and allergy-aware menus are part of nearly every event we cater.",
  },
  {
    question: "Do you travel to our venue?",
    answer:
      "We cater across Downingtown, Chester County, the Main Line, and nearby Pennsylvania communities.",
  },
];

const menuItems = [
  {
    name: "Passed Hors d'Oeuvres",
    detail: "Seasonal canapés designed for mingling, not managing plates.",
  },
  {
    name: "Plated Dinners",
    detail: "Coursed service with chef-led presentation for formal gatherings.",
  },
  {
    name: "Family-Style Service",
    detail: "Shared platters that keep the table warm and conversational.",
  },
  {
    name: "Buffets & Stations",
    detail: "Abundant displays and chef-attended stations for easy guest flow.",
  },
];

const drinkItems = [
  {
    name: "Signature Cocktails",
    detail: "Custom builds designed for your event: named, balanced, memorable.",
  },
  {
    name: "Elevated Mocktails",
    detail: "Zero-proof programs with the same care as the full bar.",
  },
  {
    name: "Wine & Bourbon Pairings",
    detail: "Guided pairings for private chef dinners and seated events.",
  },
];

const eventCards = [
  {
    title: "Showers & Rehearsals",
    copy: "Warm, intimate gatherings with menus built for the people in the room.",
    href: "/wedding-catering-rehearsal-dinners-showers",
  },
  {
    title: "Preferred Venues",
    copy: "Bring Dragonfly to farm estates, intimate rooms, and places you already love.",
    href: "/preferred-venues",
  },
  {
    title: "Corporate & Social",
    copy: "Board dinners, milestones, and parties designed around your guests.",
    href: "/corporate-catering",
  },
];

export default function HomePage() {
  const showHolidayDinner = !holidayOrderingHasClosed();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqSchema(faqs),
        ]}
      />

      <HomeHero showHolidayDinner={showHolidayDinner} />
      {showHolidayDinner && <HolidayDinnerPopup />}

      <TrustSignal />

      <AboutBand
        image={{ src: assets.chefMattPortrait, alt: alt.chefMattPortrait }}
        title={
          <>
            Food is tradition. <br />
            Food is community. <br />
            Food is celebration. <br />
            <em className="text-royal">Food is love.</em>
          </>
        }
        body="That belief guides every menu we create, from weddings and family celebrations to private dinners, corporate events, and meals shared with our community."
        ctaLabel="Read Chef Matt's story"
        ctaHref="/about"
      />

      <FoodGallery slides={homepageGalleryPhotos} />

      <MenuBand
        title="Seasonal & local"
        lead="Every dish on our menus is crafted with carefully selected ingredients, celebrating freshness and the Chester County growing season."
        category="Service styles"
        items={menuItems}
        ctaLabel="View sample menus"
        ctaHref="/sample-menus"
      />

      <DrinksMenu
        title="Cocktails, mocktails & thoughtful pairings."
        lead="RAMP-certified bartenders serve signature cocktails and elevated mocktails with the same care we bring to the kitchen."
        category="Event bartending"
        items={drinkItems}
        image={{ src: assets.mattAppetizerBoard, alt: alt.mattAppetizerBoard }}
        ctaLabel="Request bar service"
        ctaHref="/event-bartending"
      />

      <PrivateEventsBand
        title="Private events at Dragonfly"
        lead="From intimate showers to milestone celebrations, Dragonfly offers a warm setting where every gathering feels personal, polished, and unforgettable."
        image={{ src: assets.guestToast, alt: alt.guestToast }}
        cards={eventCards}
      />

      <section className="bg-plum py-16 sm:py-20">
        <div className="vv-container">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase text-gold">
                Where we cater
              </p>
              <h2 className="mt-4 max-w-[820px] font-display text-[42px] leading-[0.98] text-warmwhite sm:text-[56px] lg:text-[68px]">
                Downingtown, Chester County, the Main Line, and your table.
              </h2>
              <p className="mt-5 max-w-[640px] text-[15px] leading-6 text-warmwhite/70">
                See where Dragonfly travels, the venues we know, and how we
                shape service around each setting.
              </p>
            </div>
            <Link
              href="/service-areas"
              className="inline-flex min-h-12 w-fit items-center justify-center bg-gold px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-warmwhite"
            >
              Explore service areas <span className="ml-2" aria-hidden>↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ReviewsBand
        title="Stories from the table."
        lead="From intimate dinners to wedding weekends, our clients remember how the whole experience felt."
        reviews={homepageReviews}
        ctaLabel="Read all reviews"
        ctaHref="/reviews"
        googleHref={googleReviewsUrl}
      />

      <FinalTableCta title="Your table awaits" />
    </>
  );
}
