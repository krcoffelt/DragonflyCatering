import type { Metadata } from "next";
import { ReviewPullQuote } from "@/components/ReviewPullQuote";
import { ServicePage } from "@/components/ServicePage";
import { getClientReview } from "@/lib/reviews";
import { buildMetadata } from "@/lib/seo";
import { assets, alt } from "@/lib/site";

const grazingReview = getClientReview("robbe-healey");

export const metadata: Metadata = buildMetadata({
  title: "Grazing Tables & Charcuterie Catering | Chester County, PA",
  description:
    "Abundant grazing tables, charcuterie and cheese displays, and appetizer spreads for parties, showers, weddings, and corporate events in Chester County.",
  path: "/grazing-tables",
});

export default function GrazingTablesPage() {
  return (
    <ServicePage
      path="/grazing-tables"
      serviceName="Grazing Tables & Charcuterie"
      serviceDescription="Grazing tables, charcuterie and cheese displays, and appetizer spreads for events across Chester County and the Main Line."
      eyebrow="Grazing tables"
      title="Grazing tables guests gather around"
      lead="Abundant charcuterie, cheese, seasonal produce, and chef-made bites, arranged to be the centerpiece of the room."
      heroImage={{
        src: assets.julyGrazingTableEvent,
        alt: alt.julyGrazingTableEvent,
      }}
      coverage={{
        eyebrow: "On the table",
        title: "Abundant, seasonal, and made in-house",
        items: [
          "Charcuterie & cured meats",
          "Local & specialty cheeses",
          "Seasonal fruit & crudités",
          "Dips, spreads & breads",
          "Chef-made bites & skewers",
          "Vegetarian & vegan displays",
          "Dessert grazing tables",
          "Brunch grazing spreads",
          "Paired with passed appetizers",
        ],
      }}
      detail={{
        image: {
          src: assets.galleryGrazingTable,
          alt: alt.galleryGrazingTable,
        },
        eyebrow: "More than a board",
        title: "A display that feeds the whole party",
        paragraphs: [
          "A grazing table keeps guests moving and talking, which makes it a favorite for cocktail parties, showers, engagement parties, open houses, and corporate receptions.",
          "Pair it with passed appetizers or a buffet for a full meal, or let it carry a shorter reception on its own. We size every display to your guest count and event length.",
        ],
      }}
      faqs={[
        {
          question: "How many guests can a grazing table serve?",
          answer:
            "Grazing tables scale from intimate gatherings to full rooms. We size the display to your guest count, the time of day, and whether other food is being served.",
        },
        {
          question: "Can a grazing table replace a full meal?",
          answer:
            "For a shorter reception or an afternoon event, yes. For a dinner-time event, we usually pair it with passed bites, stations, or a buffet.",
        },
        {
          question: "Can you make a vegetarian or allergy-aware grazing table?",
          answer:
            "Yes. Displays can be fully vegetarian or vegan, and allergy-aware items can be prepared and placed separately.",
        },
      ]}
      finalCta={{
        title: "Make the table the centerpiece",
        copy: "Tell us your date, guest count, and occasion, and we'll design a grazing display around it.",
      }}
    >
      <ReviewPullQuote
        review={grazingReview}
        quote="Excellent food, beautifully presented, and never ‘plug and play.’ They are simply outstanding!"
        placement="grazing-review"
      />
    </ServicePage>
  );
}
