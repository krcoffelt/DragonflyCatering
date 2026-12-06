import Image from "next/image";
import Link from "next/link";
import { PageHero } from "./PageHero";
import { EditorialSplit } from "./EditorialSplit";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ReviewCard } from "./ReviewCard";
import { Faq } from "./Faq";
import { FinalCta } from "./FinalCta";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { getClientReview } from "@/lib/reviews";
import type { TownArea } from "@/lib/service-areas";
import { venues } from "@/lib/site";

const offerings = [
  {
    title: "Weddings, showers & rehearsal dinners",
    copy: "Custom seasonal menus for the celebrations around the wedding day, from the first shower to the morning-after brunch.",
    href: "/wedding-catering-rehearsal-dinners-showers",
  },
  {
    title: "Office lunches & corporate catering",
    copy: "Drop-off lunches, meeting catering, client dinners, and company celebrations with quiet, capable service.",
    href: "/office-lunch-catering",
  },
  {
    title: "Graduation parties",
    copy: "Buffets built for open houses and staggered arrivals, from backyard parties to full family celebrations.",
    href: "/graduation-party-catering",
  },
  {
    title: "Private chef dinners",
    copy: "Restaurant-quality dinners cooked and plated in your home, from date nights to multi-course celebrations.",
    href: "/private-chef-experiences",
  },
  {
    title: "Birthdays & milestones",
    copy: "Birthdays, anniversaries, engagement parties, and family gatherings shaped around the people in the room.",
    href: "/social-events",
  },
  {
    title: "Celebrations of life",
    copy: "Comforting food and gentle, organized service for memorial gatherings, often planned on short notice.",
    href: "/celebration-of-life-catering",
  },
  {
    title: "Event bartending",
    copy: "RAMP-certified bartenders, portable bars, signature cocktails, and elevated mocktails.",
    href: "/event-bartending",
  },
];

/** Shared layout for town-level service area landing pages. */
export function TownCateringPage({ area }: { area: TownArea }) {
  const path = `/service-areas/${area.slug}`;
  const review = getClientReview(area.reviewId);
  const townVenues = venues.filter((venue) =>
    area.venueNames.includes(venue.name),
  );

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
            { name: `${area.town} Catering`, path },
          ]),
          serviceSchema({
            name: `${area.town} Catering`,
            description: area.metaDescription,
            path,
            areaServed: `${area.town}, Pennsylvania`,
          }),
          faqSchema(area.faqs),
        ]}
      />

      <PageHero
        eyebrow={`${area.town} catering`}
        title={area.heroTitle}
        lead={area.heroLead}
        image={area.heroImage}
        secondaryCta={{ label: "View Sample Menus", href: "/sample-menus" }}
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <EditorialSplit
            image={area.introImage}
            imageAspect="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]"
          >
            <Reveal>
              <p className="eyebrow">Catering in {area.town}, PA</p>
              <h2 className="mt-4 font-display text-[42px] leading-[1.02] text-plum sm:text-[54px]">
                {area.introTitle}
              </h2>
              {area.introParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-6 text-[16px] leading-7 text-charcoal/72"
                >
                  {paragraph}
                </p>
              ))}
              <p className="mt-6 text-[14px] leading-6 text-charcoal/68">
                <span className="font-semibold text-plum">Also serving:</span>{" "}
                {area.nearby.join(", ")}.
              </p>
              <Link
                href="/custom-catering"
                className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-royal transition-colors hover:text-plum"
              >
                Explore custom catering <span aria-hidden>↗</span>
              </Link>
            </Reveal>
          </EditorialSplit>
        </div>
      </section>

      <section className="bg-warmwhite py-20 lg:py-28">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <SectionHeading
            eyebrow={`Events we cater in ${area.town}`}
            title="One table or a full room"
            lead="Choose the shape of the event. Dragonfly will write the menu and service plan around your guests and setting."
          />

          <div className="mt-12 divide-y divide-plum/15 border-y border-plum/15">
            {offerings.map((offering, index) => (
              <Reveal key={offering.href} delay={0.04 * index}>
                <Link
                  href={offering.href}
                  className="group grid gap-4 py-7 sm:grid-cols-[0.72fr_1.28fr_auto] sm:items-center sm:gap-8"
                >
                  <h3 className="font-display text-[28px] leading-[1.08] text-plum transition-colors group-hover:text-royal">
                    {offering.title}
                  </h3>
                  <p className="max-w-[620px] text-[14px] leading-6 text-charcoal/68">
                    {offering.copy}
                  </p>
                  <span
                    className="text-royal transition-transform group-hover:translate-x-1"
                    aria-hidden
                  >
                    ↗
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {townVenues.length > 0 && (
        <section className="bg-plum py-20 lg:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <SectionHeading
              eyebrow={`Preferred near ${area.town}`}
              title="Venues we know well"
              lead="Confirmed Dragonfly venue relationships give hosts a thoughtful starting point."
              tone="dark"
            />

            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-8">
              {townVenues.map((venue, index) => (
                <Reveal key={venue.name} delay={0.08 * index}>
                  <a
                    href={venue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden bg-plum">
                      <Image
                        src={venue.image}
                        alt={venue.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                    <div className="border-t border-warmwhite/20 pt-5">
                      <p className="text-[12px] font-semibold uppercase text-gold">
                        {venue.location}
                      </p>
                      <h3 className="mt-2 font-display text-[34px] leading-none text-warmwhite">
                        {venue.name}
                      </h3>
                      <p className="mt-4 max-w-[560px] text-[14px] leading-6 text-warmwhite/68">
                        {venue.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold">
                        Visit venue site <span aria-hidden>↗</span>
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-12 border-t border-warmwhite/20 pt-7">
              <Link
                href="/preferred-venues"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-warmwhite transition-colors hover:text-gold"
              >
                Browse all preferred venues <span aria-hidden>↗</span>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Local logistics"
              title="Prepared for the room before service begins"
              lead="The proposal turns venue details into a clear operating plan, so guests only see the hospitality."
            />
            <div className="mt-10 divide-y divide-plum/15 border-y border-plum/15">
              {[
                ["01", "Access & load-in", "Arrival windows, parking, stairs, elevators, and venue requirements."],
                ["02", "Kitchen & equipment", "Available prep space, power, water, rentals, and portable equipment."],
                ["03", "Service & flow", "Drop-off, buffet, or staffed service, plus guest movement, clearing, and breakdown."],
              ].map(([number, title, copy]) => (
                <Reveal key={number} className="grid gap-3 py-6 sm:grid-cols-[54px_1fr]">
                  <p className="font-display text-[24px] text-royal">{number}</p>
                  <div>
                    <h3 className="font-display text-[24px] text-plum">{title}</h3>
                    <p className="mt-2 text-[14px] leading-6 text-charcoal/68">{copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.08} className="lg:pt-8">
            <ReviewCard review={review} />
            <p className="mt-4 text-[12px] leading-5 text-charcoal/55">
              This review reflects a Dragonfly client experience and is not
              presented as a location-specific {area.town} testimonial.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-warmwhite py-20 lg:py-28">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <Faq
            items={area.faqs}
            eyebrow={`Planning in ${area.town}`}
            title={`${area.town} catering questions`}
          />
        </div>
      </section>

      <FinalCta title={area.finalCta.title} copy={area.finalCta.copy} />
    </>
  );
}
