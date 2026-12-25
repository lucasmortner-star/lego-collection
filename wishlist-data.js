// ========================================
// LEGO Wishlist - Ortner's Collection
// Sets we want to add to the collection
// ========================================
//
// Prices: new (sealed) and used market values for retired sets, MSRP as the
// new price for sets still in production. Nov 9, 2026 values are BrickEconomy
// estimates while BrickLink is down; normally BrickLink 6-month sold averages.

const WISHLIST_DATA = {
  items: [
    // ===== STAR WARS =====
    { setNumber: "75367", name: "Venator-Class Republic Attack Cruiser (UCS)", theme: "Star Wars", category: "STAR WARS", pieces: 5374, retail: 649.99, used: 800, priority: "Medium", notes: "Currently available — MSRP. BrickEconomy New ~$696, Used ~$800 (Nov 9; BrickLink refresh pending)" },
    { setNumber: "75252", name: "Imperial Star Destroyer (UCS)", theme: "Star Wars", category: "STAR WARS", pieces: 4784, retail: 1450, used: 764, priority: "Medium", notes: "Retired — BrickEconomy New ~$1,450, Used ~$764 (Nov 9; BrickLink refresh pending) (was $699.99 MSRP)" },
    { setNumber: "75304", name: "Darth Vader Helmet", theme: "Star Wars", category: "STAR WARS", pieces: 834, retail: 83, used: 69, priority: "Low", notes: "Retired — BrickEconomy New ~$83, Used ~$69 (Nov 9; BrickLink refresh pending) (below MSRP of $79.99)" },
    { setNumber: "75349", name: "Captain Rex Helmet", theme: "Star Wars", category: "STAR WARS", pieces: 854, retail: 69, used: 57, priority: "Low", notes: "Retired Jul 2026 — BrickEconomy New ~$69, Used ~$57 (Nov 9; BrickLink refresh pending) (was $69.99 MSRP)" },
    { setNumber: "75331", name: "The Razor Crest (UCS)", theme: "Star Wars", category: "STAR WARS", pieces: 6187, retail: 720, used: 572, priority: "High", notes: "Retired Dec 2025 — BrickEconomy New ~$720, Used ~$572 (Nov 9; BrickLink refresh pending). We own the smaller 75447 Razor Crest (2026); still want the UCS" },

    { setNumber: "40483", name: "Luke Skywalker's Lightsaber", theme: "Star Wars", category: "STAR WARS", pieces: 173, retail: 157, used: 81, priority: "Low", notes: "2021 gift with purchase (May the 4th). BrickLink 6-month sales (Nov 17): New ~$157, Used ~$81. Buildable hilt on a stand" },
    { setNumber: "5006290", name: "Yoda's Lightsaber", image: "https://cdn.rebrickable.com/media/sets/5006290-1.jpg", theme: "Star Wars", category: "STAR WARS", pieces: 140, retail: 279, used: 127, priority: "Low", notes: "2020 promotional build. BrickLink 6-month sales (Nov 17): New ~$279, Used ~$127. The rarest of the lightsabers" },
    { setNumber: "40730", name: "Luke Skywalker's Lightsaber (2024)", theme: "Star Wars", category: "STAR WARS", pieces: 145, retail: 138, used: 83, priority: "Low", notes: "2024 gift with purchase, a different design from the 2021 one. BrickLink 6-month sales (Nov 17): New ~$138, Used ~$83" },
    { setNumber: "40917", name: "The Darksaber", theme: "Star Wars", category: "STAR WARS", pieces: 278, retail: 42, used: 28, priority: "Low", notes: "2026 gift with purchase (The Mandalorian). BrickLink 6-month sales (Nov 17): New ~$42, Used ~$28" },
    { setNumber: "75222", name: "Betrayal at Cloud City", theme: "Star Wars", category: "STAR WARS", pieces: 2812, retail: 1024, used: 587, priority: "Medium", notes: "Retired 2018 Master Builder Series, 20 minifigs (Lando, Bespin Guard, Han, Leia, Lobot, Vader, Boba Fett and more). BrickLink 6-month sales (Dec 4): New ~$1,024 (30 sold), Used ~$587 (12 sold)" },
    { setNumber: "9526", name: "Palpatine's Arrest", theme: "Star Wars", category: "STAR WARS", pieces: 645, retail: 624, used: 270, priority: "Medium", notes: "Retired 2012 Revenge of the Sith set: Palpatine, Mace Windu, Kit Fisto, Saesee Tiin, Agen Kolar and Anakin. BrickLink 6-month sales (Dec 4): New ~$624 (9 sold), Used ~$270 (18 sold)" },
    { setNumber: "40897", name: "Darth Vader's Lightsaber", theme: "Star Wars", category: "STAR WARS", retail: 92, used: 60, priority: "Low", notes: "2026 gift with purchase. BrickLink 6-month sales (Nov 17): New ~$92, Used ~$60" },

    // ===== STAR WARS: BATTLE OF GEONOSIS (sets + minifigs, added Dec 22, 2026) =====
    { setNumber: "75021", qty: 2, name: "Republic Gunship", theme: "Star Wars", category: "SW GEONOSIS FIGS", pieces: 1175, retail: 1085.48, used: 586, priority: "Medium", notes: "Two copies. Retired 2013 Geonosis gunship: Anakin (Padawan), Padmé (Geonosis Arena), Obi-Wan, Clone Captain, Clone Pilot and 2 super battle droids per set. BrickLink 6-month sales (Dec 22): New ~$542.74, Used ~$293 each (18 new / 44 used sold)" },
    { setNumber: "7959", name: "Geonosian Starfighter", theme: "Star Wars", category: "SW GEONOSIS FIGS", pieces: 155, retail: 116.95, used: 45.52, priority: "Medium", notes: "Retired 2011 Clone Wars set: Geonosian, Ki-Adi-Mundi and Commander Cody. BrickLink 6-month sales (Dec 22): New ~$116.95 (10 sold), Used ~$45.52 (32 sold). Original MSRP $29.99" },
    { setNumber: "sw0488", type: "M", qty: 1, name: "Anakin Skywalker (Padawan, combed hair)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 46.99, used: 30.52, priority: "Medium", notes: "Arena prisoner, then flies the gunship. BrickLink 6-month sales (Dec 22): New ~$46.99, Used ~$30.52" },
    { setNumber: "sw0490", type: "M", qty: 1, name: "Padmé Amidala (Geonosis Arena)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 70.25, used: 59.4, priority: "Medium", notes: "Torn white arena outfit. BrickLink 6-month sales (Dec 22): New ~$70.25, Used ~$59.40" },
    { setNumber: "sw0472", type: "M", qty: 1, name: "Count Dooku", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 120.98, used: 72.91, priority: "Medium", notes: "White hair, reddish brown cape. BrickLink 6-month sales (Dec 22): New ~$120.98, Used ~$72.91" },
    { setNumber: "sw0468", type: "M", qty: 1, name: "Jango Fett", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 33.05, used: 20.28, priority: "Medium", notes: "BrickLink 6-month sales (Dec 22): New ~$33.05, Used ~$20.28" },
    { setNumber: "sw0844", type: "M", qty: 1, name: "Boba Fett (young)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 46.31, used: 38.51, priority: "Medium", notes: "Medium blue shirt. BrickLink 6-month sales (Dec 22): New ~$46.31, Used ~$38.51" },
    { setNumber: "sw0474", type: "M", qty: 1, name: "Poggle the Lesser", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 59.83, used: 41.72, priority: "Medium", notes: "Geonosian archduke, with wings. BrickLink 6-month sales (Dec 22): New ~$59.83, Used ~$41.72" },
    { setNumber: "sw0381", type: "M", qty: 4, name: "Geonosian Warrior (winged)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 85.16, used: 58.48, priority: "Medium", notes: "A few for the fight scene. BrickLink 6-month sales (Dec 22): New ~$21.29, Used ~$14.62 each" },
    { setNumber: "sw0320", type: "M", qty: 5, name: "Geonosian", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 44.35, used: 29.7, priority: "Medium", notes: "Cheap; a few for the fight scene. BrickLink 6-month sales (Dec 22): New ~$8.87, Used ~$5.94 each" },
    { setNumber: "sw0906", type: "M", qty: 1, name: "Yoda", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 12.85, used: 8.2, priority: "Medium", notes: "Olive green with belt; arrives with the clone army. BrickLink 6-month sales (Dec 22): New ~$12.85, Used ~$8.20" },
    { setNumber: "sw0310", type: "M", qty: 1, name: "Luminara Unduli", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 29.11, used: 18.73, priority: "Medium", notes: "Jedi strike team. BrickLink 6-month sales (Dec 22): New ~$29.11, Used ~$18.73" },
    { setNumber: "sw0309", type: "M", qty: 1, name: "Shaak Ti", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 82.11, used: 43.42, priority: "Medium", notes: "Jedi strike team. BrickLink 6-month sales (Dec 22): New ~$82.11, Used ~$43.42" },
    { setNumber: "sw0422", type: "M", qty: 1, name: "Kit Fisto", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 58.06, used: 40.28, priority: "Medium", notes: "Jedi strike team, with cape. BrickLink 6-month sales (Dec 22): New ~$58.06, Used ~$40.28" },
    { setNumber: "sw1189", type: "M", qty: 1, name: "Clone Trooper (Phase 1)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 10.53, used: 8.99, priority: "Medium", notes: "Printed legs. BrickLink 6-month sales (Dec 22): New ~$10.53, Used ~$8.99" },
    { setNumber: "sw1146", type: "M", qty: 1, name: "Clone Trooper Commander (Phase 1)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 8.01, used: 6.49, priority: "Medium", notes: "Yellow markings. BrickLink 6-month sales (Dec 22): New ~$8.01, Used ~$6.49" },
    { setNumber: "sw0438", type: "M", qty: 1, name: "Clone Trooper Sergeant (Phase 1)", theme: "Star Wars", category: "SW GEONOSIS FIGS", retail: 14.1, used: 8.33, priority: "Medium", notes: "Olive markings. BrickLink 6-month sales (Dec 22): New ~$14.10, Used ~$8.33" },

    // ===== HARRY POTTER =====

    // ===== MARVEL =====
    { setNumber: "76210", name: "Hulkbuster", theme: "Marvel", category: "MARVEL", pieces: 4049, retail: 516, used: 368, priority: "Medium", altBuild: { label: "Alternate build by Ransom_Fern", linkText: "Ransom_Fern's Mark 44 alternate build instructions (Rebrickable)", href: "https://rebrickable.com/mocs/MOC-149429/Ransom_Fern/76210-iron-man-mark-44-hulkbuster-alternate-build/#details", image: "images/moc-149429-hulkbuster.jpg" }, notes: "Retired 2022 display set (Avengers: Age of Ultron), 4,049 pieces, comes with an Iron Man minifig. Plan: build Ransom_Fern's alternate Mark 44 from the same pieces (MOC-149429, uses only this set). BrickLink 6-month sales (Dec 4): New ~$516 (30 sold), Used ~$368 (5 sold). Original MSRP $549.99" },
    { setNumber: "76251", name: "Star-Lord's Helmet", theme: "Marvel", category: "MARVEL", pieces: 602, retail: 86.55, used: 56.58, priority: "Medium", notes: "Retired 2024 display helmet (Guardians of the Galaxy), 602 pieces, display stand with nameplate. BrickLink 6-month sales (Dec 25): New ~$86.55 (23 sold), Used ~$56.58 (5 sold). Original MSRP $79.99" },
    { setNumber: "76223", name: "Nano Gauntlet", theme: "Marvel", category: "MARVEL", pieces: 675, retail: 144.07, used: 81.86, priority: "Medium", notes: "Retired 2024 display piece (Avengers: Endgame, Iron Man's gauntlet), 675 pieces, stand with nameplate. Pairs with our Infinity Gauntlet (76191). BrickLink 6-month sales (Dec 25): New ~$144.07 (47 sold), Used ~$81.86 (23 sold). Original MSRP $69.99" },

    // ===== LORD OF THE RINGS / THE HOBBIT =====
    { setNumber: "79006", name: "The Council of Elrond", theme: "Lord of the Rings", category: "LOTR", pieces: 243, retail: 191, used: 90, priority: "Low", notes: "Retired 2013 — BrickEconomy New ~$191, Used ~$90 (Nov 9; BrickLink refresh pending) (was $19.99 MSRP), Rivendell council scene" },
    { setNumber: "40693", name: "The Fell Beast (Barad-dûr GWP)", theme: "Lord of the Rings", category: "LOTR", pieces: 269, retail: 320, priority: "Medium", used: 246, notes: "Retired June 2024 gift with purchase — BrickEconomy New ~$320, Used ~$246 (Nov 9; BrickLink refresh pending). Nazgûl minifig, poseable wings, Osgiliath ruin base" },
  ]
};
