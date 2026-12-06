import type { Metadata } from "next";
import { ReviewPullQuote } from "@/components/ReviewPullQuote";
import { ServicePage } from "@/components/ServicePage";
import { getClientReview } from "@/lib/reviews";
import { buildMetadata } from "@/lib/seo";
import { assets, alt } from "@/lib/site";

const showerReview = getClientReview("pam-panarese");

export const metadata: Metadata = buildMetadata({
  title: "Baby & Bridal Shower Catering and Venue | Chester County, PA",
  description:
    "Baby shower and bridal shower catering in Chester County, plus an intimate Downingtown venue for up to 50 guests, with brunches, tea parties, and mocktail bars.",
  path: "/shower-catering",
});

export default function ShowerCateringPage() {
  return (
    <ServicePage
      path="/shower-catering"
      serviceName="Baby & Bridal Shower Catering"
      serviceDescription="Baby and bridal shower catering and an intimate Downingtown venue for up to 50 guests, serving Chester County and the Main Line."
      eyebrow="Shower catering"
      title="Baby & bridal showers, beautifully done"
      lead="Brunches, tea parties, and garden-party menus at your home, your venue, or ours."
      heroImage={{
        src: assets.julyFlowerAppetizerCups,
        alt: alt.julyFlowerAppetizerCups,
      }}
      coverage={{
        eyebrow: "Shower styles",
        title: "Every kind of shower",
        items: [
          "Baby showers",
          "Bridal showers",
          "Couples showers",
          "Brunch menus",
          "Tea parties",
          "Mocktail bars",
          "Grazing tables & passed bites",
          "Dessert displays",
          "Venue for up to 50 guests",
        ],
      }}
      detail={{
        image: {
          src: assets.julyEventTableSetting,
          alt: alt.julyEventTableSetting,
        },
        eyebrow: "Need a place too?",
        title: "Host it at the Dragonfly event space",
        paragraphs: [
          "Our warm, intimate Downingtown room seats up to 50 guests and is a favorite for showers and tea parties. Pair it with catering and there is nothing to haul, set up, or clean.",
          "Prefer home or another venue? We bring the menu, service, and setup to you anywhere in Chester County and along the Main Line.",
        ],
      }}
      faqs={[
        {
          question: "Do you have a venue for baby and bridal showers?",
          answer:
            "Yes. The Dragonfly event space in Downingtown hosts showers, tea parties, and brunches for up to 50 guests.",
        },
        {
          question: "What do you serve at a shower?",
          answer:
            "Popular choices include brunch spreads, tea sandwiches and passed bites, grazing tables, seasonal salads, dessert displays, and mocktail bars. Every menu is custom.",
        },
        {
          question: "Can I see sample shower menus?",
          answer:
            "Yes. Our Showers, Brunches & Private Dinners sample menus include real baby shower and brunch menus.",
        },
      ]}
      finalCta={{
        title: "Let's plan a shower to remember",
        copy: "Share the date, guest count, and whether you need our space, and we'll send a custom proposal.",
      }}
    >
      <ReviewPullQuote
        review={showerReview}
        quote="The food and presentation were both excellent and his servers very professional and warm."
        placement="shower-review"
      />
    </ServicePage>
  );
}
