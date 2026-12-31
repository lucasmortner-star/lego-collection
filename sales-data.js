// Estate sales, garage sales and local auctions that mention LEGO, found by the weekly
// Thursday check (scheduled task "weekly-lego-estate-sale-check") and shown on
// Possible Buys > Weekend sales. Past sales are removed by the next check.
// Each sale: { id, type: "Estate sale" | "Garage sale" | "Auction", name, source, url,
//   town, address (optional, as listed), days: [{ date: "2026-11-28", hours: "9am–3pm" }],
//   lego: "what the listing says or shows about LEGO", photo: "sales/<id>/01.jpg" (optional),
//   worthTrip: true/false, note: "why it's worth a trip, or not", checked: "2026-11-27" }
const SALES = [
  {
    id: "stratford-lego-boost-17101",
    type: "Auction",
    name: "Vintage Audio, Model Trains, Toys & Tools (Revivals online auction, 262 lots)",
    source: "estatesales.net",
    url: "https://www.estatesales.net/CT/Stratford/06614/5199870",
    miles: 18,
    town: "Stratford, CT",
    address: "283b Agawam Dr, Stratford, CT 06614",
    days: [
      { date: "2027-01-13", hours: "bidding starts closing at 7pm" },
      { date: "2027-01-15", hours: "pickup 12–3pm" }
    ],
    lego: "Lot 151 (photo 150): LEGO BOOST Creative Toolbox 17101, the 847-piece coding robot set, in its original box. It's the only LEGO lot. The listing doesn't say whether it is sealed, complete, or includes the motors and hub.",
    photo: "sales/stratford-lego-boost-17101/01.jpg",
    worthTrip: true,
    note: "$0 with no bids on Dec 31. BrickLink sales over the last 6 months average $87 used and $222 new. The seller won't confirm boxed items are sealed, so ask about the hub, motors and missing pieces before bidding; without an answer, about $35 is a sensible limit. Online only on AuctionNinja (search lot 151), 18% buyer's premium plus tax, no shipping. EstateSales.net says it ends Jan 7, but AuctionNinja, where the bidding happens, says Wed Jan 13. The only pickup is Fri Jan 15, 12–3pm.",
    checked: "2026-12-31"
  },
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
