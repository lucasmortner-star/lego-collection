// Estate sales, garage sales and local auctions that mention LEGO, found by the weekly
// Thursday check (scheduled task "weekly-lego-estate-sale-check") and shown on
// Possible Buys > Weekend sales. Past sales are removed by the next check.
// Each sale: { id, type: "Estate sale" | "Garage sale" | "Auction", name, source, url,
//   town, address (optional, as listed), days: [{ date: "2026-11-28", hours: "9am–3pm" }],
//   lego: "what the listing says or shows about LEGO", photo: "sales/<id>/01.jpg" (optional),
//   worthTrip: true/false, note: "why it's worth a trip, or not", checked: "2026-11-27" }
const SALES = [
  {
    id: "wilton-estate-lego-shelves",
    type: "Auction",
    name: "Wine, Comfort & Wilton Charm (Executive Estate Auctions online auction, 165 lots)",
    source: "estatesales.net",
    url: "https://www.estatesales.net/CT/Wilton/06897/5195622",
    miles: 19,
    town: "Wilton, CT",
    days: [
      { date: "2027-01-18", hours: "bidding starts closing at 7pm" },
      { date: "2027-01-20", hours: "pickup 3–8pm" }
    ],
    lego: "The LEGO is only in the background of the photos and is NOT listed for sale. Photos 96–99 show two metal shelves holding what looks like a mostly built Star Wars Death Star playset, an X-wing, a couple of built vehicles, a Minecraft-looking fortress (skip) and loose part-built sets and pieces. None of the 165 lot titles mentions LEGO; the photos belong to lots 53 and 54, which are the empty shelving units.",
    photo: "sales/wilton-estate-lego-shelves/01.jpg",
    worthTrip: false,
    note: "Don't bid on the shelves expecting LEGO: the shelf listing says \"No other item in the photo will be included!\" The only angle is asking the seller whether the family would sell the LEGO, especially the Death Star; the listing asks for questions by text to 631-974-9746. Online only on AuctionNinja, 25% buyer's premium, pickup in Wilton Wed Jan 20.",
    checked: "2026-12-24"
  }
];
