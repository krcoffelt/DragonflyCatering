import Image from "next/image";
import { HolidayDinnerOrderForm } from "@/components/HolidayDinnerOrderForm";
import { JsonLd } from "@/components/JsonLd";
import { PrimaryButton } from "@/components/verde/VerdePrimitives";
import { analyticsDataAttributes } from "@/lib/analytics";
import { formatHolidayPrice, holidayDinner, holidayEntrees, holidayOrderingHasClosed, holidaySoups } from "@/lib/holiday-dinner";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getFullAddress, getMapSearchUrl, site } from "@/lib/site";

const price = formatHolidayPrice(holidayDinner.pricePerPerson);
const deliveryFee = formatHolidayPrice(holidayDinner.deliveryFee);
const smallTitle = "text-sm font-bold uppercase tracking-[0.12em]";
const sectionTitle = "font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-none text-plum";
const included = [
  { name: "Smoked Gouda mac & cheese" },
  { name: "Brown butter green beans almondine" },
  { name: "Apple cider donut bread pudding", description: "Made with Highland Orchards apples and served with burnt caramel crème anglaise." },
];

export const revalidate = 300;
export const metadata = buildMetadata({
  title: "Dragonfly Holiday Dinner 2026 | Downingtown, PA",
  description: "Dragonfly’s December 23 holiday dinner includes your choice of potato leek soup and Wellington, plus sides and dessert. Downingtown pickup or local delivery.",
  path: holidayDinner.path,
});

export default function HolidayDinnerPage() {
  const closed = holidayOrderingHasClosed();
  const orderOnline = !closed && process.env.HOLIDAY_ORDERS_ENABLED === "true";
  const phoneLink = `tel:${site.phone}`;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Holiday Dinner", path: holidayDinner.path }])} />

      <section className="bg-ivory pt-[88px] lg:pt-24">
        <div className="grid lg:grid-cols-2">
          <div className="flex justify-end">
            <div className="hero-copy w-full px-5 pb-9 pt-9 sm:px-8 sm:pb-12 sm:pt-12 lg:max-w-[720px] lg:py-14 xl:px-11 xl:py-17">
              <p className={`${smallTitle} text-royal`}>
                <time dateTime={holidayDinner.date}>{holidayDinner.shortDate}</time>
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,12.5vw,4rem)] font-medium leading-[0.98] text-plum lg:text-[clamp(3.4rem,6.25vw,7rem)]">
                Dragonfly <span className="block italic text-[#684539]">Holiday Dinner</span>
              </h1>
              <p className="mt-5 max-w-[28rem] text-[16px] leading-7 text-charcoal/85 sm:text-lg">
                A chef-prepared holiday dinner to heat and serve at home, with your choice of soup and Wellington.
              </p>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-plum/20 pt-4 text-plum">
                <p className="text-base font-semibold"><span className="font-display text-3xl">{price}</span> per person</p>
                <p className="text-sm text-charcoal/80">Two-person minimum</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7">
                {!closed && (
                  <PrimaryButton href={orderOnline ? "#order" : phoneLink} location="holiday-dinner-hero" tone="dark">
                    {orderOnline ? "Start your order" : "Call to order"}
                  </PrimaryButton>
                )}
                <a href="#holiday-menu" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-plum underline decoration-plum/35 underline-offset-5 transition-colors hover:text-royal">
                  View the menu <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
          <div className="relative min-h-[10.5rem] overflow-hidden bg-[#d7c5a8] sm:min-h-64 lg:min-h-full">
            <Image
              src={holidayDinner.photo}
              alt={holidayDinner.photoAlt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[center_59%] lg:object-[center_53%]"
            />
          </div>
        </div>
      </section>

      <section aria-label="Pickup and delivery details" className="bg-plum text-warmwhite">
        <div className="vv-container grid sm:grid-cols-2">
          <div className="border-b border-warmwhite/20 py-5 sm:border-b-0 sm:py-6 sm:pr-8">
            <h2 className="font-display text-[1.5rem] leading-tight">Pickup <span aria-hidden="true" className="mx-1 text-gold">·</span> {holidayDinner.pickupWindow}</h2>
            <p className="mt-2 text-sm leading-6">
              <a className="text-warmwhite/90 underline decoration-warmwhite/45 underline-offset-4 hover:text-gold" href={getMapSearchUrl()}>
                {getFullAddress()}
              </a>
            </p>
          </div>
          <div className="py-5 sm:border-l sm:border-warmwhite/20 sm:py-6 sm:pl-8 lg:pl-11">
            <h2 className="font-display text-[1.5rem] leading-tight">Delivery <span aria-hidden="true" className="mx-1 text-gold">·</span> {holidayDinner.deliveryWindow}</h2>
            <p className="mt-2 max-w-[34rem] text-sm leading-6 text-warmwhite/90">
              {deliveryFee} per order within {holidayDinner.deliveryRadius} miles. Delivery is also available farther out, where additional fees may apply.
            </p>
          </div>
        </div>
      </section>

      <section id="holiday-menu" aria-labelledby="holiday-menu-title" className="scroll-mt-24 bg-warmwhite py-12 sm:py-16 lg:py-[4.5rem]">
        <div className="vv-container">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-9">
            <h2 id="holiday-menu-title" className={sectionTitle}>The holiday menu</h2>
            <p className="max-w-[30rem] text-base leading-7 text-charcoal/85">Choose a soup and a Wellington for each guest.</p>
          </div>

          <div className="grid divide-y divide-plum/15 border-y border-plum/15 lg:grid-cols-[0.75fr_1.25fr] lg:divide-x lg:divide-y-0">
            <section aria-labelledby="holiday-soups" className="py-6 lg:pr-9">
              <h3 id="holiday-soups" className={`${smallTitle} mb-4 text-royal`}>Soup</h3>
              <ul className="space-y-4 font-display text-xl leading-7 text-plum">
                {Object.values(holidaySoups).map((soup) => <li key={soup}>{soup}</li>)}
              </ul>
            </section>
            <section aria-labelledby="holiday-entrees" className="py-6 lg:pl-9">
              <h3 id="holiday-entrees" className={`${smallTitle} mb-4 text-royal`}>Wellington</h3>
              <ul className="grid gap-5 sm:grid-cols-2 sm:gap-8">
                {Object.values(holidayEntrees).map(({ name, description }) => (
                  <li key={name}>
                    <h4 className="font-display text-xl leading-snug text-plum">{name}</h4>
                    <p className="mt-2 text-sm leading-6 text-charcoal/85">{description}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="bg-ivory px-5 py-6 sm:px-7 sm:py-7 lg:px-9">
            <h3 className={`${smallTitle} text-royal`}>Included with every dinner</h3>
            <ul className="mt-4 grid gap-3 text-base leading-6 text-plum sm:grid-cols-3 sm:gap-7">
              {included.map(({ name, description }) => (
                <li key={name}>
                  <p className="font-semibold">{name}</p>
                  {description && <p className="mt-1 text-sm text-charcoal/85">{description}</p>}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-charcoal/80">Everything comes packed ready for the oven or easy to warm in a pan. Reheating instructions, fresh herbs, garnishes, and finishing salt are included.</p>
        </div>
      </section>

      <section id="order" aria-labelledby="order-heading" className="scroll-mt-24 border-t border-plum/10 bg-ivory py-12 sm:py-16 lg:py-20">
        <div className="vv-container">
          {orderOnline ? (
            <>
              <h2 id="order-heading" className={sectionTitle}>Build your order</h2>
              <p className="mb-8 mt-3 text-base leading-7 text-charcoal/85">Choose dinner for at least two people, then add pickup or delivery and your contact details.</p>
              <HolidayDinnerOrderForm />
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <h2 id="order-heading" className={sectionTitle}>{closed ? "Holiday ordering has closed" : "Order your holiday dinner"}</h2>
                <p className="mt-3 text-base leading-7 text-charcoal/85">{closed ? "Contact Dragonfly Catering for future catering inquiries." : "Give us a call with your guest count, menu choices, and pickup or delivery preference."}</p>
              </div>
              <a
                {...analyticsDataAttributes("cta_click", { ctaLabel: "Call to order", ctaLocation: "holiday-dinner-order" })}
                href={phoneLink}
                className="inline-flex min-h-12 items-center justify-center bg-plum px-6 py-3 text-base font-semibold text-warmwhite transition-colors hover:bg-royal"
              >
                {site.phoneDisplay}
              </a>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
