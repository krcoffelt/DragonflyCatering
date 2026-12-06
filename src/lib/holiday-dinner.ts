export const holidayDinner = {
  path: "/holiday-dinner",
  formName: "holiday-dinner-order",
  date: "2026-12-23",
  shortDate: "Wednesday, December 23",
  photo: "/assets/dragonfly/photos/july-2026/dragonfly-private-dinner-table.webp",
  photoAlt: "A Dragonfly Catering dinner table set for guests",
  pickupWindow: "Noon to 2 PM",
  deliveryWindow: "Noon to 6 PM",
  closesAt: new Date("2026-12-23T12:00:00-05:00"),
  pricePerPerson: 45,
  minimumGuests: 2,
  deliveryFee: 25,
  deliveryRadius: 20,
};

export const holidaySoups = {
  bacon: "Potato leek soup garnished with crispy bacon",
  vegetarian: "Vegetarian potato leek soup garnished with fried leeks",
};

export const holidayEntrees = {
  beef: {
    name: "Deconstructed Braised Short Rib Beef Wellington",
    description: "Braised short rib with mushroom duxelles and red wine demi-glace, served with flaky puff pastry.",
  },
  portobello: {
    name: "Vegan, Gluten-Free Deconstructed Wellington",
    description: "Herb-roasted portobello mushrooms with roasted vegetable red wine demi-glace, served with vegan, gluten-free puff pastry.",
  },
};

export type HolidayDinnerItem = {
  quantity: number;
  soup: keyof typeof holidaySoups;
  entree: keyof typeof holidayEntrees;
};

export type HolidayFulfillment = "pickup" | "delivery";

export function holidayOrderingHasClosed(now = new Date()) {
  return now >= holidayDinner.closesAt;
}

export function holidayOrderTotal(items: readonly HolidayDinnerItem[], fulfillment: HolidayFulfillment) {
  const headcount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = headcount * holidayDinner.pricePerPerson;
  const delivery = fulfillment === "delivery" ? holidayDinner.deliveryFee : 0;
  return { headcount, subtotal, delivery, total: subtotal + delivery };
}

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatHolidayPrice(value: number) {
  return dollars.format(value);
}
