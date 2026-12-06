import type { FaqItem } from "@/components/Faq";
import { assets, alt } from "./site";

export type TownArea = {
  slug: string;
  town: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroLead: string;
  heroImage: { src: string; alt: string; position?: string };
  introTitle: string;
  introParagraphs: string[];
  introImage: { src: string; alt: string };
  nearby: string[];
  /** Venue names from `venues` in site.ts to feature on the page. */
  venueNames: string[];
  reviewId: string;
  faqs: FaqItem[];
  finalCta: { title: string; copy: string };
};

const bookingFaq = (town: string): FaqItem => ({
  question: `How far ahead should we book catering in ${town}?`,
  answer:
    "Reach out as soon as you have a date and an approximate guest count. Spring, graduation season, fall weekends, and December fill first, while smaller weekday gatherings often have more flexibility.",
});

export const townAreas: TownArea[] = [
  {
    slug: "west-chester-catering",
    town: "West Chester",
    metaTitle: "Catering in West Chester, PA | Dragonfly Catering",
    metaDescription:
      "Chef-led catering in West Chester, PA for weddings, showers, graduation parties, office lunches, private chef dinners, and celebrations of every size.",
    heroTitle: "West Chester catering, cooked by a chef you know",
    heroLead:
      "Custom seasonal menus and warm, polished service for homes, offices, and venues in West Chester and the surrounding townships.",
    heroImage: {
      src: assets.galleryCateredBuffetGuests,
      alt: alt.galleryCateredBuffetGuests,
      position: "center 45%",
    },
    introTitle: "A short drive from our kitchen to your West Chester table.",
    introParagraphs: [
      "Dragonfly cooks from its Downingtown kitchen, a short drive from the borough. That keeps hot food hot, lets Chef Matt stay hands-on, and makes West Chester one of the places we cater most comfortably.",
      "We plan backyard graduation parties, borough dinner parties, office lunches, showers, rehearsal dinners, and celebrations of life, with drop-off, buffet, or fully staffed service depending on the day.",
    ],
    introImage: {
      src: assets.julyChefBuffetService,
      alt: alt.julyChefBuffetService,
    },
    nearby: [
      "West Chester Borough",
      "West Goshen",
      "East Goshen",
      "East Bradford",
      "Westtown",
      "Thornbury",
      "Marshallton",
    ],
    venueNames: [],
    reviewId: "robbe-healey",
    faqs: [
      {
        question: "Does Dragonfly cater in West Chester Borough homes?",
        answer:
          "Yes. Borough homes often have tight kitchens, street parking, and stairs, so the proposal plans load-in, equipment, and service style around your space. Many hosts choose a buffet or family-style setup that needs very little kitchen room.",
      },
      {
        question: "Can you cater graduation parties in West Chester?",
        answer:
          "Yes. Graduation parties are a West Chester specialty from May through June. A flexible buffet handles staggered arrivals, and drop-off service keeps costs simple for open-house style parties.",
      },
      {
        question: "Do you cater office lunches and meetings in West Chester?",
        answer:
          "Yes. Dragonfly caters working lunches, board meetings, client dinners, and staff celebrations for West Chester offices, with drop-off or staffed service and recurring lunches as the calendar allows.",
      },
      bookingFaq("West Chester"),
    ],
    finalCta: {
      title: "Planning a gathering in West Chester?",
      copy: "Share your date, guest count, and address. Chef Matt will shape a custom menu and service plan around your space.",
    },
  },
  {
    slug: "exton-catering",
    town: "Exton",
    metaTitle: "Catering in Exton, PA | Dragonfly Catering",
    metaDescription:
      "Exton catering from a Downingtown chef just down Route 30, for corporate lunches, weddings, showers, graduations, and private dinners in Exton and Lionville.",
    heroTitle: "Exton catering from right down the road",
    heroLead:
      "Chef-led menus for Exton offices, homes, and venues, cooked minutes away in our Downingtown kitchen.",
    heroImage: {
      src: assets.galleryPassedAppetizers,
      alt: alt.galleryPassedAppetizers,
      position: "center 50%",
    },
    introTitle: "Your neighborhood caterer on the Route 30 corridor.",
    introParagraphs: [
      "Dragonfly's kitchen and event space sit on Lincoln Highway in Downingtown, just west of Exton. Being this close means easy delivery windows for office lunches, flexible setup times, and a chef who can be at your event early.",
      "Exton hosts call us for company lunches and meetings in the business parks along Route 100 and Route 30, as well as showers, graduation parties, milestone birthdays, and private chef dinners at home.",
    ],
    introImage: {
      src: assets.julyBuffetTeam,
      alt: alt.julyBuffetTeam,
    },
    nearby: [
      "Lionville",
      "Uwchlan",
      "West Whiteland",
      "Chester Springs",
      "Eagle",
      "Whitford",
      "Thorndale",
    ],
    venueNames: ["Cross Gables Estate", "Upland Farm Park"],
    reviewId: "czarlenne-benner",
    faqs: [
      {
        question: "Do you deliver office lunches in Exton?",
        answer:
          "Yes. Exton is one of the closest areas to our kitchen, which makes drop-off lunches, meeting catering, and recurring team meals straightforward to schedule.",
      },
      {
        question: "Which Exton-area venues does Dragonfly work with?",
        answer:
          "Cross Gables Estate in Exton and Upland Farm Park in Chester Springs are both on our preferred venue list. We are also happy to cater at a venue you have already booked.",
      },
      {
        question: "Can we host an Exton event at the Dragonfly event space?",
        answer:
          "Yes. Our intimate Downingtown event space is a short drive from Exton and hosts up to 50 guests for showers, tea parties, private dinners, workshops, and meetings.",
      },
      bookingFaq("Exton"),
    ],
    finalCta: {
      title: "Planning an event in Exton?",
      copy: "Tell us the date, the guest count, and where you are gathering. We will send a custom proposal built around your event.",
    },
  },
  {
    slug: "phoenixville-catering",
    town: "Phoenixville",
    metaTitle: "Catering in Phoenixville, PA | Dragonfly Catering",
    metaDescription:
      "Chef-led catering in Phoenixville, PA for weddings, showers, graduation parties, workshops, corporate events, and private chef dinners.",
    heroTitle: "Phoenixville catering with a chef's touch",
    heroLead:
      "Seasonal, custom menus for Phoenixville homes, studios, and venues, from intimate dinners to full-room celebrations.",
    heroImage: {
      src: assets.galleryGrazingTable,
      alt: alt.galleryGrazingTable,
      position: "center 50%",
    },
    introTitle: "Made for Phoenixville's creative, food-loving crowd.",
    introParagraphs: [
      "Phoenixville hosts care about what is on the plate. Dragonfly writes every menu from scratch around the season, your guests, and any dietary needs, then brings the staffing and service style that fits the room.",
      "We cater showers, rehearsal dinners, graduation parties, team workshops, and private chef dinners across Phoenixville and northern Chester County, and we partner with Work2Gether, which has a Phoenixville location.",
    ],
    introImage: {
      src: assets.julyPrivateDinnerTable,
      alt: alt.julyPrivateDinnerTable,
    },
    nearby: [
      "Kimberton",
      "Schuylkill Township",
      "Charlestown",
      "East Pikeland",
      "Spring City",
      "Mont Clare",
    ],
    venueNames: ["Work2Gether"],
    reviewId: "rikki-myer",
    faqs: [
      {
        question: "Does Dragonfly cater workshops and meetings in Phoenixville?",
        answer:
          "Yes. Dragonfly partners with Work2Gether, which has a Phoenixville location, and caters working lunches, retreats, and workshops at offices and studios across the area.",
      },
      {
        question: "Can you cater a private dinner in a Phoenixville home?",
        answer:
          "Yes. Chef Matt cooks and plates multi-course dinners in your kitchen for date nights, birthdays, and dinner parties, and the team handles cleanup.",
      },
      {
        question: "Do you handle dietary restrictions?",
        answer:
          "Yes. Menus are written from scratch, so vegetarian, vegan, gluten-free, and allergy-aware dishes are planned in from the start rather than added as an afterthought.",
      },
      bookingFaq("Phoenixville"),
    ],
    finalCta: {
      title: "Planning a Phoenixville gathering?",
      copy: "Share your date, guest count, and location. Chef Matt will build a menu and service plan that fits.",
    },
  },
];

export function getTownArea(slug: string) {
  const area = townAreas.find((item) => item.slug === slug);
  if (!area) throw new Error(`Unknown town area: ${slug}`);
  return area;
}
