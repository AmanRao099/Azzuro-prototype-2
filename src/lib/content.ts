/** Every fact on the page. Source: azzurrohotels.com and olympichotels.com.au, checked 23 Dec 2026. */
export const site = {
  /** Lowest pod bed price. Olympic Hotel costs more. */
  fromPrice: 37,
  rating: "4.7",
  phone: "+61 440 133 104",
  email: "frontdesk@azzurrohotels.com",
  whatsapp: "https://wa.me/61417008030",
  locationsUrl: "https://www.azzurrohotels.com/locations",
  termsUrl: "https://www.azzurrohotels.com/terms-and-conditions",
  olympicTermsUrl: "https://olympichotels.com.au/terms-and-conditions",
  privacyUrl: "https://www.azzurrohotels.com/privacy-and-cookies",
};

export type Location = {
  /** Also used in ad links: ?location=potts-point */
  id: string;
  name: string;
  kind: string;
  text: string;
  walks: string[];
  address: string;
  rating: string;
  reviews: number;
  dinner: boolean;
  /** Takes ?checkIn=YYYY-MM-DD&checkOut=YYYY-MM-DD&guests=N */
  bookingUrl: string;
  alt: string;
};

export const locations: Location[] = [
  {
    id: "darling-harbour",
    name: "Darling Harbour",
    kind: "Pods and private rooms",
    text: "For events, harbour walks and groups of up to 8.",
    walks: ["4 min to Darling Harbour", "11 min to ICC Sydney"],
    address: "22 Allen Street, Pyrmont",
    rating: "4.8",
    reviews: 156,
    dinner: true,
    bookingUrl: "https://www.azzurrohotels.com/properties/darling-harbour",
    alt: "Pod room with a rug, a plant and curtained beds",
  },
  {
    id: "central-sydney",
    name: "Central Sydney",
    kind: "Pods and private rooms",
    text: "For a first visit, close to trains, food and sights.",
    walks: ["7 min to Central Station", "6 min to Chinatown"],
    address: "90 Wentworth Avenue, Surry Hills",
    rating: "4.7",
    reviews: 212,
    dinner: true,
    bookingUrl: "https://www.azzurrohotels.com/properties/central-sydney",
    alt: "Curtained pod beds beside a window",
  },
  {
    id: "potts-point",
    name: "Potts Point",
    kind: "Pods and private rooms",
    text: "A calmer street with cafes nearby. Some rooms have harbour views.",
    walks: ["7 min to Kings Cross Station", "8 min to Finger Wharf"],
    address: "141-143 Victoria Street, Potts Point",
    rating: "4.8",
    reviews: 127,
    dinner: true,
    bookingUrl: "https://www.azzurrohotels.com/properties/potts-point",
    alt: "City skyline seen from a window at Potts Point",
  },
  {
    id: "olympic",
    name: "Olympic Hotel, Paddington",
    kind: "Private rooms for two",
    text: "A restored 1936 pub with a rooftop terrace, sports bar and restaurant.",
    walks: ["4 min to the SCG", "5 min to Allianz Stadium"],
    address: "308 Moore Park Road, Paddington",
    rating: "4.9",
    reviews: 48,
    dinner: false,
    bookingUrl: "https://olympichotels.com.au/booking",
    alt: "Olympic Hotel on its street corner at sunset",
  },
];

export const rooms = [
  { name: "Mixed pods", text: "The best price. Your own curtain and power point.", where: "All three pod hotels", photo: "room-mixed" },
  { name: "Female pods", text: "Women only, in the same curtained pods.", where: "All three pod hotels", photo: "room-female" },
  { name: "En-suite pods", text: "Pods with a bathroom in the room.", where: "Darling Harbour, Central Sydney", photo: "room-ensuite" },
  { name: "Private rooms", text: "A door to close, for two people or a group.", where: "All four hotels", photo: "room-double" },
];

export const questions: { ask: string; answer: string; review?: string }[] = [
  { ask: "Which hotel should I choose?", answer: "Trains and airport links: Central Sydney. Events and groups of up to 8: Darling Harbour. Cafes and harbour views: Potts Point. A private double room near the SCG: Olympic Hotel." },
  { ask: "Will I have privacy in a pod?", answer: "Yes. You share the room, but every pod has a curtain and a charging point next to the bed. Want a door instead? All four hotels have private rooms." },
  { ask: "Is it clean and safe?", answer: "All four hotels are cleaned daily. Our pod hotels also have secure storage, and CCTV in the common areas.", review: "\u201cThe rooms and beds are very clean.\u201d Gabriel Salesa, Google review, Darling Harbour" },
  { ask: "Are there any hidden costs?", answer: "GST is included in every price. At our pod hotels, the price shown for your dates is what you pay. Optional extras during your stay, such as laundry, cost more." },
  { ask: "Is dinner really included?", answer: "Yes, every night at Darling Harbour, Central Sydney and Potts Point. Tell reception by 4pm if you're joining, so the chef cooks enough. Dinner isn't included at Olympic Hotel, but there's a restaurant downstairs." },
  { ask: "Is it good if I'm travelling alone?", answer: "Yes. Dinner at our pod hotels is an easy way to meet people, and you can close your curtain when you want quiet. Central Sydney and Potts Point are strong choices for solo travellers." },
  { ask: "What if my plans change?", answer: "Pod hotel bookings are non-refundable. You pay in full when you book, and we don't refund cancellations, no-shows or early departures. Your rights under Australian Consumer Law still apply. Olympic Hotel's refundable bookings can be cancelled up to 48 hours before check-in." },
  { ask: "When can I check in?", answer: "From 3pm, and check-out at our pod hotels is by 10am. If you arrive there early, we can help with luggage storage and the common areas, subject to availability." },
  { ask: "Who helps me when I arrive?", answer: "Our reception team works remotely and answers on WhatsApp 24 hours a day, for arrival, luggage and directions.", review: "\u201cSofia at the reception screen is kind and helpful!\u201d Eden Gaberial, Google review, Darling Harbour" },
  { ask: "What should I bring?", answer: "Photo ID and a credit card. Guests must be 18 or older. At our pod hotels, private rooms include towels, and in shared rooms you can borrow one for a $7 refundable deposit." },
];
