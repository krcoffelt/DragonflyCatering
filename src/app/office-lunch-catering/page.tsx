import type { Metadata } from "next";
import { ReviewPullQuote } from "@/components/ReviewPullQuote";
import { ServicePage } from "@/components/ServicePage";
import { getClientReview } from "@/lib/reviews";
import { buildMetadata } from "@/lib/seo";
import { assets, alt } from "@/lib/site";

const lunchReview = getClientReview("czarlenne-benner");

export const metadata: Metadata = buildMetadata({
  title: "Office Lunch & Drop-Off Catering in Chester County, PA",
  description:
    "Drop-off and staffed office lunch catering for meetings, trainings, teacher luncheons, and recurring team meals in Downingtown, Exton, West Chester, and Malvern.",
  path: "/office-lunch-catering",
});

export default function OfficeLunchCateringPage() {
  return (
    <ServicePage
      path="/office-lunch-catering"
      serviceName="Office Lunch & Drop-Off Catering"
      serviceDescription="Drop-off and staffed lunch catering for offices, schools, meetings, and recurring team meals across Chester County and the Main Line."
      eyebrow="Office lunch catering"
      title="Lunches your team actually looks forward to"
      lead="Chef-made drop-off and staffed lunches for meetings, trainings, and standing team meals."
      heroImage={{
        src: assets.julyChefSaladPlatter,
        alt: alt.julyChefSaladPlatter,
      }}
      coverage={{
        eyebrow: "Working meals",
        title: "From the Monday meeting to the all-hands",
        items: [
          "Drop-off office lunches",
          "Working lunches & meetings",
          "Trainings & workshops",
          "Teacher & staff luncheons",
          "Recurring weekly team meals",
          "Board & leadership lunches",
          "Client meetings",
          "Staff appreciation lunches",
          "Allergy-aware & dietary menus",
        ],
      }}
      detail={{
        image: {
          src: assets.julyBuffetTeam,
          alt: alt.julyBuffetTeam,
        },
        eyebrow: "Beyond the sandwich tray",
        title: "Themed, seasonal, and on time",
        paragraphs: [
          "Every lunch is cooked from scratch in our Downingtown kitchen. Rotate through themes like a Mexican taco bar, an Italian spread, or a Mediterranean table so recurring lunches never feel repetitive.",
          "Choose drop-off with labeled, ready-to-serve dishes, or add staff for setup, service, and cleanup when clients or leadership are in the room.",
        ],
      }}
      faqs={[
        {
          question: "Do you offer drop-off lunch catering?",
          answer:
            "Yes. Drop-off and a la carte options are available for smaller gatherings and working lunches. Food arrives ready to serve with everything labeled, and staffed service can be added when you need it.",
        },
        {
          question: "Can you set up recurring lunches for our office?",
          answer:
            "Yes. We work with teams on recurring lunches and standing events as our boutique calendar allows. Tell us your cadence and we'll design a rotation that stays interesting.",
        },
        {
          question: "Which areas do you deliver office lunches to?",
          answer:
            "We cater office lunches across Chester County and the Main Line, including Downingtown, Exton, West Chester, Malvern, and Phoenixville.",
        },
        {
          question: "Can you handle food allergies and dietary needs?",
          answer:
            "Yes. Vegetarian, vegan, gluten-free, and allergy-aware dishes are planned into the menu from the start, with items prepared separately when allergies require it.",
        },
      ]}
      finalCta={{
        title: "Feed the team something worth talking about",
        copy: "Tell us your headcount, schedule, and any dietary needs, and we'll send a lunch plan that fits.",
      }}
    >
      <ReviewPullQuote
        review={lunchReview}
        quote="Our teachers at school rave about his amazingly delicious food."
        placement="office-lunch-review"
      />
    </ServicePage>
  );
}
