// Estate sales, garage sales and local auctions that mention LEGO, found by the weekly
// Thursday check (scheduled task "weekly-lego-estate-sale-check") and shown on
// Possible Buys > Weekend sales. Past sales are removed by the next check.
// Each sale: { id, type: "Estate sale" | "Garage sale" | "Auction", name, source, url,
//   town, address (optional, as listed), days: [{ date: "2026-11-28", hours: "9am–3pm" }],
//   lego: "what the listing says or shows about LEGO", photo: "sales/<id>/01.jpg" (optional),
//   worthTrip: true/false, note: "why it's worth a trip, or not", checked: "2026-11-27" }
const SALES = [
  {
    id: "danbury-wixon-rd-estate-sale",
    type: "Estate sale",
    name: "Danbury Estate Sale: Tons of Cuckoo Clocks, Collectible Toys, Tools, MCM Bedroom Set, Kiln",
    source: "estatesales.net",
    url: "https://www.estatesales.net/CT/Danbury/06811/5183913",
    miles: 11,
    town: "Danbury, CT",
    address: "14 Wixon Rd, Danbury, CT 06811",
    days: [{ date: "2026-12-10", hours: "10am–4pm" }],
    lego: "Text doesn't say LEGO (only 'vintage toys & games, metal Tonkas, Matchbox cars'), but photo 181 shows a boxed 1970s LEGO 'Building Set with People' (grey sorting tray: basic bricks, green baseplates, fences, trees, wheels, one figure) with more loose vintage LEGO piled beside it (red/yellow bricks, fences, baseplates). Normal classic colours, no Friends colours, no Technic. Same table has vintage Kenner Star Wars figures in carry cases and Matchbox cases.",
    photo: "sales/danbury-wixon-rd-estate-sale/01.jpg",
    worthTrip: true,
    note: "TODAY ONLY (Thu Dec 10), 10am–4pm, 'last minute' one-day sale, so go early: toys are the kind of thing that goes first. Cash or Zelle; Venmo/credit +2–3%. Vintage boxed LEGO with its box is worth more than loose bricks; a fair grab is roughly $30–60 for the set plus loose bricks, more only if the pile is big. The Kenner Star Wars figures are a resale bonus if priced low.",
    checked: "2026-12-10"
  }
];
