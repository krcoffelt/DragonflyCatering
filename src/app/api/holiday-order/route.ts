import {
  formatHolidayPrice,
  holidayDinner,
  holidayEntrees,
  holidayOrderTotal,
  holidayOrderingHasClosed,
  holidaySoups,
  type HolidayDinnerItem,
} from "@/lib/holiday-dinner";
import { site } from "@/lib/site";

function isDinnerItem(item: unknown): item is HolidayDinnerItem {
  if (typeof item !== "object" || item === null) return false;
  const { quantity, soup, entree } = item as Record<string, unknown>;
  return (
    typeof quantity === "number" && Number.isSafeInteger(quantity) && quantity > 0 &&
    typeof soup === "string" && Object.hasOwn(holidaySoups, soup) &&
    typeof entree === "string" && Object.hasOwn(holidayEntrees, entree)
  );
}

export async function POST(request: Request) {
  if (process.env.HOLIDAY_ORDERS_ENABLED !== "true" || holidayOrderingHasClosed()) {
    return Response.json({ error: "Online ordering is closed. Please call Dragonfly Catering for availability." }, { status: 410 });
  }

  let order: FormData;
  try {
    order = await request.formData();
  } catch {
    return Response.json({ error: "We couldn’t read your order. Please try again." }, { status: 400 });
  }

  const field = (name: string) => String(order.get(name) ?? "").trim();
  if (field("bot-field")) return Response.json({ error: "Your order couldn’t be submitted." }, { status: 400 });

  let items: unknown;
  try {
    items = JSON.parse(field("items"));
  } catch {
    return Response.json({ error: "Please review your dinner choices and try again." }, { status: 400 });
  }
  if (!Array.isArray(items) || !items.every(isDinnerItem)) {
    return Response.json({ error: "Please choose a soup, an entrée, and a whole number of guests for each dinner item." }, { status: 400 });
  }

  const fulfillment = field("fulfillment");
  const fullName = field("fullName");
  const email = field("email");
  const phone = field("phone");
  const address = fulfillment === "delivery" ? field("address") : "";
  if (fulfillment !== "pickup" && fulfillment !== "delivery") {
    return Response.json({ error: "Please choose pickup or delivery." }, { status: 400 });
  }
  if (!fullName || fullName.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length > 40 || phone.replace(/\D/g, "").length < 7) {
    return Response.json({ error: "Please enter your name, email address, and phone number." }, { status: 400 });
  }
  if (fulfillment === "delivery" && (!address || address.length > 300)) {
    return Response.json({ error: "Please enter your full delivery address, including city, state, and ZIP." }, { status: 400 });
  }

  const { headcount, subtotal, delivery, total } = holidayOrderTotal(items, fulfillment);
  if (headcount < holidayDinner.minimumGuests || !Number.isSafeInteger(total)) {
    return Response.json({ error: "Please enter a valid order for at least two people." }, { status: 400 });
  }

  const orderSummary = items.map(({ quantity, soup, entree }, index) => (
    `${index + 1}. ${quantity} ${quantity === 1 ? "person" : "people"} | Soup: ${holidaySoups[soup]} | Entrée: ${holidayEntrees[entree].name}`
  )).join("\n");
  const orderTotal = delivery
    ? `${formatHolidayPrice(total)} (${formatHolidayPrice(subtotal)} dinner + ${formatHolidayPrice(delivery)} base delivery; additional fees may apply beyond ${holidayDinner.deliveryRadius} miles)`
    : formatHolidayPrice(total);
  const body = new URLSearchParams({
    "form-name": holidayDinner.formName,
    subject: "New Dragonfly Holiday Dinner Order",
    "bot-field": "",
    fullName,
    email,
    phone,
    fulfillment: fulfillment === "pickup" ? "Pickup" : "Delivery",
    address,
    orderSummary,
    headcount: String(headcount),
    orderTotal,
  });

  // The destination is controlled by the deployment, never by the incoming Host header.
  const inbox = process.env.HOLIDAY_ORDERS_FORM_URL ?? new URL("/__forms.html", site.url);
  try {
    const response = await fetch(inbox, {
      method: "POST",
      body,
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return Response.json({ received: true });
  } catch {
    // Leave the order in the customer's form if the intake service is unavailable.
  }
  return Response.json({ error: "We couldn’t confirm receipt. Please call Dragonfly Catering before submitting again." }, { status: 502 });
}
