// Estate sales, garage sales and local auctions that mention LEGO, found by the weekly
// Thursday check (scheduled task "weekly-lego-estate-sale-check") and shown on
// Possible Buys > Weekend sales. Past sales are removed by the next check.
// Each sale: { id, type: "Estate sale" | "Garage sale" | "Auction", name, source, url,
//   town, address (optional, as listed), days: [{ date: "2026-11-28", hours: "9am–3pm" }],
//   lego: "what the listing says or shows about LEGO", photo: "sales/<id>/01.jpg" (optional),
//   worthTrip: true/false, note: "why it's worth a trip, or not", checked: "2026-11-27" }
const SALES = [
  {
    id: "ridgefield-lego-collection-auction",
    type: "Auction",
    name: "Incredible Collection of Lego's (Bluebird Estate Sales online auction, 40 lots)",
    source: "estatesales.net",
    url: "https://www.auctionninja.com/bluebird-estate-sales/sales/details/legos-65.html",
    miles: 15,
    town: "Ridgefield, CT",
    address: "Pickup: Fletchers Storage Facility, 241 Ethan Allen Hwy (Route 7), Ridgefield, CT 06877",
    days: [
      { date: "2026-12-17", hours: "bidding closes from ~7:15pm (lots close one by one)" },
      { date: "2026-12-20", hours: "pickup 10am–1pm" }
    ],
    lego: "A whole LEGO-only estate auction (listed on estatesales.net, bidding on AuctionNinja): a grandfather's built display sets, photographed built then taken apart, sold as-is and not piece-counted; the seller says the multi-level buildings hide minifigs and accessories. Lots include Creator Expert modulars (lots 1–3, 6–8: Town Hall, Pet Shop, Fire Brigade, Bookshop, Detective's Office, Downtown Diner, Police Station, Theater/Museum, with streetscapes), Ninjago City Gardens–style builds (10, 11), Destiny's Bounty (9), Ninjago Movie lot (14), Battle for Ninjago City + Monastery (16), Marvel Sanctum Sanctorum 76218 (12), Ideas Home Alone 21330 (13), Ideas D&D Red Dragon's Tale (15), Star Wars Imperial Light Cruiser + Luke's X-Wing (21), V-19 Torrent (29), Architecture Notre-Dame (26), Apollo 11 Lunar Lander 10266 (31), NASA Shuttle Discovery (23), plus City trains, space, Speed Champions and emergency lots. Skip: Technic Liebherr 42100 (lot 20) and the City & Technic vehicle lot (33); the two Friends lots (18, 19) are low interest. Current bids this morning (12h left): modular lots $53–201, Sanctum $62, Home Alone $95, Star Wars lot $57, Notre-Dame $75, many City/space lots still $5–10.",
    photo: "sales/ridgefield-lego-collection-auction/01.jpg",
    worthTrip: true,
    note: "ONLINE ONLY: bid on AuctionNinja (needs an account; card only), bidding ends TONIGHT Thu Dec 17 from ~7:15pm. 18% buyer's premium on top of the hammer price. Pickup only, Sun Dec 20 10am–1pm in Ridgefield (~15 mi). This morning's bids are early and will jump in the last hour; the sleepers are the $5–10 City train/space/Speed Champions lots and possibly Star Wars lot 21. The retired modulars hold resale value but will likely go near market price. Set a max per lot with the 18% included, and remember the sets aren't inventoried.",
    checked: "2026-12-17"
  }
];
