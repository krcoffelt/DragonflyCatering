import type { Metadata } from "next";
import { ReviewPullQuote } from "@/components/ReviewPullQuote";
import { ServicePage } from "@/components/ServicePage";
import { getClientReview } from "@/lib/reviews";
import { buildMetadata } from "@/lib/seo";
import { assets, alt } from "@/lib/site";

const memorialReview = getClientReview("christine-soriano");

export const metadata: Metadata = buildMetadata({
  title: "Celebration of Life & Funeral Luncheon Catering | Chester County",
  description:
    "Caring, organized catering for celebrations of life, memorial gatherings, and funeral luncheons in Downingtown and across Chester County, often on short notice.",
  path: "/celebration-of-life-catering",
});

export default function CelebrationOfLifeCateringPage() {
  return (
    <ServicePage
      path="/celebration-of-life-catering"
      serviceName="Celebration of Life Catering"
      serviceDescription="Catering for celebrations of life, memorial gatherings, and funeral luncheons across Chester County and the Main Line."
      eyebrow="Celebration of life catering"
      title="Comforting food for the people gathered to remember"
      lead="Gentle, organized catering for memorial gatherings, so your family can focus on each other."
      heroImage={{
        src: assets.julyEventTableSetting,
        alt: alt.julyEventTableSetting,
      }}
      coverage={{
        eyebrow: "How we help",
        title: "Care, on your timeline",
        items: [
          "Celebrations of life",
          "Funeral & memorial luncheons",
          "Repast gatherings at home",
          "Gatherings at a venue or church hall",
          "Our Downingtown event space for up to 50",
          "Private chef memorial dinners",
          "Buffet or drop-off service",
          "Favorite family recipes",
          "Short-notice planning",
        ],
      }}
      detail={{
        image: {
          src: assets.julyPrivateDinnerGuests,
          alt: alt.julyPrivateDinnerGuests,
        },
        eyebrow: "One less thing to carry",
        title: "We take care of the details",
        paragraphs: [
          "These gatherings often come together in days, not months. Tell us the date, the place, and roughly how many people, and we will handle the menu, setup, service, and cleanup.",
          "If there was a dish your loved one was known for, we are glad to build it into the menu. Gather at home, at your venue, or in our intimate Downingtown event space.",
        ],
      }}
      faqs={[
        {
          question: "Can you cater a celebration of life on short notice?",
          answer:
            "We understand these events often come together quickly. Reach out and we'll do everything we can to accommodate your timeline with care.",
        },
        {
          question: "Can we hold the gathering at Dragonfly?",
          answer:
            "Yes. Our Downingtown event space hosts up to 50 guests and can be paired with catering, so there is nothing to set up or clean at home.",
        },
        {
          question: "What kind of food works for a memorial gathering?",
          answer:
            "Comforting, easy-to-eat dishes served buffet style are most common, with lighter options and desserts. We are also happy to include a family recipe.",
        },
      ]}
      finalCta={{
        title: "We're here to help",
        copy: "Share the date, location, and guest count, and we'll take care of the food with care.",
      }}
    >
      <ReviewPullQuote
        review={memorialReview}
        quote="The food was delicious and Matt was a true pleasure to work with!"
        placement="celebration-of-life-review"
      />
    </ServicePage>
  );
}
