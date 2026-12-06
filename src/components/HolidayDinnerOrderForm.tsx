"use client";

import { useRef, useState, type FormEvent } from "react";
import { events } from "@/lib/analytics";
import {
  formatHolidayPrice,
  holidayDinner,
  holidayOrderTotal,
  type HolidayDinnerItem,
  type HolidayFulfillment,
} from "@/lib/holiday-dinner";
import { site } from "@/lib/site";

type DinnerItem = Omit<HolidayDinnerItem, "quantity"> & { id: number; quantity: string };
const firstItem: DinnerItem = { id: 1, quantity: "2", soup: "bacon", entree: "beef" };
const inputClass = "mt-2 min-h-12 w-full rounded border border-plum/25 bg-warmwhite px-3 py-2 text-base text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal";
const headingClass = "font-display text-3xl leading-tight text-plum";
const choiceClass = "flex min-h-12 cursor-pointer items-start gap-2 rounded border border-plum/20 bg-warmwhite px-3 py-2.5 text-sm leading-5 text-plum transition-colors hover:border-royal/60 has-checked:border-royal has-checked:bg-[#f6eff8]";
const soups = {
  bacon: "Potato leek with crispy bacon",
  vegetarian: "Vegetarian potato leek with fried leeks",
} satisfies Record<HolidayDinnerItem["soup"], string>;
const entrees = {
  beef: "Braised short rib Wellington",
  portobello: "Vegan, gluten-free portobello Wellington",
} satisfies Record<HolidayDinnerItem["entree"], string>;

export function HolidayDinnerOrderForm() {
  const [items, setItems] = useState([firstItem]);
  const [fulfillment, setFulfillment] = useState<HolidayFulfillment>("pickup");
  const [status, setStatus] = useState<"editing" | "submitting" | "received">("editing");
  const [error, setError] = useState("");
  const nextId = useRef(2);
  const pending = useRef(false);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const dinners = items.map(({ quantity, soup, entree }) => ({ quantity: Number(quantity), soup, entree }));
  const validQuantities = dinners.every(({ quantity }) => Number.isSafeInteger(quantity) && quantity > 0);
  const { headcount, subtotal, delivery, total } = holidayOrderTotal(dinners, fulfillment);
  const minimumMet = validQuantities && Number.isSafeInteger(total) && headcount >= holidayDinner.minimumGuests;

  function updateItem(id: number, change: Partial<Omit<DinnerItem, "id">>) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...change } : item));
  }

  function addItem() {
    const id = nextId.current++;
    setItems((current) => [...current, { ...firstItem, id, quantity: "1" }]);
    window.requestAnimationFrame(() => document.getElementById(`dinner-quantity-${id}`)?.focus());
  }

  function removeItem(id: number) {
    setItems((current) => current.filter((item) => item.id !== id));
    document.getElementById("add-dinner")?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || !minimumMet) return;

    const data = new FormData(event.currentTarget);
    data.set("items", JSON.stringify(dinners));
    pending.current = true;
    setStatus("submitting");
    setError("");

    try {
      const response = await fetch("/api/holiday-order", { method: "POST", body: data });
      const result = await response.json();
      if (!response.ok || result.received !== true) {
        throw new Error(result.error ?? "We couldn’t confirm receipt. Please call before submitting again.");
      }
    } catch (cause) {
      setError(cause instanceof TypeError || cause instanceof SyntaxError || !(cause instanceof Error)
        ? "We couldn’t confirm receipt. Please call before submitting again."
        : cause.message);
      setStatus("editing");
      pending.current = false;
      return;
    }

    setStatus("received");
    events.formSubmit(holidayDinner.formName);
    window.requestAnimationFrame(() => confirmationRef.current?.focus());
  }

  if (status === "received") {
    return (
      <div ref={confirmationRef} role="status" tabIndex={-1} className="scroll-mt-28 border-t border-gold bg-warmwhite p-6 sm:p-9">
        <h3 className={headingClass}>Your order was received.</h3>
        <p className="mt-3 text-charcoal">
          {headcount} dinners for {fulfillment}, {formatHolidayPrice(total)}{delivery > 0 ? " estimated total" : " total"}.
          Dragonfly Catering will contact you to confirm the details.
        </p>
      </div>
    );
  }

  return (
    <form aria-label="Holiday dinner order" method="post" action="/api/holiday-order" onSubmit={submit}>
      <div hidden aria-hidden="true">
        <label>Leave this field empty<input name="bot-field" type="text" autoComplete="off" tabIndex={-1} /></label>
      </div>

      <fieldset disabled={status === "submitting"} className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-16">
        <legend className="sr-only">Holiday dinner order details</legend>
        <div className="min-w-0">
          <h3 className={headingClass}>Dinner selections</h3>
          <p className="mt-2 leading-7 text-charcoal/80">Everyone in a group gets the same soup and Wellington. Add a group for each different combination.</p>
          <div className="mt-5 space-y-4">
            {items.map((item, index) => (
              <fieldset key={item.id} aria-labelledby={`dinner-item-${item.id}`} className="min-w-0 border border-plum/15 bg-warmwhite p-4 sm:p-5">
                <div className="flex min-h-9 items-center justify-between gap-3">
                  <h4 id={`dinner-item-${item.id}`} className="font-display text-xl text-plum">Dinner group {index + 1}</h4>
                  {items.length > 1 && (
                    <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove dinner group ${index + 1}`} className="min-h-11 px-2 text-sm font-semibold text-royal underline underline-offset-4">
                      Remove
                    </button>
                  )}
                </div>
                <label className="mt-2 block text-sm font-medium text-plum" htmlFor={`dinner-quantity-${item.id}`}>
                  How many people would you like to feed?
                </label>
                <input id={`dinner-quantity-${item.id}`} type="number" inputMode="numeric" min="1" step="1" required value={item.quantity}
                  onChange={(event) => updateItem(item.id, { quantity: event.target.value })} className={`${inputClass} max-w-32`} />
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <fieldset className="min-w-0">
                    <legend className="text-sm font-semibold text-plum">Soup</legend>
                    <div className="mt-2 grid gap-2">
                      {(["bacon", "vegetarian"] as const).map((soup) => (
                        <label key={soup} className={choiceClass}>
                          <input type="radio" name={`soup-${item.id}`} checked={item.soup === soup}
                            onChange={() => updateItem(item.id, { soup })} className="mt-0.5 shrink-0 accent-royal" />
                          {soups[soup]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="min-w-0">
                    <legend className="text-sm font-semibold text-plum">Wellington</legend>
                    <div className="mt-2 grid gap-2">
                      {(["beef", "portobello"] as const).map((entree) => (
                        <label key={entree} className={choiceClass}>
                          <input type="radio" name={`entree-${item.id}`} checked={item.entree === entree}
                            onChange={() => updateItem(item.id, { entree })} className="mt-0.5 shrink-0 accent-royal" />
                          {entrees[entree]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </fieldset>
            ))}
          </div>
          <button id="add-dinner" type="button" onClick={addItem} className="mt-4 min-h-12 border border-plum px-4 py-2 text-sm font-semibold text-plum transition-colors hover:bg-plum hover:text-warmwhite">
            <span aria-hidden="true">+ </span>Add another dinner group
          </button>

          <fieldset className="mt-10">
            <legend className={headingClass}>Pickup or delivery</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className={`${choiceClass} p-4`}>
                <input type="radio" className="mt-1 accent-plum" name="fulfillment" value="pickup" checked={fulfillment === "pickup"} onChange={() => setFulfillment("pickup")} />
                <span><strong className="mb-1 block font-semibold">Pickup</strong>{holidayDinner.pickupWindow} in Downingtown</span>
              </label>
              <label className={`${choiceClass} p-4`}>
                <input type="radio" className="mt-1 accent-plum" name="fulfillment" value="delivery" checked={fulfillment === "delivery"} onChange={() => setFulfillment("delivery")} />
                <span><strong className="mb-1 block font-semibold">Delivery</strong>{holidayDinner.deliveryWindow} · {formatHolidayPrice(holidayDinner.deliveryFee)} base fee</span>
              </label>
            </div>
            <div hidden={fulfillment !== "delivery"} className="mt-4">
              <label className="block text-sm font-medium text-plum">
                Delivery address
                <textarea name="address" autoComplete="shipping street-address" maxLength={300} rows={2} required={fulfillment === "delivery"} disabled={fulfillment !== "delivery"} className={inputClass} aria-describedby="delivery-address-hint" />
              </label>
              <p id="delivery-address-hint" className="mt-1 text-sm text-charcoal/80">Include any apartment or unit number, city, state, and ZIP code.</p>
            </div>
          </fieldset>

          <fieldset className="mt-10 grid gap-4 sm:grid-cols-2">
            <legend className={headingClass}>Contact details</legend>
            <label className="mt-4 block text-sm font-medium text-plum sm:col-span-2">
              Full name<input name="fullName" type="text" required maxLength={120} autoComplete="name" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-plum">
              Email address<input name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-plum">
              Phone number<input name="phone" type="tel" required maxLength={40} autoComplete="tel" className={inputClass} />
            </label>
          </fieldset>
        </div>

        <aside aria-label="Order summary" className="border-t-2 border-gold bg-warmwhite p-6 sm:p-7 lg:sticky lg:top-28">
          <h3 className={headingClass}>Order summary</h3>
          <ul className="mt-3 divide-y divide-plum/15 border-b border-plum/15">
            {items.map(({ id, quantity, soup, entree }, index) => (
              <li key={id} className="py-3 text-sm leading-5 text-plum">
                <p className="font-semibold">Dinner group {index + 1}{Number(quantity) > 0 ? ` · ${quantity} ${quantity === "1" ? "person" : "people"}` : ""}</p>
                <p className="mt-1 text-charcoal/80">{soups[soup]}<br />{entrees[entree]}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 text-sm text-charcoal" aria-live="polite">
            <div className="flex items-baseline justify-between gap-3">
              <dt>Dinners{validQuantities ? ` (${headcount} × ${formatHolidayPrice(holidayDinner.pricePerPerson)})` : ""}</dt>
              <dd className="font-semibold tabular-nums">{validQuantities ? formatHolidayPrice(subtotal) : "—"}</dd>
            </div>
            {delivery > 0 && (
              <div className="flex items-baseline justify-between gap-3">
                <dt>Base delivery fee</dt><dd className="font-semibold tabular-nums">{formatHolidayPrice(delivery)}</dd>
              </div>
            )}
            <div className="flex items-baseline justify-between gap-3 border-t border-plum/15 pt-4 text-lg font-semibold text-plum">
              <dt>{delivery > 0 ? "Estimated total" : "Order total"}</dt>
              <dd className="tabular-nums">{validQuantities ? formatHolidayPrice(total) : "—"}</dd>
            </div>
          </dl>
          {delivery > 0 && <p className="mt-3 text-sm leading-6 text-charcoal/80">Additional fees may apply beyond {holidayDinner.deliveryRadius} miles. Dragonfly will confirm your delivery total.</p>}
          {error && (
            <p role="alert" className="mt-4 text-sm font-semibold text-[#8a2445]">
              {error} <a className="underline" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            </p>
          )}
          {!minimumMet && <p id="dinner-minimum" className="mt-4 text-sm font-semibold text-plum">Enter whole numbers for at least two people across your order.</p>}
          <button type="submit" disabled={!minimumMet} aria-describedby={!minimumMet ? "dinner-minimum" : undefined} className="mt-5 min-h-12 w-full bg-plum px-5 py-3 text-sm font-semibold text-warmwhite transition-colors hover:bg-royal disabled:cursor-not-allowed disabled:opacity-55">
            {status === "submitting" ? "Sending order…" : "Place holiday dinner order"}
          </button>
          <p className="mt-3 text-sm leading-6 text-charcoal/80">Dragonfly Catering will contact you to confirm your order. Payment is arranged directly with Dragonfly.</p>
        </aside>
      </fieldset>
    </form>
  );
}
