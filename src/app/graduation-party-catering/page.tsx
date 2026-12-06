import type { Metadata } from "next";
import { ReviewPullQuote } from "@/components/ReviewPullQuote";
import { ServicePage } from "@/components/ServicePage";
import { getClientReview } from "@/lib/reviews";
import { buildMetadata } from "@/lib/seo";
import { assets, alt } from "@/lib/site";

const graduationReview = getClientReview("donna-hoster");

export const metadata: Metadata = buildMetadata({
  title: "Graduation Party Catering in Chester County, PA | Dragonfly",
  description:
    "Graduation party catering in Downingtown, West Chester, Exton, and across Chester County, with buffets, BBQ, grazing tables, and drop-off or staffed service.",
  path: "/graduation-party-catering",
});

export default function GraduationPartyCateringPage() {
  return (
    <ServicePage
      path="/graduation-party-catering"
      serviceName="Graduation Party Catering"
      serviceDescription="Graduation party catering with buffets, BBQ, grazing tables, and drop-off or staffed service across Chester County and the Main Line."
      eyebrow="Graduation party catering"
      title="Graduation parties, minus the stress"
      lead="Food that keeps up with an open house, so you can celebrate your graduate instead of refilling trays."
      heroImage={{
        src: assets.galleryGuestsServingGrazingBuffet,
        alt: alt.galleryGuestsServingGrazingBuffet,
      }}
      coverage={{
        eyebrow: "Grad season",
        title: "Built for open houses and backyard parties",
        items: [
          "High school graduation parties",
          "College graduation celebrations",
          "Open-house style parties",
          "Backyard BBQ menus",
          "Buffets & grazing tables",
          "Taco & pasta stations",
          "Desserts & dessert cups",
          "Drop-off or staffed service",
          "Mocktail & bar service",
        ],
      }}
      detail={{
        image: {
          src: assets.julyVegetableSkewers,
          alt: alt.julyVegetableSkewers,
        },
        eyebrow: "Planning tip",
        title: "Book early for May and June",
        paragraphs: [
          "Graduation weekends across Downingtown, West Chester, Exton, and the rest of Chester County fill fast. A flexible buffet handles staggered arrivals, and food is planned to hold well through a long afternoon.",
          "Choose drop-off for an easy, budget-friendly party, or add staff to keep the buffet fresh, clear plates, and handle cleanup while you visit with guests.",
        ],
      }}
      faqs={[
        {
          question: "When should I book graduation party catering?",
          answer:
            "As early as possible. May and June weekends are some of the busiest of the year, so reach out once you have a date and an approximate guest count.",
        },
        {
          question: "What food works best for a graduation open house?",
          answer:
            "A buffet or stations that hold well over several hours, plus a grazing table and easy desserts. Guests arrive at different times, so the menu is planned for steady replenishment rather than one big meal.",
        },
        {
          question: "Do you offer drop-off graduation catering?",
          answer:
            "Yes. Drop-off and a la carte options work well for backyard parties, and staffed service can be added for larger celebrations.",
        },
        {
          question: "Can I see sample graduation menus?",
          answer:
            "Yes. Our Celebrations & Community Events sample menus include graduation, BBQ, and party menus you can use as a starting point.",
        },
      ]}
      finalCta={{
        title: "Celebrate your graduate. We'll handle the food.",
        copy: "Share your date, guest count, and party style, and we'll send a custom graduation menu.",
      }}
    >
      <ReviewPullQuote
        review={graduationReview}
        quote="There were over 100 attendees and everyone loved the food!"
        placement="graduation-review"
      />
    </ServicePage>
  );
}
