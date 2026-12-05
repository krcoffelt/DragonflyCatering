import Image from "next/image";
import { HolidayDinnerOrderForm } from "@/components/HolidayDinnerOrderForm";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { PrimaryButton } from "@/components/verde/VerdePrimitives";
import { formatHolidayPrice, holidayDinner, holidayEntrees, holidayOrderingHasClosed, holidaySoups } from "@/lib/holiday-dinner";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getFullAddress, getMapSearchUrl, site } from "@/lib/site";

const dinnerPhoto = "/assets/dragonfly/photos/july-2026/dragonfly-private-dinner-table.webp";
const price = formatHolidayPrice(holidayDinner.pricePerPerson);
const deliveryFee = formatHolidayPrice(holidayDinner.deliveryFee);
const labelClass = "text-sm font-semibold uppercase tracking-[0.14em]";
const headingClass = "font-display text-[40px] leading-[1.04] text-plum sm:text-5xl";

export const revalidate = 300;
export const metadata = buildMetadata({
  title: "Dragonfly Holiday Dinner 2026 | Downingtown, PA",
  description: "Dragonfly’s December 23 holiday dinner includes your choice of potato leek soup and Wellington, plus sides and dessert. Downingtown pickup or local delivery.",
  path: holidayDinner.path,
});

export default function HolidayDinnerPage() {
  const closed = holidayOrderingHasClosed();
  const orderOnline = !closed && process.env.HOLIDAY_ORDERS_ENABLED === "true";

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Holiday Dinner", path: holidayDinner.path }])} />

      <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-plum text-warmwhite lg:min-h-[620px]">
        <Image src={dinnerPhoto} alt="A Dragonfly Catering dinner table set for guests" fill preload sizes="100vw" className="-z-20 object-cover object-[60%_center]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(32,20,29,.94),rgba(32,20,29,.50)_65%,rgba(32,20,29,.18)),linear-gradient(90deg,rgba(32,20,29,.69),transparent_85%)]" />
        <div className="vv-container pb-12 pt-36 sm:pb-16 lg:pb-20">
          <Reveal>
            <p className={`${labelClass} mb-4 text-gold`}>{holidayDinner.serviceDay}</p>
            <h1 className="max-w-3xl font-display text-[clamp(3.3rem,8vw,7rem)] font-medium leading-[0.91]">
              Dragonfly <span className="block italic text-gold">Holiday Dinner</span>
            </h1>
            <p className="mt-6 text-base font-semibold sm:text-lg">{price} per person <span aria-hidden="true">·</span> Two-person minimum per order</p>
            {!closed && (
              <PrimaryButton href={orderOnline ? "#order" : `tel:${site.phone}`} location="holiday-dinner-hero" className="mt-7">
                {orderOnline ? "Start your order" : "Call to order"}
              </PrimaryButton>
            )}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="holiday-menu" className="bg-warmwhite py-14 sm:py-20">
        <div className="vv-container grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div>
            <h2 id="holiday-menu" className={headingClass}>The holiday menu</h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-charcoal/85">
              Enjoy a restaurant-quality holiday dinner at home, at your own pace. Everything comes packed ready for the oven or easy to warm in a pan. We’ll include reheating instructions, fresh herbs, garnishes, and finishing salt so you can add the final touches just before serving.
            </p>
          </div>
          <div className="divide-y divide-plum/15 border-y border-plum/15">
            <div className="py-5">
              <h3 className={`${labelClass} text-royal`}>Soup</h3>
              <ul className="mt-3 space-y-2 text-base leading-7 text-plum">
                {Object.values(holidaySoups).map((soup) => <li key={soup}>{soup}</li>)}
              </ul>
            </div>
            <div className="py-5">
              <h3 className={`${labelClass} text-royal`}>Entrée</h3>
              <ul className="mt-3 space-y-4">
                {Object.values(holidayEntrees).map(({ name, description }) => (
                  <li key={name}>
                    <h4 className="font-semibold text-plum">{name}</h4>
                    <p className="mt-1 leading-7 text-charcoal/85">{description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="py-5">
              <h3 className={`${labelClass} text-royal`}>Every dinner includes</h3>
              <p className="mt-3 leading-7 text-charcoal/85">Smoked Gouda mac &amp; cheese, brown butter green beans almondine, and apple cider donut bread pudding made with Highland Orchards apples and served with burnt caramel crème anglaise.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Pickup and delivery details" className="bg-plum py-10 text-warmwhite sm:py-12">
        <div className="vv-container grid gap-7 sm:grid-cols-2 sm:gap-12 lg:gap-20">
          <div>
            <h2 className={`${labelClass} text-gold`}>Pickup · {holidayDinner.pickupWindow}</h2>
            <p className="mt-3 leading-7">
              <a className="underline decoration-warmwhite/60 underline-offset-4 hover:text-gold" href={getMapSearchUrl()}>{getFullAddress()}</a>
            </p>
          </div>
          <div>
            <h2 className={`${labelClass} text-gold`}>Delivery · {holidayDinner.deliveryWindow}</h2>
            <p className="mt-3 max-w-lg leading-7">{deliveryFee} per order within {holidayDinner.deliveryRadius} miles of our kitchen. We also deliver beyond {holidayDinner.deliveryRadius} miles, and additional fees may apply.</p>
          </div>
        </div>
      </section>

      <section id="order" aria-labelledby="order-heading" className="scroll-mt-20 bg-ivory py-14 sm:py-20">
        <div className="vv-container">
          <h2 id="order-heading" className={headingClass}>{closed ? "Holiday ordering has closed" : "Order your holiday dinner"}</h2>
          <p className="mb-8 mt-4 leading-7 text-charcoal/85">
            {orderOnline ? "Questions about your order? Call " : closed ? "For catering inquiries, call " : "Call Dragonfly Catering at "}
            <a className="font-semibold text-royal underline underline-offset-4" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.
          </p>
          {orderOnline && <HolidayDinnerOrderForm />}
        </div>
      </section>
    </>
  );
}
