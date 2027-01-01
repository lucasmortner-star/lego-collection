// Possible purchases: listings we've looked at (Facebook Marketplace lots and so on).
// Values are BrickLink average used sold prices (last 6 months) unless a note says otherwise.
// miles: approximate driving miles from Newtown, CT (town centre to town centre).
// passedBy: "Alex" (passed with the button or in chat) or "auto" (passed by the daily check), on Passed listings.
// status: "New" (found by the daily Marketplace check, first look only), "Considering", "Offered", "Bought" or "Passed".
// A "New" listing: id, title, url, source, location, listed, asking, checked, status: "New", photos,
// estimate { low, high }, verdict ("Deal", "Fair", "Pass" or "Unsure"), offer (optional), summary, items: [{ what, value: [low, high], note }].
// A passed listing only needs: id, title, url (optional), source, location, asking, checked, status: "Passed",
// photos (the first one is shown) and passReason.
// Each set: figs lists the minifigs the set comes with; seen: true when we spotted it in the listing.
// Listings are passed automatically (passedBy: "auto") when the asking price is at least this
// percent of the estimated used value (midpoint), when the check's verdict is "Pass", or when
// they're shipped instead of local pickup. Change the number to make auto-passing stricter or looser.
const AUTO_PASS_PCT = 85;

const DEALS = [
  {
    "id": "fb-2681130072333196",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/2681130072333196/",
    "source": "Facebook Marketplace",
    "title": "LEGO BrickHeadz lot (Star Wars, Simpsons, Marvel) with a new One Piece Luffy",
    "location": "Southbury, CT",
    "miles": 9,
    "listed": "Listed 2 days ago",
    "asking": 50,
    "checked": "2027-01-01",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Whole lot, with the boxed Luffy on the left"
      },
      {
        "src": "02.jpg",
        "caption": "Close-up of the loose figures and parts"
      },
      {
        "src": "03.jpg",
        "caption": "Krusty, Kylo Ren, Sith Trooper, The Child and the Mandalorian"
      }
    ],
    "estimate": {
      "low": 140,
      "high": 230
    },
    "verdict": "Deal",
    "offer": 45,
    "summary": "About a dozen BrickHeadz figures plus one still in its box (40799 Monkey D. Luffy). Several are retired ones that sell well: Homer and Krusty (41632), Boba Fett (41629), and Luke and Yoda (41627). The grey round build matches the base of 75183 Darth Vader Transformation, with no minifigures. The seller says some are complete and some are not: Boba Fett and Darth Vader are clearly missing parts, and a few look loose. Even valued well below complete prices, $50 is a strong price and it's close by. Ask for any leftover loose parts.",
    "items": [
      {
        "what": "41632 Homer Simpson & Krusty the Clown",
        "value": [
          40,
          60
        ],
        "note": "used average $63 complete"
      },
      {
        "what": "41627 Luke Skywalker & Yoda",
        "value": [
          22,
          35
        ],
        "note": "used average $37; no base seen on Yoda"
      },
      {
        "what": "41629 Boba Fett (incomplete)",
        "value": [
          12,
          28
        ],
        "note": "used average $50 complete"
      },
      {
        "what": "75232 Kylo Ren & Sith Trooper",
        "value": [
          18,
          28
        ],
        "note": "used average $29"
      },
      {
        "what": "40799 Monkey D. Luffy (in box)",
        "value": [
          20,
          30
        ],
        "note": "new average $31; sticker damage on the box front"
      },
      {
        "what": "41607 Gamora and 41606 Star-Lord",
        "value": [
          15,
          25
        ],
        "note": "used averages $14 and $13"
      },
      {
        "what": "41608 Han Solo (probably) and 41619 Darth Vader (incomplete)",
        "value": [
          8,
          20
        ],
        "note": "used averages $14 and $20 complete"
      },
      {
        "what": "75317 The Mandalorian & The Child",
        "value": [
          5,
          8
        ],
        "note": "used average $8"
      },
      {
        "what": "75183 Darth Vader Transformation (base only, no minifigures)",
        "value": [
          6,
          15
        ],
        "note": "used average $34 complete"
      },
      {
        "what": "Han in Carbonite block, dark grey plate with lights, other parts",
        "value": [
          4,
          8
        ],
        "note": "set not identified"
      }
    ]
  },
  {
    "id": "fb-1894829331698089",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1894829331698089/",
    "source": "Facebook Marketplace",
    "title": "Built LEGO display sets: Grogu, ukulele, retro telephone, Tomatohead",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed 2 days ago",
    "asking": 40,
    "checked": "2027-01-01",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All the sets on a table (the only photo)"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 80
    },
    "verdict": "Deal",
    "offer": 30,
    "summary": "Four built sets plus a small cake and a small blue truck: The Child (75318), Tropical Ukulele (31156), Retro Telephone (31174) and Fortnite Tomatohead (77079). Titled complete, but in the one photo the ukulele has no flowers and the phone has no cord. Used prices on these are low, so this is a small deal rather than a big one, and only Grogu is one of our themes. Ask about the missing parts, Grogu's sign and minifigure, and the instruction books.",
    "items": [
      {
        "what": "75318 The Child (Grogu)",
        "value": [
          20,
          27
        ],
        "note": "used average $27; sign and minifigure not seen"
      },
      {
        "what": "31156 Tropical Ukulele (no flowers seen)",
        "value": [
          10,
          17
        ],
        "note": "only 1 used sale, $18"
      },
      {
        "what": "31174 Retro Telephone (no cord seen)",
        "value": [
          11,
          16
        ],
        "note": "used average $17"
      },
      {
        "what": "77079 Fortnite Tomatohead",
        "value": [
          10,
          13
        ],
        "note": "new average $13; no used sales"
      },
      {
        "what": "Small cake and blue truck",
        "value": [
          4,
          7
        ],
        "note": "sets not identified"
      }
    ]
  },
  {
    "id": "fb-30406526122369135",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/30406526122369135/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Millennium Falcon 75375 and AT-AT Driver Helmet 75429 (new)",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Listed 19 hours ago",
    "asking": 110,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Both boxes"
      }
    ],
    "estimate": {
      "low": 115,
      "high": 135
    },
    "verdict": "Fair",
    "passedBy": "auto",
    "passReason": "Asking is about 88% of the estimated value. Both are new and only a little under what they sell for.",
    "summary": "Two new Star Wars display sets in their boxes: $50 for the 75375 Millennium Falcon and $60 for the 75429 AT-AT Driver Helmet. New ones sell on BrickLink for about $54 and $71, so the pair is only a little under market. The seller will consider reasonable offers, so it would take about $75 for the pair to be a deal.",
    "items": [
      {
        "what": "75375 Millennium Falcon (new)",
        "value": [
          50,
          58
        ],
        "note": "new average $54"
      },
      {
        "what": "75429 AT-AT Driver Helmet (new)",
        "value": [
          65,
          77
        ],
        "note": "new average $71"
      }
    ]
  },
  {
    "id": "fb-1204938645245832",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1204938645245832/",
    "source": "Facebook Marketplace",
    "title": "2 bins of LEGO and other building blocks, with a half-built aircraft carrier",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed a day ago",
    "asking": 20,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Two bins with the half-built carrier"
      }
    ],
    "estimate": {
      "low": 5,
      "high": 20
    },
    "verdict": "Pass",
    "passedBy": "auto",
    "passReason": "Asking is about 160% of the estimated value. The main build is a non-LEGO aircraft carrier, and it is a 30-mile drive.",
    "summary": "The main item is a half-built USS Enterprise aircraft carrier, model FC4206, which is not LEGO. The second bin has a shallow layer of mixed grey, black and brown pieces, and we can't tell how much of it is LEGO. Not worth the drive.",
    "items": [
      {
        "what": "Possible LEGO pieces in the blue bin",
        "value": [
          5,
          20
        ],
        "note": "can't tell how much is real LEGO"
      },
      {
        "what": "FC4206 USS Enterprise carrier (not LEGO)",
        "value": [
          0,
          0
        ],
        "note": "not counted"
      }
    ]
  },
  {
    "id": "fb-2216466252332585",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/2216466252332585/",
    "source": "Facebook Marketplace",
    "title": "LEGO Adventurers Pharaoh's Forbidden Ruins 5988 (built, complete, with instructions)",
    "location": "Bridgeport, CT",
    "miles": 20,
    "listed": "Listed 2 days ago",
    "asking": 300,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built set with its minifigures"
      }
    ],
    "estimate": {
      "low": 235,
      "high": 285
    },
    "verdict": "Pass",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. Used ones average $259, so this is over market even in great condition.",
    "summary": "The 1998 Johnny Thunder set, built, with its minifigures, mummy and sarcophagus, printed panels, truck, balloon and original instructions. It looks very clean and the seller says it is complete. Used ones average $259 on BrickLink (25 sales in 6 months), so $300 is over market. A lovely older set, and worth another look if the price drops to about $160.",
    "items": [
      {
        "what": "5988 Pharaoh's Forbidden Ruins (used, with instructions)",
        "value": [
          235,
          285
        ],
        "note": "used average $259"
      }
    ]
  },
  {
    "id": "fb-1667139511856337",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1667139511856337/",
    "source": "Facebook Marketplace",
    "title": "LEGO Pokémon Pikachu and Poké Ball 72152 (new)",
    "location": "Bridgeport, CT",
    "miles": 20,
    "listed": "Listed about an hour ago",
    "asking": 120,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Back of the box (the only photo)"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 150
    },
    "verdict": "Fair",
    "passedBy": "auto",
    "passReason": "Asking is about 87% of the estimated value. Only a little under market, not one of our themes, and the single photo does not show the seals.",
    "summary": "The large 72152 Pikachu set, listed as new. New ones average $147 on BrickLink, so $120 is a little under market. The only photo is the back of the box, so the seals can't be checked. Not one of our themes.",
    "items": [
      {
        "what": "72152 Pikachu and Poké Ball (new)",
        "value": [
          125,
          150
        ],
        "note": "new average $147"
      }
    ]
  },
  {
    "id": "fb-1505405491080630",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1505405491080630/",
    "source": "Facebook Marketplace",
    "title": "LEGO Marvel Ravager Jumpsuit Groot 76341 (sealed, worn box)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed a day ago",
    "asking": 45,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 28,
      "high": 45
    },
    "verdict": "Pass",
    "passedBy": "auto",
    "passReason": "Asking is about 123% of the estimated value. The one recent new sale was $28, and the box is worn.",
    "summary": "A sealed 76341 Groot with creased and crushed box corners. It retails for $59.99 according to the seller, but the only new sale on BrickLink in the last 6 months was $28, so the value is uncertain and the worn box hurts resale.",
    "items": [
      {
        "what": "76341 Ravager Jumpsuit Groot (sealed, box wear)",
        "value": [
          28,
          45
        ],
        "note": "one new sale at $28"
      }
    ]
  },
  {
    "id": "fb-1011560411724456",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1011560411724456/",
    "source": "Facebook Marketplace",
    "title": "LEGO Batman The Batcave 6860 (sealed)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 2 days ago",
    "asking": 225,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 200,
      "high": 235
    },
    "verdict": "Pass",
    "passedBy": "auto",
    "passReason": "Asking is about 103% of the estimated value. New ones average $217, so this is full price.",
    "summary": "A factory-sealed 2012 Batcave with Batman, Bruce Wayne, Robin, Bane and Poison Ivy, marked down from $250 and negotiable. New ones average $217 on BrickLink and used ones $144, so this is full market price for a sealed set.",
    "items": [
      {
        "what": "6860 The Batcave (sealed)",
        "value": [
          200,
          235
        ],
        "note": "new average $217, used average $144"
      }
    ]
  },
  {
    "id": "fb-1053413267098669",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1053413267098669/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Yoda 75255 (built, with instructions, no minifigure)",
    "location": "Hamden, CT",
    "miles": 28,
    "listed": "Listed 2 days ago",
    "asking": 75,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built Yoda with its plaque and instructions"
      }
    ],
    "estimate": {
      "low": 48,
      "high": 62
    },
    "verdict": "Pass",
    "passedBy": "auto",
    "passReason": "Asking is about 136% of the estimated value. Used ones average $60, and this one has no minifigure.",
    "summary": "The big buildable Yoda, assembled, with lightsaber, plaque and instruction book, but no box and no Yoda minifigure. Used ones average $60 on BrickLink, so $75 is over market.",
    "items": [
      {
        "what": "75255 Yoda (used, no minifigure or box)",
        "value": [
          48,
          62
        ],
        "note": "used average $60"
      }
    ]
  },
  {
    "id": "fb-1764438231917454",
    "added": "2027-01-01",
    "url": "https://www.facebook.com/marketplace/item/1764438231917454/",
    "source": "Facebook Marketplace",
    "title": "LEGO Speed Champions Ken Block's '65 Ford Mustang Hoonicorn 77262 (new, sealed)",
    "location": "Shelton, CT",
    "miles": 12,
    "listed": "Listed 14 hours ago",
    "asking": 20,
    "checked": "2027-01-01",
    "status": "Passed",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 19,
      "high": 24
    },
    "verdict": "Fair",
    "passedBy": "auto",
    "passReason": "Asking is about 93% of the estimated value. New ones sell for about the same price.",
    "summary": "A sealed Speed Champions car with the Ken Block driver minifigure. New ones average about $21 to $22 on BrickLink, so $20 is the going rate.",
    "items": [
      {
        "what": "77262 Ken Block's '65 Ford Mustang Hoonicorn V1 (new)",
        "value": [
          19,
          24
        ],
        "note": "new average about $21"
      }
    ]
  },
  {
    "id": "fb-1132369943151064",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1132369943151064/",
    "source": "Facebook Marketplace",
    "title": "Miscellaneous LEGO: several containers, with a Pirate Ship 31109 instruction book",
    "location": "Pound Ridge, NY",
    "miles": 30,
    "listed": "Listed 21 hours ago",
    "asking": 30,
    "checked": "2026-12-31",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Two tubs and a storage box on the shelf"
      },
      {
        "src": "02.jpg",
        "caption": "Fabric bin with the 31109 Pirate Ship book and bagged parts"
      },
      {
        "src": "03.jpg",
        "caption": "Clear storage box, with a Minions instruction book"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 95
    },
    "verdict": "Deal",
    "offer": 25,
    "summary": "Four containers of loose LEGO: two small tubs, a fabric bin and a flat storage box. The bin holds the instruction book for the Creator Pirate Ship (31109) on top of brown, tan, black and white parts that could be from it, but we can't tell how much of the ship is there. A complete used one averages $70 on BrickLink. The flat box has a Minions: Rise of Gru book. Good mix of colours, only a little pink. The seller said pickup was in North Salem on the day it was listed, so ask whether it is still available and whether the pirate ship is all there.",
    "items": [
      {
        "what": "31109 Pirate Ship (parts and book, completeness unknown)",
        "value": [
          20,
          50
        ],
        "note": "complete used average is $70"
      },
      {
        "what": "Loose LEGO, roughly 8 to 12 lb",
        "value": [
          30,
          45
        ],
        "note": "weight guessed from the photos"
      }
    ]
  },
  {
    "id": "fb-2547556022431216",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/2547556022431216/",
    "source": "Facebook Marketplace",
    "title": "LEGO Dino and Western mixed set lot (no figures)",
    "location": "Ridgefield, CT",
    "miles": 17,
    "listed": "Listed 9 weeks ago (first time we have seen it)",
    "asking": 36,
    "checked": "2026-12-31",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built models"
      },
      {
        "src": "02.jpg",
        "caption": "Sheriff's office and the Naboo Starfighter engine"
      },
      {
        "src": "03.jpg",
        "caption": "Off-road vehicle, Naboo Starfighter nose and Dino helicopter"
      },
      {
        "src": "04.jpg",
        "caption": "Bag of loose red, black and grey pieces"
      }
    ],
    "estimate": {
      "low": 52,
      "high": 85
    },
    "verdict": "Deal",
    "offer": 25,
    "summary": "An older listing we had not logged before. The \"yellow jet\" looks like a Star Wars Naboo Starfighter (probably 7877), which the seller does not mention. There is also the sheriff's office from the Lone Ranger set Colby City Showdown (79109) and a partly built helicopter from Dino T-Rex Hunter (5886), plus a purple and orange truck and a bag of bricks. There are no figures and no T-Rex, and the models are only partly complete, so each is worth well under its complete price ($57 to $63 used). After 9 weeks the seller may take less.",
    "items": [
      {
        "what": "7877 Naboo Starfighter (mostly built, no figures)",
        "value": [
          20,
          30
        ],
        "note": "probably; complete used average is $57"
      },
      {
        "what": "79109 Colby City Showdown (sheriff's office only, no figures)",
        "value": [
          12,
          20
        ],
        "note": "complete used average is $60"
      },
      {
        "what": "5886 T-Rex Hunter (part of the helicopter, no T-Rex or figures)",
        "value": [
          12,
          20
        ],
        "note": "complete used average is $63"
      },
      {
        "what": "Purple and orange truck",
        "value": [
          3,
          5
        ],
        "note": "set not identified"
      },
      {
        "what": "Bag of loose bricks",
        "value": [
          5,
          10
        ]
      }
    ]
  },
  {
    "id": "fb-1142979738565366",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1142979738565366/",
    "source": "Facebook Marketplace",
    "title": "Various LEGO sets, mostly Ninjago (bagged, with instructions)",
    "location": "Southbury, CT",
    "miles": 9,
    "listed": "Listed 11 hours ago",
    "asking": 40,
    "checked": "2026-12-31",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Everything in the lot"
      },
      {
        "src": "02.jpg",
        "caption": "Battle pack and polybag"
      },
      {
        "src": "03.jpg",
        "caption": "Ninja Spinjitzu Temple, Cole's mech and the green car"
      },
      {
        "src": "04.jpg",
        "caption": "Kai's set, the Mario set and the tan bag"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 110
    },
    "verdict": "Deal",
    "offer": 30,
    "summary": "About ten bags of recent sets, most with their instruction books: Ninja Spinjitzu Temple (71831), Cole's Elemental Earth Mech (71806), a Dragon Spinjitzu battle pack, a red Kai vehicle set, a Super Mario Toad's shop set, a green Speed Champions car, a bag of tan parts and a few small extras. The seller thinks most sets are intact but can't guarantee it. Ninjago is resale-only for us and nothing here stands out, but it is close by and the asking price is under half the value.",
    "items": [
      {
        "what": "71831 Ninja Spinjitzu Temple (bagged, with book 1)",
        "value": [
          18,
          28
        ],
        "note": "new average is $34; no used sales"
      },
      {
        "what": "71806 Cole's Elemental Earth Mech",
        "value": [
          10,
          16
        ],
        "note": "used average is $16"
      },
      {
        "what": "Dragon Spinjitzu battle pack",
        "value": [
          8,
          12
        ],
        "note": "exact number not readable"
      },
      {
        "what": "Red Kai vehicle set",
        "value": [
          10,
          16
        ],
        "note": "exact set not confirmed"
      },
      {
        "what": "71429 Nabbit at Toad's Shop",
        "value": [
          7,
          10
        ],
        "note": "probably"
      },
      {
        "what": "Green Speed Champions car",
        "value": [
          8,
          13
        ],
        "note": "exact set not confirmed"
      },
      {
        "what": "Tan bag, yellow build and polybag",
        "value": [
          9,
          15
        ],
        "note": "contents not identified"
      }
    ]
  },
  {
    "id": "fb-29033528362988972",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/29033528362988972/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Mos Espa Podrace 75380 (box opened, bags sealed)",
    "location": "New Milford, CT",
    "miles": 14,
    "listed": "Listed 12 hours ago",
    "asking": 30,
    "checked": "2026-12-31",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 50
    },
    "verdict": "Fair",
    "offer": 22,
    "summary": "The Mos Espa Podrace diorama (75380), 718 pieces. The seller says the box has been opened but the contents are still sealed and it was never built. BrickLink sales in the last six months average $34 used and $49 new. The set has no minifigures. At $30 it is under the going price but not far enough for a deal, though the seller says \"or best offer\". It would be a good buy at $20 to $25. There is only one photo, so ask to see the sealed bags.",
    "items": [
      {
        "what": "75380 Mos Espa Podrace (unbuilt, open box)",
        "value": [
          35,
          50
        ],
        "note": "BrickLink used average to new average"
      }
    ]
  },
  {
    "id": "fb-1938580040898196",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1938580040898196/",
    "source": "Facebook Marketplace",
    "title": "Loose LEGO and misc toys (motorcycles, a few figures, toy Jeep)",
    "location": "Monroe, CT",
    "miles": 10,
    "listed": "Listed about an hour before we looked",
    "asking": 40,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 110% of the estimated value. It is a small amount of LEGO, and the largest item is a non-LEGO Jeep.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Loose pieces, motorcycles and figure parts"
      }
    ],
    "estimate": {
      "low": 28,
      "high": 45
    },
    "verdict": "Pass",
    "summary": "One or two zip bags of mixed pieces, seven motorcycles, a Power Miners rock monster, a barmaid figure, a few figure parts and a trophy stand. The big red Jeep is a Carter's toy, not LEGO.",
    "items": [
      {
        "what": "Loose LEGO, about 3 lb",
        "value": [
          10,
          15
        ],
        "note": "weight guessed"
      },
      {
        "what": "Seven motorcycles",
        "value": [
          9,
          14
        ]
      },
      {
        "what": "Rock monster, barmaid and figure parts",
        "value": [
          8,
          13
        ]
      },
      {
        "what": "Carter's Jeep (not LEGO)",
        "value": [
          1,
          3
        ]
      }
    ]
  },
  {
    "id": "fb-1544356737565635",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1544356737565635/",
    "source": "Facebook Marketplace",
    "title": "Vintage LEGO with 693 Fire Engine box",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed a day ago",
    "asking": 35,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 100% of the estimated value. The sets are incomplete and this fire engine sells for little even when used and whole.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot"
      }
    ],
    "estimate": {
      "low": 25,
      "high": 45
    },
    "verdict": "Pass",
    "summary": "1970s LEGO: a worn box for the Fire Engine with Firemen (693), a second small box, a few built vehicles, two early figures and a bag of mostly blue and red pieces. The seller says the sets are not complete. The one used 693 sold on BrickLink in the last six months went for $12.",
    "items": [
      {
        "what": "693 Fire Engine with Firemen (box, incomplete)",
        "value": [
          10,
          18
        ]
      },
      {
        "what": "Second small vintage box and builds",
        "value": [
          7,
          12
        ],
        "note": "set not identified"
      },
      {
        "what": "Bag of vintage pieces",
        "value": [
          8,
          15
        ]
      }
    ]
  },
  {
    "id": "fb-1668115014223676",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1668115014223676/",
    "source": "Facebook Marketplace",
    "title": "LEGO Barad-dur 10333 minifigures (9 figures plus Mount Doom)",
    "location": "Bethany, CT",
    "miles": 25,
    "listed": "Listed a day ago (reduced from $300)",
    "asking": 250,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 143% of the estimated value. The same figures bought one by one on BrickLink cost about $175 used.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All the figures and the Mount Doom build"
      }
    ],
    "estimate": {
      "low": 155,
      "high": 195
    },
    "verdict": "Pass",
    "summary": "The minifigures from Barad-dur (10333) without the orc chef: Sauron, Mouth of Sauron, Gothmog, Frodo, Sam, Gollum and three orcs, plus the small Mount Doom build. A great group and exactly the right theme, but BrickLink used averages add up to about $175.",
    "items": [
      {
        "what": "Sauron",
        "value": [
          30,
          35
        ]
      },
      {
        "what": "Mouth of Sauron",
        "value": [
          28,
          33
        ]
      },
      {
        "what": "Gothmog",
        "value": [
          25,
          29
        ]
      },
      {
        "what": "Three orcs",
        "value": [
          45,
          60
        ],
        "note": "the one we priced averages $17 used"
      },
      {
        "what": "Frodo, Sam and Gollum",
        "value": [
          22,
          28
        ]
      },
      {
        "what": "Mount Doom build and rings",
        "value": [
          5,
          10
        ]
      }
    ]
  },
  {
    "id": "fb-1560161010520658",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1560161010520658/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Jedi Vader minifigure (from 75389)",
    "location": "Bethany, CT",
    "miles": 25,
    "listed": "Listed a day ago",
    "asking": 50,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 132% of the estimated value. It sells for about $38 on BrickLink.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Figure with helmet, cape and lightsaber"
      }
    ],
    "estimate": {
      "low": 33,
      "high": 43
    },
    "verdict": "Pass",
    "summary": "The white Jedi Vader from The Dark Falcon (75389), complete with helmet, cape and blue lightsaber and in very good shape. It averages $38 used and $39 new on BrickLink.",
    "items": [
      {
        "what": "Jedi Vader (sw1363)",
        "value": [
          33,
          43
        ],
        "note": "BrickLink used average is $38"
      }
    ]
  },
  {
    "id": "fb-1909460467166581",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/1909460467166581/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Republic Frigate 7964 (disassembled, 2 of 5 figures)",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listed 2 weeks ago (reduced from $175)",
    "asking": 150,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 140% of the estimated value. The two clones that carry most of this set's value are missing, along with Yoda.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Four bags of parts with Quinlan Vos and Eeth Koth"
      }
    ],
    "estimate": {
      "low": 85,
      "high": 130
    },
    "verdict": "Pass",
    "summary": "The Republic Frigate (7964) in four bags, described as mostly complete, with no box or instructions. Quinlan Vos and Eeth Koth are included. Used sets average $302, but most of that is in the missing figures: Commander Wolffe averages $162 and the Wolfpack clone $80.",
    "items": [
      {
        "what": "7964 Republic Frigate (parts, completeness unknown)",
        "value": [
          45,
          75
        ]
      },
      {
        "what": "Eeth Koth",
        "value": [
          28,
          36
        ],
        "note": "used average is $34"
      },
      {
        "what": "Quinlan Vos",
        "value": [
          12,
          19
        ],
        "note": "used average is $15"
      }
    ]
  },
  {
    "id": "fb-2100207107371721",
    "added": "2026-12-31",
    "url": "https://www.facebook.com/marketplace/item/2100207107371721/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars bulk bin (no minifigures)",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 19 weeks ago (reduced from $400)",
    "asking": 300,
    "checked": "2026-12-31",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. There are no minifigures and nothing is confirmed complete. It has sat for 19 weeks, so it could be worth another look near $150.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The full bin from above"
      }
    ],
    "estimate": {
      "low": 220,
      "high": 340
    },
    "verdict": "Pass",
    "summary": "A large latching tote full of partly built Star Wars ships and loose parts, mostly grey, white and dark red. The seller says there are no minifigures and does not know if anything is complete. We guess 35 to 45 lb, valued above ordinary bulk because it is all Star Wars.",
    "items": [
      {
        "what": "Star Wars parts and partial builds, about 35 to 45 lb",
        "value": [
          220,
          340
        ],
        "note": "weight guessed from the photos"
      }
    ]
  },
  {
    "id": "fb-1187786607503139",
    "added": "2026-12-30",
    "url": "https://www.facebook.com/marketplace/item/1187786607503139/",
    "source": "Facebook Marketplace",
    "title": "Huge Lego lot (3 totes full)",
    "location": "Naugatuck, CT",
    "miles": 18,
    "condition": "Used - Good",
    "listed": "Listed about an hour before we looked",
    "asking": 250,
    "checked": "2026-12-30",
    "status": "Considering",
    "sellerSays": "This lot includes 3 totes full of LEGO. One full of builds/partial builds (Disney, Star Wars, Marvel etc). One full of sealed LEGO bags. And one full of loose LEGO parts. Over 40+ pounds and a small bag of minifigure parts weighing almost 1 pound. Pick up only.",
    "estimate": {
      "low": 280,
      "high": 475,
      "complete": 725
    },
    "verdict": "Fair",
    "verdictNote": "Good variety, but $250 is about 66% of the likely value, so it's a deal only if the price comes down. The seller's photo of the minifigure bag shows mostly common parts, and no figures from the TIE Fighter or the Milano are visible. No complete set is visible either. The sealed bags are the wild card: if a full set's worth of numbered bags is in there, the lot is worth more.",
    "offer": 175,
    "maxPay": 200,
    "message": "Thanks, that's really helpful! Do you know which sets the sealed bags came from, or could you send a photo of the numbers on them? Also, does the Mario still turn on? I could do $175 for everything and pick up soon.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All three totes"
      },
      {
        "src": "02.jpg",
        "caption": "Loose parts and the minifigure bag"
      },
      {
        "src": "03.jpg",
        "caption": "Sealed bags"
      },
      {
        "src": "04.jpg",
        "caption": "Builds and partial builds"
      },
      {
        "src": "05.jpg",
        "caption": "Minifigure parts bag"
      },
      {
        "src": "06-matches.jpg",
        "caption": "Matched to official set pictures"
      },
      {
        "src": "07.jpg",
        "caption": "Minifigure bag tipped out, sent by the seller"
      },
      {
        "src": "08-minifig-matches.jpg",
        "caption": "Minifigure finds numbered, with official pictures"
      }
    ],
    "sets": [
      {
        "setNumber": "75211",
        "name": "Imperial TIE Fighter",
        "theme": "Star Wars",
        "year": 2018,
        "used": 169,
        "asShown": [
          25,
          40
        ],
        "sure": true,
        "note": "Both wings and the cockpit are here and it looks mostly built. Its 4 minifigures are worth about $144 of the $169, and none are visible.",
        "figs": []
      },
      {
        "setNumber": "76021",
        "name": "The Milano Spaceship Rescue",
        "theme": "Marvel",
        "year": 2014,
        "used": 115,
        "asShown": [
          20,
          35
        ],
        "sure": true,
        "note": "Blue and yellow-orange front section and some gray wings. Its 5 minifigures are worth about $100 of the $115, and none are visible.",
        "figs": []
      },
      {
        "setNumber": "21352",
        "name": "Magic of Disney",
        "theme": "Disney",
        "year": 2024,
        "used": 35,
        "asShown": [
          20,
          35
        ],
        "sure": true,
        "note": "Mickey and the waves. His ears and most of the small scenes aren't visible. New ones sell for about $95.",
        "figs": [],
        "usedNote": "only 4 sales, some probably incomplete"
      },
      {
        "setNumber": "60014",
        "name": "Coast Guard Patrol",
        "theme": "City",
        "year": 2013,
        "used": 56,
        "asShown": [
          10,
          15
        ],
        "sure": true,
        "note": "White and dark gray boat hull with the set number on the back. The cabin is not visible.",
        "figs": [],
        "usedNote": "only 5 sales"
      },
      {
        "setNumber": "10328",
        "name": "Bouquet of Roses",
        "theme": "Botanicals",
        "year": 2024,
        "used": 25,
        "asShown": [
          15,
          25
        ],
        "sure": false,
        "note": "Bags of large red petals and dark green stems. New ones sell for about $37.",
        "figs": [],
        "usedNote": "only 2 sales"
      }
    ],
    "otherFigs": [
      {
        "name": "Boba Fett (sw0711)",
        "from": "Star Wars, plain arms; missing the cape, jetpack and rangefinder. About $12 complete, $7–10 as shown"
      },
      {
        "name": "First Order Stormtrooper",
        "from": "Star Wars, about $3"
      },
      {
        "name": "Electronic Mario",
        "from": "Super Mario, about $12 if he works"
      },
      {
        "name": "Spider-Man",
        "from": "Marvel, looks whole"
      },
      {
        "name": "Emmet",
        "from": "The LEGO Movie, looks whole"
      },
      {
        "name": "Harry Potter",
        "from": "probably; round glasses and a blue jacket"
      },
      {
        "name": "Wyldstyle",
        "from": "The LEGO Movie, seen in the listing photo"
      },
      {
        "name": "Two prisoners",
        "from": "City"
      },
      {
        "name": "Shark, crocodile and a bag of animals",
        "from": "dolphins, a panda and others"
      },
      {
        "name": "Friends-style mini-dolls",
        "from": "a few"
      },
      {
        "name": "Mixed heads, legs, torsos and weapons",
        "from": "mostly City"
      }
    ],
    "minifigValue": [
      65,
      105
    ],
    "unidentified": [
      {
        "what": "Minifigure bag, almost 1 lb, with Mario and the animals",
        "value": [
          65,
          105
        ]
      },
      {
        "what": "Other sealed bags, some numbered 3, 4 and 5 (sets unknown)",
        "value": [
          40,
          90
        ]
      },
      {
        "what": "Tote of loose parts, weight guessed at about 20 lb",
        "value": [
          80,
          115
        ]
      },
      {
        "what": "Light gray, white and dark red section, maybe from an X-wing",
        "value": [
          5,
          15
        ]
      }
    ],
    "checklist": [
      "Sealed bags: look for matching numbers and one set number, and ask which sets they came from",
      "TIE Fighter and Milano minifigures: none visible in the seller's minifigure photo, so check the bottom of the bag and the builds tote",
      "Mario: check that he turns on, and look for battery corrosion",
      "Mickey's ears and the small Disney scenes",
      "Ask about anything else nearby: a tub with a LEGO Pirates box panel is in the background but not in the listing"
    ]
  },
  {
    "id": "fb-2641389249698671",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/2641389249698671/",
    "source": "Facebook Marketplace",
    "title": "40-quart bin of washed mixed LEGO ($50 each, several bins available)",
    "location": "Pound Ridge, NY",
    "miles": 30,
    "listed": "Listed 16 hours ago",
    "asking": 50,
    "checked": "2026-12-29",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The open tub from above"
      },
      {
        "src": "02.jpg",
        "caption": "Side view, showing how full it is"
      },
      {
        "src": "03.jpg",
        "caption": "Label showing the 40-quart size"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 115
    },
    "verdict": "Deal",
    "offer": 45,
    "summary": "A 40-quart Sterilite tub filled close to the top with loose LEGO, probably 20 to 28 lb. The seller says it has been washed and that there are several tubs at $50 each. The colours are mostly useful (greys, tan, brown, black, white, red, blue, green) with plenty of plates and only a few pink pieces. No minifigures, built sets or instructions are visible, and one printed piece looks like it came from a Frozen set, so this is a parts bin rather than a treasure hunt. At roughly $2 a pound it is about 54% of value. Ask for the weight and photos of the other tubs, and ask about a price for two or more.",
    "items": [
      {
        "what": "Loose LEGO, about 20 to 28 lb",
        "value": [
          70,
          115
        ],
        "note": "weight guessed from the tub size and photos; about $3.50 to $4 a pound"
      }
    ]
  },
  {
    "id": "fb-1962961924687178",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/1962961924687178/",
    "source": "Facebook Marketplace",
    "title": "LEGO Wicked Welcome to Emerald City 75684 (new)",
    "location": "North Haven, CT",
    "miles": 32,
    "listed": "Listed 21 hours ago",
    "asking": 40,
    "checked": "2026-12-29",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 80
    },
    "verdict": "Deal",
    "offer": 40,
    "summary": "Welcome to Emerald City (75684), 945 pieces, described as brand new. The seller says it was $100 originally and the $40 price is firm. BrickLink shows no recent sales; sellers there ask $50 and up for new ones, $87 on average. At $40 it is about 62% of value, but Wicked is not our usual theme and has low resale, so it only makes sense if someone wants to build it. The one photo shows just the front of the box, so ask to see the seals.",
    "items": [
      {
        "what": "75684 Welcome to Emerald City (listed as new)",
        "value": [
          50,
          80
        ],
        "note": "based on BrickLink asking prices, not sales, so less certain"
      }
    ]
  },
  {
    "id": "fb-1961283865241451",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/1961283865241451/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Transformers Bumblebee 10338 (new)",
    "location": "Bethel, CT",
    "miles": 9,
    "listed": "Listing date not shown (tagged \"Just listed\")",
    "asking": 60,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 90% of the estimated value. It is close by in Bethel and a little under the new price, but not a bargain for a set we would open and build.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 56,
      "high": 78
    },
    "verdict": "Fair",
    "summary": "Transformers Bumblebee (10338), 950 pieces, described as brand new and never opened. BrickLink sales in the last six months average $78 new and $56 used. The one photo shows the front of the box, with a small dent on the right edge.",
    "items": [
      {
        "what": "10338 Bumblebee (listed as new)",
        "value": [
          56,
          78
        ],
        "note": "BrickLink used average to new average"
      }
    ]
  },
  {
    "id": "fb-1735217398247534",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/1735217398247534/",
    "source": "Facebook Marketplace",
    "title": "LEGO Christmas Tree 40573 (used, with box)",
    "location": "Newtown, CT",
    "miles": 2,
    "listed": "Listed 12 hours ago",
    "asking": 30,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. Used copies average $26, and new ones only $35.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front and back of the box"
      }
    ],
    "estimate": {
      "low": 22,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "The 2-in-1 Christmas Tree (40573), 784 pieces, listed as used in good condition. Only the front and back of the box are pictured, so there is no way to tell if it is complete. BrickLink used sales average $26.",
    "items": [
      {
        "what": "40573 Christmas Tree (used)",
        "value": [
          22,
          30
        ],
        "note": "BrickLink used average $26"
      }
    ]
  },
  {
    "id": "cl-1voRAQqASgV5LVuYnDrcCq",
    "added": "2026-12-29",
    "url": "https://www.craigslist.org/view/d/cheshire-brand-new-lego-christmas-tree/1voRAQqASgV5LVuYnDrcCq",
    "source": "Craigslist",
    "title": "LEGO Christmas Tree 40573 (new, unopened)",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Posted about a month ago, refreshed Dec 27",
    "asking": 30,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 98% of the estimated value. A fair price for a new one, but not a bargain, and 30 miles away.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Product picture used in the listing"
      }
    ],
    "estimate": {
      "low": 26,
      "high": 35
    },
    "verdict": "Pass",
    "summary": "The 2-in-1 Christmas Tree (40573), 784 pieces, described as new and unopened. The photo is LEGO's own product picture, not the actual box. BrickLink sales average $35 new and $26 used.",
    "items": [
      {
        "what": "40573 Christmas Tree (listed as new)",
        "value": [
          26,
          35
        ],
        "note": "BrickLink used average to new average"
      }
    ]
  },
  {
    "id": "fb-1746345487059255",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/1746345487059255/",
    "source": "Facebook Marketplace",
    "title": "LEGO Botanicals Japanese Maple 10348 (new)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 20 hours ago",
    "asking": 45,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 129% of the estimated value. New ones have been selling for about $37.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The box"
      }
    ],
    "estimate": {
      "low": 33,
      "high": 37
    },
    "verdict": "Pass",
    "summary": "Japanese Maple bonsai (10348), 474 pieces, described as never opened. BrickLink sales average $37 new and $33 used.",
    "items": [
      {
        "what": "10348 Japanese Maple (listed as new)",
        "value": [
          33,
          37
        ],
        "note": "BrickLink used average (2 sales) to new average (13 sales)"
      }
    ]
  },
  {
    "id": "fb-29314235318271881",
    "added": "2026-12-29",
    "url": "https://www.facebook.com/marketplace/item/29314235318271881/",
    "source": "Facebook Marketplace",
    "title": "LEGO Botanicals Hibiscus 10372 (new)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 20 hours ago",
    "asking": 45,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. Only slightly under the new price, and not one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The box"
      }
    ],
    "estimate": {
      "low": 33,
      "high": 51
    },
    "verdict": "Pass",
    "summary": "Hibiscus (10372), 660 pieces, described as never opened. The few BrickLink sales average $51 new and $33 used.",
    "items": [
      {
        "what": "10372 Hibiscus (listed as new)",
        "value": [
          33,
          51
        ],
        "note": "BrickLink used average (3 sales) to new average (4 sales)"
      }
    ]
  },
  {
    "id": "eb-117586331228",
    "added": "2026-12-29",
    "url": "https://www.ebay.com/itm/117586331228",
    "source": "eBay (local pickup)",
    "title": "Vintage 1970s LEGO bricks in set 190 box (auction, looks like a relist)",
    "location": "Brewster, NY",
    "miles": 22,
    "listed": "Auction ends about Fri Jan 8, 9:40am, opening bid $50 (no bids yet)",
    "asking": 50,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 80% of the estimated value. This looks like the same Brewster lot we have passed on before, at the same opening bid.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Three trays of 1970s bricks in the 190 box"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "A worn, taped 1970s box for set 190 filled with loose vintage bricks from different sets, plus a baseplate, wheels, windows and an instruction booklet for set 585 Police Headquarters. It looks like the same Brewster lot already passed on several times, again with no bids at $50.",
    "items": [
      {
        "what": "Loose 1970s bricks, baseplate, 585 booklet and worn 190 box",
        "value": [
          45,
          80
        ],
        "note": "mixed, not a complete 190"
      }
    ]
  },
  {
    "id": "eb-168954610341",
    "added": "2026-12-29",
    "url": "https://www.ebay.com/itm/168954610341",
    "source": "eBay (local pickup)",
    "title": "13 lb of white LEGO bricks",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed 13 hours ago (Buy It Now or best offer)",
    "asking": 150,
    "checked": "2026-12-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 231% of the estimated value. About $11.50 a pound for bricks that look partly yellowed.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The full box"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "A box of white bricks, about 13 lb, mostly long 1-wide bricks and 2x4s. Many look yellowed or grubby in the close-ups, and a few have brown spots. That works out to $11.50 a pound, when mixed loose LEGO is about $3 to $5.",
    "items": [
      {
        "what": "White bricks, 13 lb",
        "value": [
          50,
          80
        ],
        "note": "slightly above bulk price for a single colour, held back by the yellowing"
      }
    ]
  },
  {
    "id": "fb-1130862209981800",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1130862209981800/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ideas Gremlins Gizmo 21361 (listed as new)",
    "location": "West Haven, CT",
    "miles": 28,
    "listed": "Listed a day ago",
    "asking": 50,
    "checked": "2026-12-28",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box, with some creasing at the top right"
      }
    ],
    "estimate": {
      "low": 62,
      "high": 100
    },
    "verdict": "Deal",
    "offer": 45,
    "summary": "LEGO Ideas Gizmo from Gremlins, 1,125 pieces, described as \"new never used\". The two recent BrickLink sales of new ones were $85 and $118, and sellers currently ask $83 and up. At $50 it is about 62% of value. There is only one photo, of the front of a slightly creased box, so ask for a picture of the seals before driving. It is not one of our usual themes.",
    "items": [
      {
        "what": "21361 Gizmo (listed as new)",
        "value": [
          62,
          100
        ],
        "note": "BrickLink new average $101 from only 2 sales; no used sales, and used copies are listed at about $62"
      }
    ]
  },
  {
    "id": "fb-1832769717946750",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1832769717946750/",
    "source": "Facebook Marketplace",
    "title": "LEGO Hobbit and Lord of the Rings minifigure lot (19 figures)",
    "location": "Carmel, NY",
    "miles": 28,
    "listed": "Listed 21 hours ago",
    "asking": 300,
    "checked": "2026-12-28",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Most of the lot from above"
      },
      {
        "src": "02.jpg",
        "caption": "Dwalin, Radagast, Azog, Bofur, Bombur, Balin and Beorn"
      },
      {
        "src": "03.jpg",
        "caption": "Backs of the four Gundabad Orcs and the Necromancer"
      },
      {
        "src": "04.jpg",
        "caption": "The same seven from the other side"
      }
    ],
    "estimate": {
      "low": 370,
      "high": 450
    },
    "verdict": "Fair",
    "offer": 240,
    "summary": "Real standout figures: Radagast (about $107 used), Azog ($50) and the four dwarves from An Unexpected Gathering (about $28 to $33 each), plus Beorn, the Necromancer, Gandalf, two Bilbos, Frodo, Sam, Gollum and four Gundabad Orcs. The seller says 17 figures but the photos show 19, one without a head. BrickLink used averages add up to about $437 if everything is complete. At $300 it is about 73% of value, so fair rather than a deal; around $240 would make it one. Sam appears to have no cape and Dwalin's cape looks frayed, so check the details.",
    "items": [
      {
        "what": "Radagast the Brown, with hat and staff",
        "value": [
          90,
          107
        ],
        "note": "BrickLink used average $107; recent sales ran from $55 to $150"
      },
      {
        "what": "Azog",
        "value": [
          42,
          50
        ],
        "note": "used average $50"
      },
      {
        "what": "Balin, Dwalin, Bofur and Bombur",
        "value": [
          105,
          124
        ],
        "note": "used averages $31, $33, $31 and $28; Dwalin's cape looks frayed"
      },
      {
        "what": "Four Gundabad Orcs (two with hair, two bald)",
        "value": [
          56,
          66
        ],
        "note": "used averages $12 to $20 each"
      },
      {
        "what": "Beorn and the Necromancer",
        "value": [
          23,
          27
        ],
        "note": "used averages $16 and $11"
      },
      {
        "what": "Gandalf, Bilbo (two), Frodo, Sam and Gollum",
        "value": [
          52,
          72
        ],
        "note": "used averages $7 to $17 each; Sam appears to have no cape"
      },
      {
        "what": "Headless hobbit-style body",
        "value": [
          2,
          4
        ],
        "note": "can't tell which character"
      }
    ]
  },
  {
    "id": "fb-1338013871822537",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1338013871822537/",
    "source": "Facebook Marketplace",
    "title": "LEGO Friends Heartlake City Amusement Pier 41375 (built, with instructions)",
    "location": "Kent, CT",
    "miles": 30,
    "listed": "Listed 3 hours ago",
    "asking": 45,
    "checked": "2026-12-28",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole set with both instruction books"
      },
      {
        "src": "02.jpg",
        "caption": "Pirate ship and roller coaster entrance"
      },
      {
        "src": "03.jpg",
        "caption": "Five mini-dolls inside the coaster loop"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 70
    },
    "verdict": "Fair",
    "offer": 35,
    "summary": "The 1,251-piece Friends pier: pirate ship, roller coaster, swing ride, stalls, five mini-dolls and both instruction books. It looks complete or close to it, though the seller does not say so. Not our usual theme, low resale, and it is full of Friends colours (purple, pink, teal). Used ones average $66 on BrickLink, valued a little lower here for the theme. About 75% of value and a 30-mile drive.",
    "items": [
      {
        "what": "41375 Heartlake City Amusement Pier (built, with instructions)",
        "value": [
          50,
          70
        ],
        "note": "BrickLink used average $66 from 7 sales; completeness not confirmed"
      }
    ]
  },
  {
    "id": "fb-1716685553485003",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1716685553485003/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Luke's Landspeeder 75420 (new, unopened)",
    "location": "Westport, CT",
    "miles": 24,
    "listed": "Listed 22 hours ago",
    "asking": 20,
    "checked": "2026-12-28",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      },
      {
        "src": "02.jpg",
        "caption": "Back of the box"
      }
    ],
    "estimate": {
      "low": 24,
      "high": 30
    },
    "verdict": "Fair",
    "offer": 15,
    "summary": "A small Smart Play compatible set with Luke, a Jawa and a Gonk droid, described as never opened. The Smart Brick is not included. About 74% of value, which is a fair price, but the saving is only a few dollars for a 24-mile drive. Only worth it if you're already in Westport.",
    "items": [
      {
        "what": "75420 Luke's Landspeeder (new)",
        "value": [
          24,
          30
        ],
        "note": "BrickLink new average $30 from 12 sales; one used sale at $24"
      }
    ]
  },
  {
    "id": "fb-1941357377210598",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1941357377210598/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Geonosis clone troopers (4 figures from 75089)",
    "location": "Carmel, NY",
    "miles": 28,
    "listed": "Listed 22 hours ago",
    "asking": 45,
    "checked": "2026-12-28",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 110% of the estimated value. Slightly over the used price for the four figures. Only worth it bundled with the Hobbit and Lord of the Rings lot from the same seller.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The four troopers with blasters"
      }
    ],
    "estimate": {
      "low": 36,
      "high": 46
    },
    "verdict": "Pass",
    "summary": "The four Geonosis camouflage troopers from set 75089, two airborne and two regular, each with a blaster and in clean condition. They average about $10 each used on BrickLink, so $45 is slightly above value. Same seller as the Hobbit and Lord of the Rings lot, so ask for them to be thrown in if you buy that.",
    "items": [
      {
        "what": "Two airborne troopers and two clone troopers",
        "value": [
          36,
          46
        ],
        "note": "BrickLink used average about $10 each"
      }
    ]
  },
  {
    "id": "fb-1769490794880707",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/1769490794880707/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ideas Jaws 21350 (built, with box and instructions)",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed 18 hours ago",
    "asking": 160,
    "checked": "2026-12-28",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 134% of the estimated value. New copies sell for less than this on BrickLink ($144 on average).",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The boat, shark, three figures and instruction book"
      }
    ],
    "estimate": {
      "low": 108,
      "high": 130
    },
    "verdict": "Pass",
    "summary": "Complete-looking Jaws set with the Orca, the shark, all three figures, instructions and box, only used for display. Used ones average $121 on BrickLink and even new ones average $144, so $160 is too much.",
    "items": [
      {
        "what": "21350 Jaws (built, with box and instructions)",
        "value": [
          108,
          130
        ],
        "note": "BrickLink average: used $121, new $144"
      }
    ]
  },
  {
    "id": "fb-2483719675493135",
    "added": "2026-12-28",
    "url": "https://www.facebook.com/marketplace/item/2483719675493135/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Boba Fett's Throne Room 75326 (new, sealed)",
    "location": "Wolcott, CT",
    "miles": 26,
    "listed": "Listed 23 hours ago",
    "asking": 70,
    "checked": "2026-12-28",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 130% of the estimated value. It costs about the same as the average new price on BrickLink, and used ones sell for around $40.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the box"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 68
    },
    "verdict": "Pass",
    "summary": "A sealed 732-piece set with seven figures. The $70 price is firm. It is below the original retail price, but new ones average $67 on BrickLink and used ones only $40.",
    "items": [
      {
        "what": "75326 Boba Fett's Throne Room (sealed)",
        "value": [
          40,
          68
        ],
        "note": "BrickLink average: used $40, new $67"
      }
    ]
  },
  {
    "id": "fb-1921877499247338",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/1921877499247338/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Diagon Alley 75978 (built, with instructions) plus a drawer of extra minifigures",
    "location": "Bristol, CT",
    "miles": 32,
    "listed": "Listed 17 hours ago",
    "asking": 275,
    "checked": "2026-12-27",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Quality Quidditch Supplies, the Daily Prophet, Ollivanders and Scribbulus, with figures along the front"
      },
      {
        "src": "02.jpg",
        "caption": "Florean Fortescue's, Flourish & Blotts and Weasleys' Wizard Wheezes"
      },
      {
        "src": "03.jpg",
        "caption": "Drawer of extra Harry Potter figures, with a blue Ford Anglia"
      },
      {
        "src": "04.jpg",
        "caption": "Inside the joke shop and Flourish & Blotts"
      }
    ],
    "estimate": {
      "low": 355,
      "high": 445
    },
    "verdict": "Fair",
    "offer": 240,
    "summary": "The big Diagon Alley set (75978), built and displayed, with instructions but no box. There are well over the 14 figures it came with: more stand on the street and roofs, and a drawer holds roughly 15 to 20 others plus a small blue Ford Anglia. Used copies of the set alone average $344 on BrickLink, so $275 is about 69% of what this looks worth: close to a deal, and it would be one at about $240. It is very dusty, some lamps, signs and chimneys look loose, and nobody has said it is complete, so ask about missing pieces and whether the whole drawer is included. The same seller also lists the Monster Book ($30) and a Harry Potter figure pack ($25), so one offer for everything could work.",
    "items": [
      {
        "what": "75978 Diagon Alley (built, instructions, no box, dusty)",
        "value": [
          300,
          345
        ],
        "note": "BrickLink used average $344, range $210 to $437; lower end allows for missing small parts"
      },
      {
        "what": "Extra Harry Potter minifigures, roughly 15 to 20",
        "value": [
          45,
          80
        ],
        "note": "count and names are estimates from the photos; some repeat or are missing parts"
      },
      {
        "what": "Blue Ford Anglia and small accessories",
        "value": [
          10,
          20
        ],
        "note": "can't tell which set the car is from"
      }
    ]
  },
  {
    "id": "fb-29689977803988851",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/29689977803988851/",
    "source": "Facebook Marketplace",
    "title": "Bin of loose LEGO with instruction books",
    "location": "Carmel, NY",
    "miles": 28,
    "listed": "Listed 13 hours ago",
    "asking": 50,
    "checked": "2026-12-27",
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bin from above"
      },
      {
        "src": "02.jpg",
        "caption": "Side view, showing how full it is"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 85
    },
    "verdict": "Fair",
    "offer": 35,
    "summary": "A clear storage bin about half full of loose LEGO, probably 10 to 14 lb. The colours are good (tan, greys, white, dark red, brown), with several baseplates, crane arms, curved windscreens and what look like City Space rocket parts, and hardly any Friends colours. The seller says the instruction books are still there, but they aren't pictured, so the sets can't be named. Only two or three minifigures are visible. At about 74% of value it is fair; ask for photos of the books first, because the right sets would change the answer.",
    "items": [
      {
        "what": "Loose LEGO, about 10 to 14 lb",
        "value": [
          42,
          65
        ],
        "note": "weight guessed from photos"
      },
      {
        "what": "Baseplates, including a printed or tiled red one",
        "value": [
          5,
          10
        ],
        "note": "at least four large plates"
      },
      {
        "what": "Instruction books and a few minifigures",
        "value": [
          3,
          10
        ],
        "note": "books not pictured"
      }
    ]
  },
  {
    "id": "fb-4544239739157893",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/4544239739157893/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Bricktober minifigure pack 5005254 (opened, with box)",
    "location": "Bristol, CT",
    "miles": 32,
    "listed": "Listed 14 hours ago",
    "asking": 25,
    "checked": "2026-12-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 86% of the estimated value. Fair, but too small for a 32-mile drive. Only worth adding if you buy the Diagon Alley set from the same seller.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The four figures in their opened box"
      }
    ],
    "estimate": {
      "low": 24,
      "high": 34
    },
    "verdict": "Fair",
    "offer": 15,
    "summary": "The 2018 Bricktober pack of four Harry Potter figures, opened and played with but still in its box. New ones average $32 on BrickLink; the only recent used sale was $35. A fair price, but not worth a 32-mile drive by itself. Same seller as the Diagon Alley set, so ask for it to be thrown in.",
    "items": [
      {
        "what": "5005254 Harry Potter minifigure pack (opened)",
        "value": [
          24,
          34
        ],
        "note": "BrickLink new average $32; one used sale at $35"
      }
    ]
  },
  {
    "id": "fb-1733627335077998",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/1733627335077998/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Monster Book of Monsters 30628 (built, one cracked piece)",
    "location": "Bristol, CT",
    "miles": 32,
    "listed": "Listed 14 hours ago",
    "asking": 30,
    "checked": "2026-12-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 214% of the estimated value. Used ones average about $15, and this one has a cracked piece.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The Monster Book, the loose cracked piece and the minifigure"
      }
    ],
    "estimate": {
      "low": 10,
      "high": 18
    },
    "verdict": "Pass",
    "offer": 10,
    "summary": "The promotional Monster Book of Monsters, built, with its minifigure and instructions. One piece is cracked. Used copies average about $15 on BrickLink, so $30 is roughly double. Same seller as the Diagon Alley set, so it could be a throw-in.",
    "items": [
      {
        "what": "30628 Monster Book of Monsters (built, one cracked piece)",
        "value": [
          10,
          18
        ],
        "note": "BrickLink used average $15"
      }
    ]
  },
  {
    "id": "fb-1145731188288411",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/1145731188288411/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Droideka 75381 (new, unopened)",
    "location": "South Salem, NY",
    "miles": 25,
    "listed": "Listed 13 hours ago",
    "asking": 45,
    "checked": "2026-12-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 112% of the estimated value. That is close to the normal new price, and used ones average $31.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Back of the unopened box"
      }
    ],
    "estimate": {
      "low": 31,
      "high": 49
    },
    "verdict": "Pass",
    "offer": 25,
    "summary": "An unopened Droideka with a small scratch on one corner of the box. New ones average $49 on BrickLink and used ones $31, so $45 is an ordinary price with little saving.",
    "items": [
      {
        "what": "75381 Droideka (new, unopened)",
        "value": [
          31,
          49
        ],
        "note": "BrickLink average $31 used, $49 new"
      }
    ]
  },
  {
    "id": "fb-1818049192641187",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/1818049192641187/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Wildflower Bouquet 10313 (new in box; listed as \"Lego Set\")",
    "location": "Hamden, CT",
    "miles": 30,
    "listed": "Listed 19 hours ago",
    "asking": 50,
    "checked": "2026-12-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 154% of the estimated value. New ones average $40 on BrickLink, so it is over the going rate.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The Wildflower Bouquet box"
      }
    ],
    "estimate": {
      "low": 25,
      "high": 40
    },
    "verdict": "Pass",
    "summary": "The Wildflower Bouquet, listed as new with one photo of the box. New ones average $40 on BrickLink and used ones $25. Not our usual theme.",
    "items": [
      {
        "what": "10313 Wildflower Bouquet (new in box)",
        "value": [
          25,
          40
        ],
        "note": "BrickLink average $25 used, $40 new"
      }
    ]
  },
  {
    "id": "fb-1450884127116891",
    "added": "2026-12-27",
    "url": "https://www.facebook.com/marketplace/item/1450884127116891/",
    "source": "Facebook Marketplace",
    "title": "LEGO Lamborghini Countach 10337, Snoopy's Doghouse 21368 (both new) and Floating Sea Otters (built)",
    "location": "Norwalk, CT",
    "miles": 23,
    "listed": "Listed 21 hours ago",
    "asking": 350,
    "checked": "2026-12-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 157% of the estimated value. Well over the going rate even for the two new sets. The seller will split the lot, but these aren't our usual themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The three boxes: Countach, Snoopy's Doghouse and the sea otters"
      }
    ],
    "estimate": {
      "low": 185,
      "high": 260
    },
    "verdict": "Pass",
    "offer": 130,
    "summary": "Three adult display sets: a new Lamborghini Countach and a new Snoopy's Doghouse, plus the Ideas sea otters, already opened and built, with a torn box. The Countach box is creased. New copies average $154 for the car and $58 for Snoopy, so $350 is well over value. The seller will split them and says prices are negotiable.",
    "items": [
      {
        "what": "10337 Lamborghini Countach (new, creased box)",
        "value": [
          110,
          154
        ],
        "note": "BrickLink average $110 used, $154 new"
      },
      {
        "what": "21368 Snoopy's Doghouse (new)",
        "value": [
          44,
          58
        ],
        "note": "BrickLink new average $58; one used sale at $44"
      },
      {
        "what": "LEGO Ideas Floating Sea Otters (opened, built)",
        "value": [
          31,
          48
        ],
        "note": "rough guess, no sales price looked up; otters themselves not pictured"
      }
    ]
  },
  {
    "id": "fb-1782101270143599",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/1782101270143599/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars 75435 Separatist MTT, 75413 Republic Juggernaut, Fortnite 77076 Durrr Burger and a Bo-Katan promo (new in packaging)",
    "location": "Hamden, CT",
    "miles": 28,
    "listed": "Listed 19 hours ago",
    "asking": 123,
    "checked": "2026-12-25",
    "status": "Passed",
    "statusChanged": "2026-12-25",
    "passedBy": "Alex",
    "passReason": "That's not the actual price. They just put 123",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75413 Republic Juggernaut and 75435 Battle of Felucia Separatist MTT"
      },
      {
        "src": "02.jpg",
        "caption": "75435 Battle of Felucia Separatist MTT"
      },
      {
        "src": "03.jpg",
        "caption": "77076 Durrr Burger Restaurant"
      },
      {
        "src": "04.jpg",
        "caption": "Bo-Katan Best Buy exclusive bag"
      }
    ],
    "estimate": {
      "low": 215,
      "high": 310
    },
    "verdict": "Deal",
    "offer": 110,
    "summary": "Four new LEGO items: two large Star Wars sets, the Fortnite Durrr Burger and a small Best Buy Bo-Katan build. The description says the lot includes all four, and at $123 that is less than half of what they are worth, with the two Star Wars sets making up most of it. Be careful, though: $123 looks like a made-up placeholder price, the seller writes \"send me offers\", the account dates from 2024, and the photos show more than one copy of some items. Ask first whether $123 really buys all four, and check the box seals before paying.",
    "items": [
      {
        "what": "75435 Battle of Felucia Separatist MTT (new in box)",
        "value": [
          97,
          133
        ],
        "note": "BrickLink average $97 used, $133 new"
      },
      {
        "what": "75413 Republic Juggernaut (new in box)",
        "value": [
          88,
          122
        ],
        "note": "BrickLink average $88 used, $122 new"
      },
      {
        "what": "77076 Durrr Burger Restaurant (new in box)",
        "value": [
          25,
          40
        ],
        "note": "BrickLink new average $36, from only 5 sales"
      },
      {
        "what": "5010391 Best Buy exclusive Bo-Katan (sealed bag, 133 pieces)",
        "value": [
          5,
          15
        ],
        "note": "rough guess, no sales price looked up"
      }
    ]
  },
  {
    "id": "fb-2320328661877820",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/2320328661877820/",
    "source": "Facebook Marketplace",
    "title": "Three bins of mixed LEGO with Star Wars 75354 Coruscant Guard Gunship (in numbered bags)",
    "location": "Redding, CT",
    "miles": 10,
    "listed": "Listed 14 hours ago",
    "asking": 300,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 140% of the estimated value. Too much for unsorted bins with an unchecked gunship. It would be worth another look at around $120, since Redding is close and the seller takes offers.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "One of the bins, with the 75354 bags and box"
      }
    ],
    "estimate": {
      "low": 160,
      "high": 270
    },
    "verdict": "Pass",
    "offer": 120,
    "summary": "Three storage bins of mixed older LEGO, plus the 75354 Coruscant Guard Gunship with its box, manual and numbered bags. The gunship is the main value, but the seller has not checked that it is complete and its minifigures can't be seen in the photos. The bins hold castle wall pieces, big wheels, plates, Technic and a few loose figures, with some K'NEX and Monopoly cards mixed in. There are very few built sets to identify. The seller is open to offers and it is close by.",
    "items": [
      {
        "what": "75354 Coruscant Guard Gunship (box, manual, numbered bags, not checked)",
        "value": [
          60,
          95
        ],
        "note": "BrickLink used average $87; minifigures not seen"
      },
      {
        "what": "About 25 to 30 lb of loose LEGO in three bins",
        "value": [
          85,
          145
        ],
        "note": "weight guessed from photos; some other brands and Technic mixed in"
      },
      {
        "what": "Loose minifigures and figure parts",
        "value": [
          15,
          30
        ],
        "note": "only a handful visible"
      }
    ]
  },
  {
    "id": "fb-1717882956682065",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/1717882956682065/",
    "source": "Facebook Marketplace",
    "title": "LEGO minifigure lot: Jack Skellington, Garmadon, Parademon, a castle knight, a horse and two others",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 65,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 137% of the estimated value. The seller prices these at about BrickLink averages, and Cheshire is a long drive for a few figures.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All seven items, one photo each"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 65
    },
    "verdict": "Pass",
    "summary": "Six minifigures and a black horse with armour, sold one by one or $60 for all (the listing price is $65). Jack Skellington is the best of them, but there are two versions with different prices and the photo doesn't settle which one this is. The green and blue figure is from Minecraft, so it isn't counted. The seller says the prices are close to BrickLink averages, which leaves no room for a deal.",
    "items": [
      {
        "what": "Jack Skellington",
        "value": [
          10,
          28
        ],
        "note": "the Ideas version averages $28 used; can't tell which version this is"
      },
      {
        "what": "Lord Garmadon (Ninjago)",
        "value": [
          5,
          9
        ],
        "note": "estimate"
      },
      {
        "what": "Parademon with extended wings (sh0431)",
        "value": [
          3,
          4
        ],
        "note": "BrickLink used average $3"
      },
      {
        "what": "Castle knight with gold helmet",
        "value": [
          4,
          8
        ],
        "note": "probably from a collectible series"
      },
      {
        "what": "Black horse with armour",
        "value": [
          5,
          10
        ],
        "note": "estimate"
      },
      {
        "what": "All-black figure with grey torso print",
        "value": [
          3,
          6
        ],
        "note": "not identified"
      }
    ]
  },
  {
    "id": "fb-3066732657017171",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/3066732657017171/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Wampa figure",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 50,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 152% of the estimated value. Used Wampas average about $33 on BrickLink.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The Wampa"
      }
    ],
    "estimate": {
      "low": 28,
      "high": 38
    },
    "verdict": "Pass",
    "summary": "Just the Wampa creature from the Hoth sets, complete with both horns and arms. Used ones average about $33 on BrickLink, so $50 is well over the going rate.",
    "items": [
      {
        "what": "Wampa, white (as in 8089 Hoth Wampa Cave)",
        "value": [
          28,
          38
        ],
        "note": "BrickLink used average $33 from 95 sales"
      }
    ]
  },
  {
    "id": "fb-1696152465321300",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/1696152465321300/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Dewback creature",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 30,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. Full price for a single creature, and a long drive for it.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The Dewback with its reins"
      }
    ],
    "estimate": {
      "low": 24,
      "high": 32
    },
    "verdict": "Fair",
    "summary": "A sand green Dewback with a brown bridle. The seller says it came from a Jabba set, but it matches the one in 4501 Mos Eisley Cantina. It looks in good shape. Used ones average about $28 on BrickLink, so this is full price for one creature.",
    "items": [
      {
        "what": "Dewback, sand green, long tail (as in 4501 Mos Eisley Cantina)",
        "value": [
          24,
          32
        ],
        "note": "BrickLink used average $28 from 21 sales"
      }
    ]
  },
  {
    "id": "fb-1910221036825196",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/1910221036825196/",
    "source": "Facebook Marketplace",
    "title": "LEGO Jurassic World 75919 Indominus Rex Breakout (open damaged box, no manual)",
    "location": "Wolcott, CT",
    "miles": 27,
    "listed": "Listed 19 hours ago",
    "asking": 500,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 164% of the estimated value. That is more than sealed copies sell for, and this one is open with no manual.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The damaged 75919 box"
      }
    ],
    "estimate": {
      "low": 230,
      "high": 380
    },
    "verdict": "Pass",
    "summary": "The big 2015 Jurassic World set with the Indominus rex. The seller says the contents are all new, but the box is open and damaged, there is no manual, and the only photo shows the outside of the box. Sealed copies average about $439 on BrickLink and used ones about $234, so $500 is more than even a sealed one.",
    "items": [
      {
        "what": "75919 Indominus Rex Breakout (open box, no manual, contents not shown)",
        "value": [
          230,
          380
        ],
        "note": "BrickLink average $234 used, $439 new"
      }
    ]
  },
  {
    "id": "fb-1880093956395857",
    "added": "2026-12-25",
    "url": "https://www.facebook.com/marketplace/item/1880093956395857/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Bookstore Book Nook 11379 (new, unopened)",
    "location": "Newtown, CT",
    "miles": 2,
    "listed": "Listed a day ago",
    "asking": 120,
    "checked": "2026-12-25",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 94% of the estimated value. It is $30 under retail and right in town, but the price is firm and close to what new copies sell for.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The unopened 11379 box"
      }
    ],
    "estimate": {
      "low": 115,
      "high": 140
    },
    "verdict": "Fair",
    "summary": "A new, unopened Bookstore Book Nook with light wear on the box. It retails for $149.99, and new copies have averaged about $129 on BrickLink. The price is firm and cash only. It is right in Newtown, so it is a fair way to save $30 off retail, but not a deal.",
    "items": [
      {
        "what": "11379 Bookstore Book Nook (new)",
        "value": [
          115,
          140
        ],
        "note": "BrickLink new average $129, from only 4 sales; retail $149.99"
      }
    ]
  },
  {
    "id": "fb-1544030654249462",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/1544030654249462/",
    "source": "Facebook Marketplace",
    "title": "LEGO minifigure lot (about 65) with a bin of bricks and Star Wars 75079 Shadow Troopers",
    "location": "North Haven, CT",
    "miles": 32,
    "listed": "Listed 2 days ago",
    "asking": 200,
    "checked": "2026-12-24",
    "status": "Passed",
    "statusChanged": "2026-12-25",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All the minifigures laid out"
      },
      {
        "src": "02.jpg",
        "caption": "Close-up: camo clones, Ninjago, City and R2-D2"
      },
      {
        "src": "03.jpg",
        "caption": "Close-up: more of the minifigures"
      },
      {
        "src": "04.jpg",
        "caption": "75079 Shadow Troopers in bags with the manual"
      }
    ],
    "estimate": {
      "low": 190,
      "high": 290
    },
    "verdict": "Fair",
    "offer": 130,
    "summary": "About 65 minifigures, a loose bin the seller calls 4 gallons, and set 75079 Shadow Troopers in bags with its box and manual. The figures are mostly City police and crooks and Ninjago ninja, with some Star Wars clones and an R2-D2. The title says \"vintage\", but nearly everything looks 2010s. $200 is close to what it is worth, and North Haven is just outside our usual 20-mile circle, so it only makes sense at around $130. The seller wrote \"last day\", so it may be gone soon.",
    "items": [
      {
        "what": "75079 Shadow Troopers (in bags, box and manual, said to be complete)",
        "value": [
          18,
          25
        ],
        "note": "BrickLink used average $20"
      },
      {
        "what": "Star Wars figures: brown-camo clone troopers, a clone with green markings, R2-D2 and others",
        "value": [
          50,
          80
        ],
        "note": "rough count from blurry photos; the camo clones are probably from 75089"
      },
      {
        "what": "Ninjago figures (about 10, several Jays)",
        "value": [
          25,
          40
        ],
        "note": "resale only"
      },
      {
        "what": "Collectible, Chima and other figures (Patrick Star, a grey wizard that may be Gandalf)",
        "value": [
          35,
          50
        ],
        "note": "can't confirm versions"
      },
      {
        "what": "City and other common figures (about 25), plus loose figure parts",
        "value": [
          27,
          40
        ],
        "note": ""
      },
      {
        "what": "Loose bricks, 4 gallon bin",
        "value": [
          35,
          55
        ],
        "note": "weight not given; guessed 10 to 12 lb"
      }
    ]
  },
  {
    "id": "fb-1403439898393715",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/1403439898393715/",
    "source": "Facebook Marketplace",
    "title": "LEGO Pokémon Venusaur, Charizard and Blastoise 72153 (new, unopened)",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed recently (no time shown)",
    "asking": 450,
    "checked": "2026-12-24",
    "status": "Passed",
    "statusChanged": "2026-12-25",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "72153 box (back) in its shipping carton"
      }
    ],
    "estimate": {
      "low": 500,
      "high": 600
    },
    "verdict": "Fair",
    "offer": 350,
    "summary": "The big Pokémon display set, listed as new and unopened. New copies average about $548 on BrickLink over 10 sales, so $450 is a real saving but not a steal. There is only one photo, of the back of the box in its shipping carton, so check the seals before paying. The seller says it is a final price drop, cash only, and comes down after Christmas if unsold.",
    "items": [
      {
        "what": "72153 Venusaur, Charizard and Blastoise (new)",
        "value": [
          500,
          600
        ],
        "note": "BrickLink new average $548 (sales ran from $210 to $750)"
      }
    ]
  },
  {
    "id": "fb-4766551186911876",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/4766551186911876/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Hogwarts Express Book Nook 76450 (new in box)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed about an hour ago",
    "asking": 56,
    "checked": "2026-12-24",
    "status": "Passed",
    "statusChanged": "2026-12-25",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76450 box front"
      },
      {
        "src": "02.jpg",
        "caption": "Close-up of the set number"
      }
    ],
    "estimate": {
      "low": 65,
      "high": 90
    },
    "verdict": "Fair",
    "offer": 45,
    "summary": "Listed as brand new, with two photos of the front of the box, so ask whether the seals are intact. New copies average about $76 on BrickLink. That makes $56 a decent price but not a deal, and Norwalk is a 25-mile drive for one set. It would be worth it at around $45.",
    "items": [
      {
        "what": "76450 Book Nook: Hogwarts Express (new)",
        "value": [
          65,
          90
        ],
        "note": "BrickLink average: new $76, used $55"
      }
    ]
  },
  {
    "id": "fb-29539943865664621",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/29539943865664621/",
    "source": "Facebook Marketplace",
    "title": "LEGO Animal Crossing Creative Houses 77057 (new)",
    "location": "Bethel, CT",
    "miles": 9,
    "listed": "Listed 15 hours ago",
    "asking": 38,
    "checked": "2026-12-24",
    "status": "Passed",
    "statusChanged": "2026-12-25",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "77057 (stock photo from the listing)"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 70
    },
    "verdict": "Fair",
    "offer": 30,
    "summary": "Not our usual theme, low resale: Animal Crossing with lots of Friends-colour pieces (pink, magenta and teal). New copies average about $69 on BrickLink, but we value it lower because it is slow to resell. It is sold by a warehouse store in Bethel, and the photo we looked at is a stock picture, so check the actual box. The price is good if someone in the family wants it, but it is not one to buy for resale.",
    "items": [
      {
        "what": "77057 Creative Houses: Seasons of Fun (new)",
        "value": [
          50,
          70
        ],
        "note": "BrickLink new average $69 from 6 sales; valued lower for the theme"
      }
    ]
  },
  {
    "id": "fb-2208495873209638",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/2208495873209638/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars UCS Millennium Falcon 75192 (built, with minifigures and plaque)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 13 hours ago",
    "asking": 480,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 92% of the estimated value. A fair price for a used UCS Falcon, but not a deal. It would be worth another look at around $330.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 75192 with plaque and figures"
      }
    ],
    "estimate": {
      "low": 480,
      "high": 560
    },
    "verdict": "Fair",
    "offer": 330,
    "summary": "The big UCS Falcon, built, with the display plaque and what looks like most of the figures: Chewbacca, both Hans, Leia, Finn or Rey, BB-8, C-3PO, a porg and a mynock. No box or manuals are mentioned. Used copies average about $512 on BrickLink, so $480 is a fair price but not a deal.",
    "items": [
      {
        "what": "75192 UCS Millennium Falcon (built, no box or manuals mentioned)",
        "value": [
          480,
          560
        ],
        "note": "BrickLink used average $512 from 40 sales"
      }
    ]
  },
  {
    "id": "fb-1541110667935944",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/1541110667935944/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ninjago The Old Town 15th Anniversary 71861 (half built)",
    "location": "Waterbury, CT",
    "miles": 22,
    "listed": "Listed 13 hours ago",
    "asking": 200,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 91% of the estimated value. Close to full used value, there's no photo of the real set, and Ninjago isn't a theme we go after.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Screenshot of the LEGO store page used in the listing"
      }
    ],
    "estimate": {
      "low": 200,
      "high": 240
    },
    "verdict": "Fair",
    "offer": 130,
    "summary": "The seller built about half and says everything is still there, including all the minifigures. The first photo is only a screenshot of the LEGO store page, not the actual set. Used copies average about $237 on BrickLink from just 3 sales, and a half-built set without real photos is worth a little less.",
    "items": [
      {
        "what": "71861 The Old Town 15th Anniversary (half built, said to be complete)",
        "value": [
          200,
          240
        ],
        "note": "BrickLink average: used $237, new $287"
      }
    ]
  },
  {
    "id": "fb-1891821598632628",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/1891821598632628/",
    "source": "Facebook Marketplace",
    "title": "LEGO Marvel Hulk vs. Red Hulk 76078 (new, sealed)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 51 minutes ago",
    "asking": 150,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. That is slightly more than recent sealed sales, which average $143.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76078 box front"
      }
    ],
    "estimate": {
      "low": 120,
      "high": 160
    },
    "verdict": "Pass",
    "summary": "A retired Marvel set with Hulk, Red Hulk, She-Hulk and Red She-Hulk. The seller says the seals are intact and the box is in great shape. New copies average about $143 on BrickLink, so $150 is full price.",
    "items": [
      {
        "what": "76078 Hulk vs. Red Hulk (sealed)",
        "value": [
          120,
          160
        ],
        "note": "BrickLink average: new $143, used $97"
      }
    ]
  },
  {
    "id": "fb-1889189442428427",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/1889189442428427/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Tenoo Jedi Temple 75358 (new in box)",
    "location": "Bridgeport, CT",
    "miles": 20,
    "listed": "Listed a day ago",
    "asking": 20,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 118% of the estimated value. New copies sell for about $17, so there is no saving and it is a 20-mile drive.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75358 box, front and back"
      }
    ],
    "estimate": {
      "low": 14,
      "high": 20
    },
    "verdict": "Pass",
    "summary": "A small 4+ Star Wars set with Yoda, Lys Solay and Kai Brightstar. The box has some corner wear. New copies average about $17 on BrickLink.",
    "items": [
      {
        "what": "75358 Tenoo Jedi Temple (new)",
        "value": [
          14,
          20
        ],
        "note": "BrickLink new average $17 from 29 sales"
      }
    ]
  },
  {
    "id": "fb-2091142291577740",
    "added": "2026-12-24",
    "url": "https://www.facebook.com/marketplace/item/2091142291577740/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Back to the Future DeLorean 10300 (new, sealed)",
    "location": "Wolcott, CT",
    "miles": 27,
    "listed": "Listed 19 hours ago",
    "asking": 150,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 105% of the estimated value. The price is firm and above the average sealed sale of $137.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10300 box (stock photos from the listing)"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 160
    },
    "verdict": "Pass",
    "summary": "Listed as factory sealed and priced firm at $150. The photos are stock pictures, not the actual box. New copies average about $137 on BrickLink and used ones about $98.",
    "items": [
      {
        "what": "10300 DeLorean Time Machine (sealed)",
        "value": [
          125,
          160
        ],
        "note": "BrickLink average: new $137, used $98"
      }
    ]
  },
  {
    "id": "eb-377756245549",
    "added": "2026-12-24",
    "url": "https://www.ebay.com/itm/377756245549",
    "source": "eBay (local pickup)",
    "title": "LEGO Star Wars Imperial Assault Carrier 75106 (sealed)",
    "location": "Branford, CT",
    "miles": 38,
    "listed": "Listed 1 day ago (Buy It Now or best offer)",
    "asking": 315,
    "checked": "2026-12-24",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. Sealed copies sell for about $275 on average, and we would build it, so a used one at about $139 makes more sense.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75106 box front"
      }
    ],
    "estimate": {
      "low": 250,
      "high": 300
    },
    "verdict": "Pass",
    "summary": "A retired Star Wars Rebels set. The seller says it is sealed with every piece present, though eBay lists the condition as \"New (Other)\". New copies average about $275 on BrickLink and used ones about $139.",
    "items": [
      {
        "what": "75106 Imperial Assault Carrier (sealed)",
        "value": [
          250,
          300
        ],
        "note": "BrickLink average: new $275, used $139"
      }
    ]
  },
  {
    "id": "fb-1848892493087269",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/1848892493087269/",
    "source": "Facebook Marketplace",
    "title": "LEGO Creator 3-in-1 Monster Burger Truck 31104 (new in box)",
    "location": "Bethlehem, CT",
    "miles": 20,
    "listed": "Listed 3 hours ago",
    "asking": 25,
    "checked": "2026-12-23",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "31104 Monster Burger Truck, boxed"
      }
    ],
    "estimate": {
      "low": 29,
      "high": 42
    },
    "verdict": "Fair",
    "offer": 20,
    "summary": "Retired Creator 3-in-1 set, listed as new; the one photo shows only the front of the box, so ask if it is still sealed. Used copies average about $29 on BrickLink and new ones about $42. $25 is a fair price rather than a steal, and 20 miles is a long drive for one small set. The same seller also has the Lunar Roving Vehicle (60348) for $20, so a bundle would make more sense.",
    "items": [
      {
        "what": "31104 Monster Burger Truck (new)",
        "value": [
          29,
          42
        ],
        "note": "BrickLink avg: used $29, new $42"
      }
    ]
  },
  {
    "id": "fb-1910142466653067",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/1910142466653067/",
    "source": "Facebook Marketplace",
    "title": "LEGO City Lunar Roving Vehicle 60348 (new in box)",
    "location": "Bethlehem, CT",
    "miles": 20,
    "listed": "Listed 3 hours ago",
    "asking": 20,
    "checked": "2026-12-23",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Just not interested. Low value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "60348 Lunar Roving Vehicle, boxed"
      }
    ],
    "estimate": {
      "low": 18,
      "high": 31
    },
    "verdict": "Fair",
    "offer": 15,
    "summary": "City space set with three astronauts, listed as new; the one photo shows only the front of the box, so ask if it is sealed. Used copies average about $18 on BrickLink and new ones about $31. City is not our usual theme and has low resale, so it only makes sense bundled with the same seller's Monster Burger Truck.",
    "items": [
      {
        "what": "60348 Lunar Roving Vehicle (new)",
        "value": [
          18,
          31
        ],
        "note": "BrickLink avg: used $18, new $31"
      }
    ]
  },
  {
    "id": "fb-1884246202917418",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/1884246202917418/",
    "source": "Facebook Marketplace",
    "title": "LEGO Santa's Post Office 10339 (partly built, with box and instructions)",
    "location": "Hamden, CT",
    "miles": 28,
    "listed": "Listed 14 hours ago",
    "asking": 95,
    "checked": "2026-12-23",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 86% of the estimated value. Fair price, but not far enough under value for a 28-mile drive. Around $65 would be a deal.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10339 Santa's Post Office, partly built in front of its box"
      }
    ],
    "estimate": {
      "low": 100,
      "high": 120
    },
    "verdict": "Fair",
    "summary": "Winter Village set from 2024, partly built. The seller says all pieces, instructions and stickers are included, but no minifigures are visible in the two photos and the box is torn. Used copies average about $116 on BrickLink, so $95 is fair but not a bargain.",
    "items": [
      {
        "what": "10339 Santa's Post Office (partly built, said to be complete)",
        "value": [
          100,
          120
        ],
        "note": "BrickLink used avg $116 (10 sales)"
      }
    ]
  },
  {
    "id": "fb-2235364877057017",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/2235364877057017/",
    "source": "Facebook Marketplace",
    "title": "LEGO Pokémon Arcanine 72160 (new, unopened)",
    "location": "New Milford, CT",
    "miles": 14,
    "listed": "Listed 18 hours ago",
    "asking": 85,
    "checked": "2026-12-23",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 102% of the estimated value. New copies already sell for about $81, and it is still in stores.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "72160 Arcanine, boxed"
      }
    ],
    "estimate": {
      "low": 74,
      "high": 92
    },
    "verdict": "Pass",
    "summary": "Unopened 2026 Pokémon set that is still sold in stores for $110. New copies average about $81 on BrickLink, so $85 is no saving over buying online.",
    "items": [
      {
        "what": "72160 Arcanine (new)",
        "value": [
          74,
          92
        ],
        "note": "BrickLink new avg $81; no used sales yet"
      }
    ]
  },
  {
    "id": "fb-1192412187106859",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/1192412187106859/",
    "source": "Facebook Marketplace",
    "title": "LEGO Speed Champions Corvette C8.R and 1968 Corvette 76903 (new in box)",
    "location": "Bethlehem, CT",
    "miles": 20,
    "listed": "Listed 3 hours ago",
    "asking": 40,
    "checked": "2026-12-23",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 114% of the estimated value. Close to the full new price, and we would build it, so the used price of about $24 matters more.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76903 Corvette two-pack, boxed"
      }
    ],
    "estimate": {
      "low": 24,
      "high": 46
    },
    "verdict": "Pass",
    "summary": "Retired Speed Champions two-pack, listed as new. Used copies average about $24 on BrickLink and new ones about $47, so $40 is close to the full new price.",
    "items": [
      {
        "what": "76903 Corvette C8.R and 1968 Corvette (new)",
        "value": [
          24,
          46
        ],
        "note": "BrickLink avg: used $24, new $47"
      }
    ]
  },
  {
    "id": "fb-1226541389707257",
    "added": "2026-12-23",
    "url": "https://www.facebook.com/marketplace/item/1226541389707257/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Wildflower Bouquet 10313 (new, sealed)",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Listed 22 hours ago",
    "asking": 40,
    "checked": "2026-12-23",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 123% of the estimated value. It is priced at the going rate for a new one.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10313 Wildflower Bouquet, sealed box"
      }
    ],
    "estimate": {
      "low": 25,
      "high": 40
    },
    "verdict": "Pass",
    "summary": "Sealed Botanical Collection set. Used copies average about $25 on BrickLink and new ones about $40, so the asking price is the going rate for a new one. Not our usual theme.",
    "items": [
      {
        "what": "10313 Wildflower Bouquet (sealed)",
        "value": [
          25,
          40
        ],
        "note": "BrickLink avg: used $25, new $40"
      }
    ]
  },
  {
    "id": "eb-117574753647",
    "added": "2026-12-23",
    "url": "https://www.ebay.com/itm/117574753647",
    "source": "eBay (local pickup)",
    "title": "Vintage 1970s LEGO bricks in set 190 box (auction, looks like a relist)",
    "location": "Brewster, NY",
    "miles": 20,
    "listed": "Auction ends Tue Dec 29 9:23am, current bid $50 (no bids yet)",
    "asking": 50,
    "checked": "2026-12-23",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 80% of the estimated value. This looks like the same Brewster lot we passed on before, at the same opening bid.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Three trays of 1970s bricks in the 190 box"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "A worn, taped 1970s box for set 190 filled with loose vintage bricks from different sets, plus a baseplate, wheels and windows. It appears to be the same lot already passed on twice. No bids at the $50 opening price.",
    "items": [
      {
        "what": "Loose 1970s bricks, baseplate and worn 190 box",
        "value": [
          45,
          80
        ],
        "note": "mixed, not a complete 190"
      }
    ]
  },
  {
    "id": "fb-1733173041749507",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1733173041749507/",
    "source": "Facebook Marketplace",
    "title": "LEGO Brick Bank 10251 (built; listed as \"Lego Building\")",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 150,
    "checked": "2026-12-22",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10251 Brick Bank, built"
      }
    ],
    "estimate": {
      "low": 270,
      "high": 370
    },
    "verdict": "Deal",
    "offer": 130,
    "summary": "Built Brick Bank (10251), a retired modular building that looks complete from the outside. Used copies average $372 on BrickLink; the estimate is lower because only one possible minifigure is visible and no instructions are mentioned. The listing has no description and one photo, the seller has 3.5 stars from 6 ratings, and these buildings are often copied by clone brands, so check for the LEGO name on the studs and ask about minifigures, instructions and missing parts. Same seller has three more modulars.",
    "items": [
      {
        "what": "10251 Brick Bank (built)",
        "value": [
          270,
          370
        ],
        "note": "BrickLink used avg $372 (45 sales)"
      }
    ]
  },
  {
    "id": "fb-3037028116638491",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/3037028116638491/",
    "source": "Facebook Marketplace",
    "title": "LEGO Grand Emporium 10211 (built; listed as \"Lego Building\")",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 150,
    "checked": "2026-12-22",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10211 Grand Emporium, built"
      },
      {
        "src": "02.jpg",
        "caption": "Close-up: window washer figure, flags and awnings in place"
      }
    ],
    "estimate": {
      "low": 230,
      "high": 305
    },
    "verdict": "Deal",
    "offer": 130,
    "summary": "Built Grand Emporium (10211), a retired 2010 modular building, with the window washer figure, flags and awnings in place. Used copies average $306 on BrickLink; the estimate allows for unseen minifigures and no instructions mentioned. The listing has no description and one photo, the seller has 3.5 stars from 6 ratings, and these buildings are often copied by clone brands, so check for the LEGO name on the studs and ask about minifigures, instructions and missing parts.",
    "items": [
      {
        "what": "10211 Grand Emporium (built)",
        "value": [
          230,
          305
        ],
        "note": "BrickLink used avg $306 (37 sales)"
      }
    ]
  },
  {
    "id": "fb-1742991947211906",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1742991947211906/",
    "source": "Facebook Marketplace",
    "title": "LEGO Parisian Restaurant 10243 (built; listed as \"Lego Building\")",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 100,
    "checked": "2026-12-22",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10243 Parisian Restaurant, built"
      }
    ],
    "estimate": {
      "low": 150,
      "high": 200
    },
    "verdict": "Deal",
    "offer": 85,
    "summary": "Built Parisian Restaurant (10243), a retired modular building that looks complete from the front. Used copies average $204 on BrickLink; no minifigures are visible and no instructions are mentioned, so the estimate is lower. The listing has no description and one photo, the seller has 3.5 stars from 6 ratings, and these buildings are often copied by clone brands, so check for the LEGO name on the studs and ask about minifigures, instructions and missing parts.",
    "items": [
      {
        "what": "10243 Parisian Restaurant (built)",
        "value": [
          150,
          200
        ],
        "note": "BrickLink used avg $204 (44 sales)"
      }
    ]
  },
  {
    "id": "fb-2471730176983733",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/2471730176983733/",
    "source": "Facebook Marketplace",
    "title": "Pile of LEGO instruction books only (Star Wars, Technic, City, Mindstorms)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 18 hours ago",
    "asking": 20,
    "checked": "2026-12-22",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Instruction books including 7660, 8095 and Technic 8294"
      },
      {
        "src": "02.jpg",
        "caption": "More books: 8088 ARC-170, 75154 TIE Striker, 7669, 8095"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 55
    },
    "verdict": "Deal",
    "offer": 15,
    "summary": "Instruction books only, no bricks. About ten Star Wars books are visible (8088 ARC-170, 8095, 7669, 7660, 75154 TIE Striker, a Clone Turbo Tank and others) plus City, Technic and Mindstorms. Most sell for $2–3 each used and the ARC-170 book about $9, so it is cheap for the pile but only worth it if you want the books or don't mind selling them one by one.",
    "items": [
      {
        "what": "8088 ARC-170 Starfighter book",
        "value": [
          7,
          10
        ],
        "note": "BrickLink used avg $8.58"
      },
      {
        "what": "Other Star Wars books (about 9 visible)",
        "value": [
          17,
          30
        ],
        "note": "8095, 7669 and 75154 average $2–2.50 each"
      },
      {
        "what": "City and Mindstorms books",
        "value": [
          6,
          15
        ],
        "note": "rough guess; Technic books not counted"
      }
    ]
  },
  {
    "id": "fb-1729942372254043",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1729942372254043/",
    "source": "Facebook Marketplace",
    "title": "LEGO Assembly Square 10255 (built; listed as \"Lego Building\")",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 200,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. Used copies average about $210 complete, and no minifigures or instructions are confirmed. Only worth adding as part of a bundle with the seller's other buildings.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10255 Assembly Square, built"
      }
    ],
    "estimate": {
      "low": 165,
      "high": 210
    },
    "verdict": "Pass",
    "summary": "Built Assembly Square (10255) that looks complete from the front. Used copies average $210 on BrickLink, so $200 without confirmed minifigures or instructions is full price. Same seller as the Brick Bank, Grand Emporium and Parisian Restaurant.",
    "items": [
      {
        "what": "10255 Assembly Square (built)",
        "value": [
          165,
          210
        ],
        "note": "BrickLink used avg $210 (44 sales)"
      }
    ]
  },
  {
    "id": "fb-1877590666765585",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1877590666765585/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Millennium Falcon 75105 (built, no minifigures shown)",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 8 hours ago",
    "asking": 75,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 150% of the estimated value. Used copies average about $79 with the minifigures, and none are shown here.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Millennium Falcon, probably 75105 (The Force Awakens)"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 60
    },
    "verdict": "Pass",
    "summary": "Built Millennium Falcon, probably 75105 from The Force Awakens (rectangular dish). The seller says all pieces are included, but no minifigures appear in either photo. Used copies average $79 complete, so $75 is too much without the figures.",
    "items": [
      {
        "what": "75105 Millennium Falcon (built, no minifigures shown)",
        "value": [
          40,
          60
        ],
        "note": "probably; BrickLink used avg $79 (39 sales)"
      }
    ]
  },
  {
    "id": "fb-1933363471361641",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1933363471361641/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter 76423 Hogwarts Express & Hogsmeade Station (sealed)",
    "location": "New Haven, CT",
    "miles": 30,
    "listed": "Listed 15 hours ago",
    "asking": 100,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 87% of the estimated value. New copies sell for about $116, so there is little room for resale, and you already own this set.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76423, sealed box"
      }
    ],
    "estimate": {
      "low": 105,
      "high": 125
    },
    "verdict": "Fair",
    "summary": "Sealed Hogwarts Express & Hogsmeade Station (76423) from a highly rated seller. New copies average about $116 on BrickLink, and the family already has this set.",
    "items": [
      {
        "what": "76423 Hogwarts Express & Hogsmeade Station (sealed)",
        "value": [
          105,
          125
        ],
        "note": "BrickLink new avg $116 (38 sales)"
      }
    ]
  },
  {
    "id": "fb-1846409493312297",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1846409493312297/",
    "source": "Facebook Marketplace",
    "title": "LEGO Pirates lot: 8 minifigures and 2 rowboats (from 70411 and 70412)",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed a day ago",
    "asking": 65,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 130% of the estimated value. The two complete sets these came from average about $74 and $49 used, so $65 for just the figures and boats is high.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Eight 2015 Pirates figures, two rowboats and accessories"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 60
    },
    "verdict": "Pass",
    "summary": "Eight 2015 Pirates minifigures (Governor, two bluecoat soldiers, a woman in a blue coat, four pirates), two rowboats, chests and weapons from Soldiers Fort 70412 and Treasure Island 70411. The figures look clean, but the complete used sets average only $74 and $49.",
    "items": [
      {
        "what": "8 Pirates minifigures",
        "value": [
          32,
          46
        ],
        "note": "estimated from the used set prices"
      },
      {
        "what": "2 rowboats, chests, weapons, gems",
        "value": [
          8,
          14
        ]
      }
    ]
  },
  {
    "id": "fb-1259545849853254",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/1259545849853254/",
    "source": "Facebook Marketplace",
    "title": "3 lb of loose LEGO in a white bin",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listed 20 hours ago",
    "asking": 35,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 250% of the estimated value. That is nearly $12 per pound for ordinary mixed bricks worth $3–5 per pound.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bin of mixed bricks"
      }
    ],
    "estimate": {
      "low": 10,
      "high": 18
    },
    "verdict": "Pass",
    "summary": "About 3 lb of mixed loose bricks, wheels and plates with a small red car. No minifigures or recognizable sets visible.",
    "items": [
      {
        "what": "About 3 lb mixed bricks",
        "value": [
          10,
          18
        ],
        "note": "at $3–5/lb"
      }
    ]
  },
  {
    "id": "fb-2673245073190226",
    "added": "2026-12-22",
    "url": "https://www.facebook.com/marketplace/item/2673245073190226/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars Republic Frigate 7964 (in bags, 2 of 5 minifigures)",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listing date not shown",
    "asking": 175,
    "checked": "2026-12-22",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 167% of the estimated value. The two most valuable minifigures, Commander Wolffe and the Wolfpack clone, are missing, and they make up most of this set's value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "7964 in four bags, with Quinlan Vos and Eeth Koth"
      }
    ],
    "estimate": {
      "low": 80,
      "high": 130
    },
    "verdict": "Pass",
    "summary": "Republic Frigate (7964, 2011) taken apart in four bags and \"mostly complete\", with no box or instructions. Complete used copies average $308, but most of that is the missing Commander Wolffe ($162) and Wolfpack clone ($80). The two included figures look like Quinlan Vos and Eeth Koth, about $49 together.",
    "items": [
      {
        "what": "Quinlan Vos and Eeth Koth minifigures",
        "value": [
          40,
          50
        ],
        "note": "BrickLink used avg $15 and $34"
      },
      {
        "what": "7964 bricks, mostly complete",
        "value": [
          40,
          80
        ],
        "note": "missing Wolffe, Wolfpack clone and Yoda"
      }
    ]
  },
  {
    "id": "fb-1706514784460211",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/1706514784460211/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars bulk lot: 12 sets and 57 minifigures (AT-TE, Kylo Ren's Shuttle, Imperial Light Cruiser)",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Listed 13 hours ago",
    "asking": 250,
    "checked": "2026-12-21",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "SOLD",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The 57 minifigures: about 20 clone troopers (501st, 332nd, 212th, 187th), 13 battle droids, snowtroopers, stormtroopers, plus Ahsoka, Mace Windu, Vader, Anakin and Boba Fett"
      },
      {
        "src": "02.jpg",
        "caption": "75337 AT-TE Walker, built"
      },
      {
        "src": "03.jpg",
        "caption": "75256 Kylo Ren's Shuttle and 75315 Imperial Light Cruiser, built"
      },
      {
        "src": "04.jpg",
        "caption": "Bin of the other partly built sets (TIE, Republic fighters, Rogue One ships)"
      }
    ],
    "estimate": {
      "low": 450,
      "high": 650
    },
    "verdict": "Deal",
    "offer": 210,
    "summary": "Seller says 12 Star Wars sets in various stages of assembly with all parts present, plus 57 minifigures, sold only as one lot. Three sets are built and identifiable (75337 AT-TE, 75256 Kylo Ren's Shuttle, 75315 Imperial Light Cruiser), worth about $280 together used on BrickLink. The minifigures are the big draw: about 20 recent clone troopers from the battle packs, 13 battle droids, 8 snowtroopers and some named characters, worth roughly $200–300 on their own. Even after allowing for missing pieces in the bin of half-built sets, $250 is well under half of what this is worth.",
    "items": [
      {
        "what": "75337 AT-TE Walker (built)",
        "value": [
          70,
          90
        ],
        "note": "BrickLink used avg $79 (75 sales)"
      },
      {
        "what": "75315 Imperial Light Cruiser (built)",
        "value": [
          75,
          95
        ],
        "note": "BrickLink used avg $94"
      },
      {
        "what": "75256 Kylo Ren's Shuttle (built)",
        "value": [
          70,
          100
        ],
        "note": "BrickLink used avg $106; minifigs unclear"
      },
      {
        "what": "9 other sets, partly built, in a bin",
        "value": [
          90,
          150
        ],
        "note": "can't identify them all from the photos; all parts claimed present"
      },
      {
        "what": "57 minifigures (about 20 clones, 13 battle droids, 8 snowtroopers, 6 stormtroopers, Ahsoka, Mace Windu, Vader, Anakin, Boba Fett)",
        "value": [
          150,
          220
        ],
        "note": "some of these belong to the sets above"
      }
    ]
  },
  {
    "id": "fb-1190973983351006",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/1190973983351006/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars minifigure lot of 16 (Shadow Guard, Royal Guard, Senate Commando, Sith Trooper)",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Listed 12 hours ago",
    "asking": 80,
    "checked": "2026-12-21",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All 16 minifigures with extra blasters"
      }
    ],
    "estimate": {
      "low": 80,
      "high": 110
    },
    "verdict": "Fair",
    "summary": "16 Star Wars minifigures from a seller who lists a lot of minifig lots (pickup only at the Danbury Hobby Lobby, through Dec 24). The better ones are the Shadow Guard, Royal Guard, Senate Commando, Sith Trooper, Shadow Stormtrooper and Kashyyyk clone; the rest are common Imperial crew and troopers. $80 is about what they're worth, so it's a fair price rather than a deal.",
    "items": [
      {
        "what": "Shadow Guard, Royal Guard, Senate Commando, Sith Trooper, Shadow Stormtrooper, Kashyyyk Clone",
        "value": [
          50,
          70
        ],
        "note": "probably; better figures"
      },
      {
        "what": "10 other figures (Imperial crew, First Order and Republic troopers, Rebels)",
        "value": [
          30,
          40
        ],
        "note": "common"
      }
    ]
  },
  {
    "id": "fb-2602389810271588",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/2602389810271588/",
    "source": "Facebook Marketplace",
    "title": "Huge lot of LEGO instruction manuals only (Saturn V, Ninjago City Gardens, Ecto-1, DeLorean, Bowser and more)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 14 hours ago",
    "asking": 100,
    "checked": "2026-12-21",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Some of the manuals: Saturn V, Ninjago City Gardens, Ecto-1, Back to the Future, Bowser, The Office, Daily Bugle, Harry Potter"
      }
    ],
    "estimate": {
      "low": 100,
      "high": 170
    },
    "verdict": "Fair",
    "summary": "Instruction books only, no bricks, sold as one lot. There are manuals for big sets (Saturn V, Ninjago City Gardens, Ecto-1, the DeLorean, Bowser, Daily Bugle, The Office, Harry Potter Diagon Alley shops) that sell for $10–25 each, plus dozens of smaller Ninjago, Star Wars and Harry Potter books. They're only worth it for resale, which is slow work, so $100 is a fair price but not a deal for us.",
    "items": [
      {
        "what": "Manuals for about 10 large sets",
        "value": [
          70,
          120
        ],
        "note": "BrickLink instructions sell $10–25 each"
      },
      {
        "what": "Dozens of smaller set manuals",
        "value": [
          30,
          50
        ],
        "note": "can't count them all"
      }
    ]
  },
  {
    "id": "eb-227671101277",
    "added": "2026-12-21",
    "url": "https://www.ebay.com/itm/227671101277",
    "source": "eBay (local pickup)",
    "title": "Lot of 50 LEGO Friends sets with instructions (auction)",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Auction ends Sun Dec 27 9:05pm, current bid $21 (reserve not met)",
    "asking": 21,
    "checked": "2026-12-21",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bigger sets: Amusement Park Roller Coaster, Pop Star Tour Bus, Friendship Bus, Rescue Mission Boat, Private Jet, Riding Club (boxed)"
      },
      {
        "src": "02.jpg",
        "caption": "The whole table of 50 sets, each bagged with its instructions"
      }
    ],
    "estimate": {
      "low": 350,
      "high": 500
    },
    "verdict": "Unsure",
    "offer": 200,
    "summary": "Not our usual theme, low resale. About 50 LEGO Friends sets, each bagged with its instructions, including big ones like 41130 Amusement Park Roller Coaster, 41106 Pop Star Tour Bus, 41395 Friendship Bus and 41381 Rescue Mission Boat; most of the rest are small sets. The $21 bid means nothing yet because there's a reserve we can't see, and the price will rise. All Friends colours, so it's only worth it as a cheap resale bundle: don't bid more than about $200.",
    "items": [
      {
        "what": "About 8 large sets (41130, 41106, 41395, 41381, 41100, 41126 boxed and others)",
        "value": [
          200,
          280
        ],
        "note": "probably; Friends resells slowly"
      },
      {
        "what": "About 40 small sets with instructions",
        "value": [
          150,
          220
        ],
        "note": "$4–6 each"
      }
    ]
  },
  {
    "id": "fb-1071669969292481",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/1071669969292481/",
    "source": "Facebook Marketplace",
    "title": "25 LEGO minifigures: Superman, Zod, Batman, Joker, Ninja Turtles, Jack Sparrow, Simpsons",
    "location": "Middlebury, CT",
    "miles": 19,
    "listed": "Listed 10 hours ago",
    "asking": 180,
    "checked": "2026-12-21",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 138% of the estimated value. Mostly common licensed minifigures from a reseller, two of them incomplete; worth about $110–150 together.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All 25 minifigures"
      }
    ],
    "estimate": {
      "low": 110,
      "high": 150
    },
    "verdict": "Pass",
    "summary": "25 minifigures from a reseller: Man of Steel Superman (x4) and Zod, three Batmen, Joker, four Ninja Turtles (one missing its head), Jack Sparrow and four pirates, Simpsons, Stay Puft, a classic spaceman, Santa and an elf. Nothing rare, and $180 is above what they're worth.",
    "items": [
      {
        "what": "DC figures (4 Superman, Zod, 3 Batman, Joker)",
        "value": [
          45,
          60
        ]
      },
      {
        "what": "4 Ninja Turtles, 5 Pirates of the Caribbean figures",
        "value": [
          35,
          50
        ],
        "note": "one Turtle has no head"
      },
      {
        "what": "Simpsons, Stay Puft, classic spaceman, Santa, elf",
        "value": [
          30,
          40
        ]
      }
    ]
  },
  {
    "id": "fb-1218400937188088",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/1218400937188088/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter 75947 Hagrid's Hut: Buckbeak's Rescue (complete, with box and instructions)",
    "location": "Ridgefield, CT",
    "miles": 17,
    "listed": "Listed 15 hours ago",
    "asking": 40,
    "checked": "2026-12-21",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. Complete with box and all six minifigures, but used copies sell for about $30 on BrickLink.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Box, instructions, bagged pieces and the six minifigures"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 45
    },
    "verdict": "Fair",
    "summary": "Complete 75947 Hagrid's Hut with box, instructions and all six minifigures. BrickLink used sales average about $30, so $40 is a little over value.",
    "items": [
      {
        "what": "75947 Hagrid's Hut: Buckbeak's Rescue (complete, box, instructions)",
        "value": [
          30,
          45
        ],
        "note": "BrickLink used avg $30 (32 sales)"
      }
    ]
  },
  {
    "id": "fb-1963699917929681",
    "added": "2026-12-21",
    "url": "https://www.facebook.com/marketplace/item/1963699917929681/",
    "source": "Facebook Marketplace",
    "title": "LEGO DC Batman 76240 Batmobile Tumbler (built, complete with minifigures)",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Listed 13 hours ago",
    "asking": 200,
    "checked": "2026-12-21",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 105% of the estimated value. Complete built Tumbler with Batman and Joker; used copies sell for about $189 on BrickLink.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built Tumbler with its stand, Batman and Joker"
      }
    ],
    "estimate": {
      "low": 170,
      "high": 210
    },
    "verdict": "Fair",
    "summary": "Built 76240 Tumbler said to be complete with its Batman and Joker minifigures and the stand (same seller as the Star Wars bulk lot). BrickLink used sales average about $189, so $200 is a fair price, not a deal.",
    "items": [
      {
        "what": "76240 Batmobile Tumbler (built, with minifigures)",
        "value": [
          170,
          210
        ],
        "note": "BrickLink used avg $189 (16 sales)"
      }
    ]
  },
  {
    "id": "fb-1200251065664291",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/1200251065664291/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Hogwarts Castle 71043 (built, complete, with acrylic display case)",
    "location": "Wolcott, CT",
    "miles": 28,
    "listed": "Listed 20 hours ago",
    "asking": 400,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 118% of the estimated value. Built Hogwarts plus a display case is worth roughly $300–380 used, and the seller says $400 firm.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built Hogwarts Castle in its acrylic case, with the four main minifigures in front"
      }
    ],
    "estimate": {
      "low": 300,
      "high": 380
    },
    "verdict": "Pass",
    "summary": "Built 71043 Hogwarts Castle (6,020 pieces), described as 100% complete with no box, displayed in a clear acrylic case. Four minifigures are visible in front; the 27 microfigures aren't shown. Used copies sold on BrickLink for about $237 on average over the last 6 months (top sale $375), so even with the case $400 firm is above what it's worth used.",
    "items": [
      {
        "what": "71043 Hogwarts Castle (built, no box)",
        "value": [
          260,
          320
        ],
        "note": "BrickLink used avg $237, max $375 (36 sales)"
      },
      {
        "what": "Acrylic display case",
        "value": [
          40,
          60
        ],
        "note": "estimate"
      }
    ]
  },
  {
    "id": "fb-1177909581272953",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/1177909581272953/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter Hogwarts Castle 71043 (new, sealed, damaged box)",
    "location": "Wolcott, CT",
    "miles": 28,
    "listed": "Listed 19 hours ago",
    "asking": 450,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 145% of the estimated value. A sealed copy just under the $469.99 retail price; we build everything, and built copies sell for far less.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the sealed 71043 box"
      }
    ],
    "estimate": {
      "low": 280,
      "high": 340
    },
    "verdict": "Pass",
    "summary": "Sealed 71043 Hogwarts Castle with a damaged box, $450 (retail $469.99). Same Wolcott seller as the built Hogwarts and Bowser listings. Since we build everything, it's valued at used price (BrickLink used avg about $237, new sales avg about $296); $450 is well above that.",
    "items": [
      {
        "what": "71043 Hogwarts Castle (new, sealed, damaged box)",
        "value": [
          280,
          340
        ],
        "note": "valued as used; BrickLink new avg ~$296, used avg ~$237"
      }
    ]
  },
  {
    "id": "fb-1170025852662379",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/1170025852662379/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ninjago City of Stiix 70732 (built, 95–98% complete, all minifigs, instructions)",
    "location": "Norwalk, CT",
    "miles": 27,
    "listed": "Listed a day ago",
    "asking": 325,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 112% of the estimated value. Matches what complete used copies sell for, and it's only 95–98% complete; Ninjago is resale-only for us.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built City of Stiix with the boat, speeder and the ten minifigures"
      }
    ],
    "estimate": {
      "low": 260,
      "high": 320
    },
    "verdict": "Pass",
    "summary": "Built 70732 City of Stiix (2017), with instructions and all the minifigures (Ninja, Ghost Warriors and Ronin are visible). The seller says it's 95–98% complete. The last two used copies on BrickLink sold for about $315–325, so $325 is full price for a slightly incomplete set; Ninjago is resale-only for us.",
    "items": [
      {
        "what": "70732 City of Stiix (built, 95–98% complete, minifigs, manual)",
        "value": [
          260,
          320
        ],
        "note": "BrickLink used avg $320 (2 sales); discounted for missing parts"
      }
    ]
  },
  {
    "id": "fb-2306417776590563",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/2306417776590563/",
    "source": "Facebook Marketplace",
    "title": "LEGO Super Mario The Mighty Bowser 71411 (built, with display case)",
    "location": "Wolcott, CT",
    "miles": 28,
    "listed": "Listed 18 hours ago",
    "asking": 320,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 139% of the estimated value. Well above what a used Mighty Bowser sells for, even counting the display case; Super Mario isn't our usual theme.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built Mighty Bowser in its display case (the Bowser's Muscle Car box on top doesn't appear to be included)"
      }
    ],
    "estimate": {
      "low": 200,
      "high": 260
    },
    "verdict": "Pass",
    "summary": "Built 71411 The Mighty Bowser (2,807 pieces, retired) in an acrylic display case, sold \"as is\". A sealed 71431 Bowser's Muscle Car box sits on top of the case in the photos, but the listing doesn't say it's included. Used copies averaged about $153 on BrickLink (top sale about $290), so $320 is too high. Not our usual theme, low resale.",
    "items": [
      {
        "what": "71411 The Mighty Bowser (built, as is)",
        "value": [
          170,
          220
        ],
        "note": "BrickLink used avg $153, max $290 (11 sales)"
      },
      {
        "what": "Acrylic display case",
        "value": [
          30,
          40
        ],
        "note": "estimate"
      }
    ]
  },
  {
    "id": "fb-1067298196402381",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/1067298196402381/",
    "source": "Facebook Marketplace",
    "title": "LEGO Friends bin, 25 lb (partial sets, mini-dolls, accessories)",
    "location": "Norwalk, CT",
    "miles": 27,
    "listed": "Listed a day ago",
    "asking": 80,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 107% of the estimated value. A Friends bin full of Friends-colour pieces at about bulk price; not our usual theme, low resale.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Some of the partly built Friends sets laid out, with the bin behind"
      }
    ],
    "estimate": {
      "low": 60,
      "high": 90
    },
    "verdict": "Pass",
    "summary": "25 lb bin of LEGO Friends partial sets (a Heartlake school, houses, a camper, Disney storybook sets and micro builds), plus a pile of about 40 mini-dolls and animals. The asking price has dropped from $100 to $80. Lots of Friends-colour pieces (pink, lavender, aqua), which brings the bulk value down. Not our usual theme, low resale.",
    "items": [
      {
        "what": "About 25 lb of Friends bricks and partial sets",
        "value": [
          45,
          70
        ],
        "note": "Friends colours; lower than the usual $3–5/lb"
      },
      {
        "what": "About 40 Friends mini-dolls and animals",
        "value": [
          15,
          20
        ],
        "note": "rough count from the photo"
      }
    ]
  },
  {
    "id": "fb-1178522444541438",
    "added": "2026-12-20",
    "url": "https://www.facebook.com/marketplace/item/1178522444541438/",
    "source": "Facebook Marketplace",
    "title": "LEGO Icons Lord of the Rings Barad-dûr 10333 (new, sealed)",
    "location": "Ridgefield, CT",
    "miles": 17,
    "listed": "Listed 22 hours ago",
    "asking": 425,
    "checked": "2026-12-20",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 137% of the estimated value. A sealed copy a little under the $459.99 retail price; we build everything, and used copies sell for about $300.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the sealed Barad-dûr box"
      }
    ],
    "estimate": {
      "low": 280,
      "high": 340
    },
    "verdict": "Pass",
    "summary": "Sealed 10333 Barad-dûr (5,471 pieces, $459.99 retail); the seller says LEGO is out of stock. Lord of the Rings is a good theme, but valued at used price (BrickLink used avg about $302, new avg about $369) $425 is well over. Only worth it if Alex wants it sealed.",
    "items": [
      {
        "what": "10333 Barad-dûr (new, sealed)",
        "value": [
          280,
          340
        ],
        "note": "valued as used; BrickLink used avg $302, new avg $369"
      }
    ]
  },
  {
    "id": "fb-1194316359758390",
    "added": "2026-12-19",
    "url": "https://www.facebook.com/marketplace/item/1194316359758390/",
    "source": "Facebook Marketplace",
    "title": "LEGO Creator 3-in-1 Haunted Mansion 31167 (built, optional light kit)",
    "location": "Somers, NY",
    "miles": 30,
    "listed": "Listed today",
    "asking": 70,
    "checked": "2026-12-19",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 112% of the estimated value. The listing shows $50 but the title asks $70 without lights ($125 with the LED kit) for a current Creator set that still retails at $89.99; not our usual theme.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Seller's photo of the built mansion with the LED light kit on (the other photos are LEGO stock images)"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "Built 31167 Haunted Mansion (2025 Creator 3-in-1, 736 pieces, $89.99 retail) with its five monster minifigures, plus an installed third-party LED kit. Most photos are LEGO stock images; only one real photo. It's still on shelves, so used copies go for well under retail; $70 without lights (or $125 with) is at or above used value. Not our usual theme, low resale.",
    "items": [
      {
        "what": "31167 Haunted Mansion (built, 5 minifigs)",
        "value": [
          55,
          70
        ],
        "note": "current set, RRP $89.99; estimate, not checked on BrickLink"
      },
      {
        "what": "Aftermarket LED light kit (installed)",
        "value": [
          0,
          20
        ],
        "note": "only included in the $125 option"
      }
    ]
    },
  {
    "id": "fb-1934016977956845",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/1934016977956845/",
    "source": "Facebook Marketplace",
    "title": "LEGO 10181 Eiffel Tower (built, with instructions)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 20 hours ago",
    "asking": 250,
    "status": "New",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 10181 Eiffel Tower (about 108 cm tall) on its green baseplate"
      }
    ],
    "estimate": {
      "low": 280,
      "high": 400
    },
    "verdict": "Fair",
    "offer": 200,
    "summary": "The 2007 Eiffel Tower (10181, 3,428 pieces), built and listed as complete with its original instructions; the seller notes some ageing on grey tiles. BrickLink used copies sold for about $137–609 in the last 6 months (average ~$341), and used ones listed now start around $187. At $250 it's about 74% of value: fair rather than a steal, but a big retired display set; an offer near $200 would make it a deal.",
    "items": [
      {
        "what": "10181 Eiffel Tower (built, instructions included)",
        "value": [
          280,
          400
        ],
        "note": "BrickLink used avg ~$341 (6 months); some greying tiles"
      }
    ],
    "checked": "2026-12-18"
  },
  {
    "id": "fb-2087961738499576",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/2087961738499576/",
    "source": "Facebook Marketplace",
    "title": "LEGO play table with storage, 365 Things book and a bin of City pieces",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 17 hours ago",
    "asking": 50,
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "White play table with green baseplates, City road plates and the 365 Things to Do with LEGO Bricks book"
      },
      {
        "src": "02.jpg",
        "caption": "The tote of loose pieces: mostly City (green-and-white train or ferry hull, white van, wheels, instructions)"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 85
    },
    "verdict": "Fair",
    "offer": 40,
    "summary": "A kid's LEGO table with drawer storage and baseplates, about eight City road plates, the 365 Things to Do with LEGO Bricks book and a tote of loose City pieces (maybe 5–8 lb, including a green-and-white hull and vehicle parts). Not our usual theme, low resale: the value is mostly the road plates, the bulk and the table itself. At $50 it's about 70% of value, fair for Alex; $40 would be a better price if the table is wanted.",
    "items": [
      {
        "what": "Loose City bulk in tote (~5–8 lb)",
        "value": [
          20,
          35
        ],
        "note": "estimate from photo"
      },
      {
        "what": "City road plates (about 8) and baseplates",
        "value": [
          15,
          25
        ],
        "note": "probably LEGO; table top plates may be third-party"
      },
      {
        "what": "365 Things to Do with LEGO Bricks book",
        "value": [
          5,
          10
        ]
      },
      {
        "what": "Play table with storage (not LEGO)",
        "value": [
          15,
          15
        ],
        "note": "resale value only"
      }
    ],
    "checked": "2026-12-18"
  },
  {
    "id": "fb-4868187780082520",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/4868187780082520/",
    "source": "Facebook Marketplace",
    "title": "LEGO collection of about 40 sets (Star Wars, Icons, Batman, Ideas)",
    "location": "Bristol, CT",
    "miles": 35,
    "listed": "Listed 15 hours ago",
    "asking": 2500,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Chopper and 75379 R2-D2 droid builds with their plaques; more sets on the shelves behind"
      }
    ],
    "estimate": {
      "low": 1900,
      "high": 2400
    },
    "verdict": "Fair",
    "summary": "An adult collection of about 40 recent sets, some built and some still in boxes: 10302 Optimus Prime, 10300 Back to the Future Time Machine, 75398 C-3PO, 75379 R2-D2, 75376 Tantive IV, 75337 AT-TE, 75357 Ghost & Phantom II, 21338 A-Frame Cabin, 10266 Apollo Lunar Lander and many smaller Star Wars, Batman, Ideas and Icons sets. Added up at used prices it comes to about $1,900–2,400, so $2,500 is at or above value; it also includes a Technic set and four Minecraft micro-worlds that we don't count.",
    "items": [
      {
        "what": "Large display sets (10302, 10300, 75398, 75379, 21338, 10266, 75337, 75357, etc.)",
        "value": [
          1200,
          1500
        ],
        "note": "rough BrickLink used values"
      },
      {
        "what": "About 25 smaller Star Wars, Batman, Ideas, Indiana Jones and Icons sets",
        "value": [
          700,
          900
        ]
      },
      {
        "what": "42204 Technic and 21102/21105/21106/21107 Minecraft micro-worlds",
        "value": [
          0,
          0
        ],
        "note": "not counted"
      }
    ],
    "checked": "2026-12-18",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 116% of the estimated value. A nice collection of recent sets, but $2,500 is more than they fetch used, and it's a 35-mile drive."
  },
  {
    "id": "fb-2112687566098831",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/2112687566098831/",
    "source": "Facebook Marketplace",
    "title": "LEGO 71043 Hogwarts Castle (built, complete, with display case)",
    "location": "Wolcott, CT",
    "miles": 25,
    "listed": "Listed 15 hours ago",
    "asking": 350,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 71043 Hogwarts Castle with the microscale figures, boats and Whomping Willow"
      }
    ],
    "estimate": {
      "low": 280,
      "high": 380
    },
    "verdict": "Fair",
    "summary": "A built 71043 Hogwarts Castle (6,020 pieces), said to be 100% complete, with its minifigures and a plastic display case; no box. BrickLink used copies averaged about $237 over 6 months, with good complete ones selling for $300–375, plus maybe $30–50 for the case. $350 is about full used value.",
    "items": [
      {
        "what": "71043 Hogwarts Castle (built, complete, figures shown)",
        "value": [
          250,
          340
        ],
        "note": "BrickLink used avg ~$237; complete copies ~$300–375"
      },
      {
        "what": "Plastic display case",
        "value": [
          30,
          40
        ]
      }
    ],
    "checked": "2026-12-18",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 106% of the estimated value. Great set, but $350 is already full used price."
  },
  {
    "id": "fb-1691420152390205",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/1691420152390205/",
    "source": "Facebook Marketplace",
    "title": "LEGO 71411 The Mighty Bowser (built, with display case)",
    "location": "Wolcott, CT",
    "miles": 25,
    "listed": "Listed 16 hours ago",
    "asking": 250,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 71411 Mighty Bowser with the battle platform and flame pillars"
      }
    ],
    "estimate": {
      "low": 170,
      "high": 230
    },
    "verdict": "Pass",
    "summary": "A built 71411 Mighty Bowser with its battle platform and a plastic display case. BrickLink used copies averaged about $153 (new ones about $246) over the last 6 months. Super Mario isn't our usual theme, and $250 is above used value.",
    "items": [
      {
        "what": "71411 The Mighty Bowser (built)",
        "value": [
          150,
          200
        ],
        "note": "BrickLink used avg ~$153"
      },
      {
        "what": "Plastic display case",
        "value": [
          20,
          30
        ]
      }
    ],
    "checked": "2026-12-18",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 125% of the estimated value. Super Mario, not our theme, and priced near new."
  },
  {
    "id": "fb-1195678716731821",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/1195678716731821/",
    "source": "Facebook Marketplace",
    "title": "LEGO 72152 Pikachu and Poké Ball (new, sealed)",
    "location": "Bethel, CT",
    "miles": 9,
    "listed": "Listed 20 hours ago",
    "asking": 160,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed box of 72152 Pikachu and Poké Ball"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 150
    },
    "verdict": "Pass",
    "summary": "A sealed, current 72152 Pikachu and Poké Ball (retail $199.99). New ones sold on BrickLink for about $126–160 (average ~$147) in the last 6 months, so $160 is above market even though it's under retail. Not a theme we collect.",
    "items": [
      {
        "what": "72152 Pikachu and Poké Ball (new, sealed)",
        "value": [
          125,
          150
        ],
        "note": "BrickLink new avg ~$147"
      }
    ],
    "checked": "2026-12-18",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 116% of the estimated value. Sealed current set selling above what new copies go for."
  },
  {
    "id": "fb-1690979506018272",
    "added": "2026-12-18",
    "url": "https://www.facebook.com/marketplace/item/1690979506018272/",
    "source": "Facebook Marketplace",
    "title": "Bin of mixed LEGO",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 22 hours ago",
    "asking": 20,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Small bin of mixed bricks: lots of Friends colours, a few minifigs and some non-LEGO toys"
      }
    ],
    "estimate": {
      "low": 8,
      "high": 15
    },
    "verdict": "Pass",
    "summary": "A small bin of mixed pieces, maybe 3 lb, with lots of Friends-colour pieces (pink, lavender, teal, magenta) plus a few minifigure parts and some non-LEGO items (a marker, plastic animals). Not our usual theme, low resale. Worth about $8–15, and Cheshire is a 30-mile drive.",
    "items": [
      {
        "what": "Mixed loose bricks (~3 lb, Friends-heavy colours)",
        "value": [
          8,
          15
        ],
        "note": "includes some non-LEGO items"
      }
    ],
    "checked": "2026-12-18",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 174% of the estimated value. A small Friends-colour bin with non-LEGO mixed in; not worth $20 and a 30-mile drive."
  },
  {
    "id": "fb-1164086033086326",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1164086033086326/",
    "source": "Facebook Marketplace",
    "title": "LEGO Friends 41101 Heartlake Grand Hotel (built) plus a small car",
    "location": "Darien, CT",
    "miles": 32,
    "listed": "Listed 15 hours ago",
    "asking": 25,
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Friends",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 41101 Heartlake Grand Hotel with its revolving door, rooftop terrace and bunting; small white car on the left"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Deal",
    "offer": 20,
    "summary": "A built, retired LEGO Friends 41101 Heartlake Grand Hotel (2015, 1,552 pieces) for $25. BrickLink used copies sold for about $54–73 in the last 6 months, so even if some minifigures or bits are missing it's around half price or less. Not our usual theme, low resale, but it's a big retired set for very little money. Ask whether the minifigures and instructions are included; the seller has several other Friends sets in Darien too.",
    "items": [
      {
        "what": "41101 Heartlake Grand Hotel (built, minifigs not shown)",
        "value": [
          45,
          70
        ],
        "note": "BrickLink used avg ~$73 (recent sales ~$54)"
      },
      {
        "what": "Small white Friends car",
        "value": [
          0,
          5
        ],
        "note": "probably part of the set"
      }
    ],
    "checked": "2026-12-17"
  },
  {
    "id": "fb-2169058127047959",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/2169058127047959/",
    "source": "Facebook Marketplace",
    "title": "Various LEGO Friends sets: 41323 Snow Resort Chalet, another house and three vehicles",
    "location": "Darien, CT",
    "miles": 32,
    "listed": "Listed 14 hours ago",
    "asking": 80,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Shelf of built Friends sets: red-roof house, the chalet, turquoise car, black car and a camper van"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "Two built LEGO Friends houses (one is 41323 Snow Resort Chalet) and three Friends vehicles, with a few figures. 41323 sells for about $22 used on BrickLink and the rest are small sets. Not our usual theme, low resale, and $80 is above what it's worth.",
    "items": [
      {
        "what": "41323 Snow Resort Chalet (built)",
        "value": [
          18,
          25
        ],
        "note": "BrickLink used avg ~$22"
      },
      {
        "what": "Second Friends house (red roof)",
        "value": [
          15,
          25
        ],
        "note": "can't identify"
      },
      {
        "what": "Three Friends vehicles incl. camper van",
        "value": [
          15,
          30
        ],
        "note": "probably"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 123% of the estimated value. Built Friends sets that resell poorly; $80 is more than the parts are worth."
  },
  {
    "id": "fb-1957354662370562",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1957354662370562/",
    "source": "Facebook Marketplace",
    "title": "26 lb bin of LEGO (Star Wars, Marvel, Batman partial sets, no minifigures)",
    "location": "Norwalk, CT",
    "miles": 27,
    "listed": "Listed 17 hours ago",
    "asking": 200,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Instruction books: 76192 Avengers Endgame Final Battle, 76138 Batman & Riddler, 75269 Duel on Mustafar, 75310 Duel on Mandalore, 75266 Sith Troopers, 75297 Resistance X-wing, 75267 Mandalorian Battle Pack, 76174 Spider-Man Monster Truck, 76173 Ghost Rider vs Carnage and a Minecraft book"
      }
    ],
    "estimate": {
      "low": 110,
      "high": 160
    },
    "verdict": "Pass",
    "summary": "About 26 lb of LEGO in a bin and bags, with partial builds and about 15 instruction books, mostly small Star Wars and Marvel sets (76192 Endgame Final Battle is the biggest). The seller says there are no minifigures and no idea about completeness, which takes most of the value out of these small sets. Valued as bulk plus some partial sets, it's worth about $110–160, so $200 is too much.",
    "items": [
      {
        "what": "Bulk bricks and partial builds, ~26 lb",
        "value": [
          80,
          110
        ],
        "note": "about $3–4/lb"
      },
      {
        "what": "Partial Star Wars/Marvel sets without minifigs (76192, 75269, 75310, 76138 etc.)",
        "value": [
          30,
          50
        ],
        "note": "completeness unknown"
      },
      {
        "what": "Minecraft 21189 pieces",
        "value": [
          0,
          0
        ],
        "note": "not counted"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 148% of the estimated value. No minifigures and completeness unknown; bulk value doesn't reach $200."
  },
  {
    "id": "fb-1746392487057087",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1746392487057087/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ninjago 70639 Street Race of Snake Jaguar (complete, no box)",
    "location": "South Salem, NY",
    "miles": 25,
    "listed": "Listed 7 hours ago",
    "asking": 65,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The set taken apart with both instruction books (minifigure photos in the listing are stock images)"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 45
    },
    "verdict": "Pass",
    "summary": "Retired 2018 Ninjago set, said to be 100% complete with Zane, Mr. E and both instruction books, no box. BrickLink used copies average about $39 (22 sold in 6 months), so $65 is well above used value.",
    "items": [
      {
        "what": "70639 Street Race of Snake Jaguar (complete with minifigs)",
        "value": [
          35,
          45
        ],
        "note": "BrickLink used avg ~$39"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 163% of the estimated value. Priced well above BrickLink used sales for this set."
  },
  {
    "id": "fb-1494763336164109",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1494763336164109/",
    "source": "Facebook Marketplace",
    "title": "LEGO Ninjago 70733 Blaster Bike (complete, no box)",
    "location": "South Salem, NY",
    "miles": 25,
    "listed": "Listed 12 hours ago",
    "asking": 45,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All parts laid out with the 70733 booklet, Cole, Cowler and two Skreemer ghosts"
      }
    ],
    "estimate": {
      "low": 27,
      "high": 35
    },
    "verdict": "Pass",
    "summary": "Retired 2015 Ninjago Blaster Bike, complete with Cole, Ghost Warrior Cowler, two ghosts and the instructions, no box. Same seller as the 70639. BrickLink used copies average about $31, so $45 is too high.",
    "items": [
      {
        "what": "70733 Blaster Bike (complete with minifigs)",
        "value": [
          27,
          35
        ],
        "note": "BrickLink used avg ~$31"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 145% of the estimated value. Priced well above BrickLink used sales."
  },
  {
    "id": "fb-1973608733804102",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1973608733804102/",
    "source": "Facebook Marketplace",
    "title": "LEGO Star Wars 75325 The Mandalorian's N-1 Starfighter (sealed)",
    "location": "Plymouth, CT",
    "miles": 30,
    "listed": "Listed 15 hours ago",
    "asking": 35,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 75325 box"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 42
    },
    "verdict": "Fair",
    "summary": "Sealed 75325 Mandalorian N-1 Starfighter with Mando, Grogu, Peli Motto and R5 droid. It sells for about $40 new and $26 used on BrickLink (lots sold), so $35 is roughly market price, not a deal.",
    "items": [
      {
        "what": "75325 N-1 Starfighter (sealed)",
        "value": [
          30,
          42
        ],
        "note": "BrickLink new avg ~$40, used ~$26"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 97% of the estimated value. About market price for this set."
  },
  {
    "id": "fb-1629673669195906",
    "added": "2026-12-17",
    "url": "https://www.facebook.com/marketplace/item/1629673669195906/",
    "source": "Facebook Marketplace",
    "title": "LEGO Harry Potter 76451 Privet Drive: Aunt Marge's Visit (sealed)",
    "location": "Norwalk, CT",
    "miles": 27,
    "listed": "Listed 23 hours ago",
    "asking": 57,
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 76451 box"
      }
    ],
    "estimate": {
      "low": 53,
      "high": 69
    },
    "verdict": "Fair",
    "summary": "Sealed Harry Potter 76451 Privet Drive with Harry, the four Dursleys, Hedwig and Ripper. BrickLink sales average about $69 new and $53 used, so $57 is fair but not a deal for us.",
    "items": [
      {
        "what": "76451 Privet Drive: Aunt Marge's Visit (sealed)",
        "value": [
          53,
          69
        ],
        "note": "BrickLink new avg ~$69, used ~$53"
      }
    ],
    "checked": "2026-12-17",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 93% of the estimated value. Fair price for a sealed set, not far enough under value."
  },
  {
    "id": "fb-1788789895544369",
    "added": "2026-12-16",
    "title": "Mario Lego sets (5 Super Mario sets in one box, incl. 71360 starter course)",
    "url": "https://www.facebook.com/marketplace/item/1788789895544369/",
    "source": "Facebook Marketplace",
    "location": "Weston, CT",
    "miles": 17,
    "listed": "Listed 2 days ago",
    "asking": 25,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-24",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Instruction books: 71360 Adventures with Mario starter course (quick-start guide), 71364 Whomp's Lava Trouble, 71377 King Boo and the Haunted Yard, 71365 Piranha Plant Power Slide and Mario's House & Yoshi (probably 71367)"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 60
    },
    "verdict": "Deal",
    "offer": 20,
    "summary": "Five LEGO Super Mario sets sold together in one box, \"barely used\", $25 or best offer. The only photo shows the instruction books, which include the 71360 starter course, so the interactive Mario figure (the most valuable piece) should be there. Complete, the five sets sell for about $68 used on BrickLink, but the bricks aren't shown, so completeness is a guess. Even discounted, $25 is about half the value. Not one of our main themes, but Mario resells fine and it's only 17 miles away. Ask the seller to confirm the Mario figure is included.",
    "items": [
      {
        "what": "71360 Adventures with Mario Starter Course (with interactive Mario figure)",
        "value": [
          12,
          18
        ],
        "note": "BrickLink used avg ~$15; book seen, figure not shown"
      },
      {
        "what": "71377 King Boo and the Haunted Yard",
        "value": [
          15,
          24
        ],
        "note": "BrickLink used avg ~$24"
      },
      {
        "what": "71364 Whomp's Lava Trouble",
        "value": [
          7,
          11
        ],
        "note": "BrickLink used avg ~$11"
      },
      {
        "what": "71365 Piranha Plant Power Slide",
        "value": [
          6,
          10
        ],
        "note": "BrickLink used avg ~$10"
      },
      {
        "what": "Mario's House & Yoshi (probably 71367)",
        "value": [
          5,
          8
        ],
        "note": "probably; BrickLink used avg ~$8"
      }
    ]
  },
  {
    "id": "fb-1435198828403151",
    "added": "2026-12-16",
    "title": "LEGO Creator Expert NASA Apollo 11 Lunar Lander 10266 (built, with instructions)",
    "url": "https://www.facebook.com/marketplace/item/1435198828403151/",
    "source": "Facebook Marketplace",
    "location": "Fairfield, CT",
    "miles": 22,
    "listed": "Listed 49 minutes ago",
    "asking": 60,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "auto",
    "passReason": "Asking is about 89% of the estimated value. Fair price for a display set that isn't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built Lunar Lander on its display base"
      }
    ],
    "estimate": {
      "low": 60,
      "high": 75
    },
    "verdict": "Fair",
    "summary": "Built 10266 Apollo 11 Lunar Lander, used like new, with both astronauts and the instruction book (no box). BrickLink used sales average about $67 over the last 6 months (new about $98). $60 is a fair price but not a deal, and it's a display piece rather than one of our themes.",
    "items": [
      {
        "what": "10266 NASA Apollo 11 Lunar Lander (built, with 2 astronauts and instructions, no box)",
        "value": [
          60,
          75
        ],
        "note": "BrickLink used avg ~$67 (23 sales)"
      }
    ]
  },
  {
    "id": "fb-1485667993755132",
    "added": "2026-12-16",
    "title": "LEGO City 60337 Express Passenger Train (Powered Up, missing one minifig)",
    "url": "https://www.facebook.com/marketplace/item/1485667993755132/",
    "source": "Facebook Marketplace",
    "location": "Ridgefield, CT",
    "miles": 17,
    "listed": "Listed 16 hours ago",
    "asking": 100,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "auto",
    "passReason": "Asking is about 100% of the estimated value. Priced at about full used value, and generic City trains resell poorly.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Train, full oval of track, Powered Up remote and all four instruction books"
      }
    ],
    "estimate": {
      "low": 85,
      "high": 115
    },
    "verdict": "Fair",
    "summary": "60337 Express Passenger Train built, with the Powered Up hub, motor and remote, the full oval of track and all instruction books; the seller says one minifigure and a helmet are missing, no box. BrickLink has only 3 used sales (avg ~$73, some probably incomplete); new sells around $140, so complete used is roughly $90-115. $100 is about what it's worth, and generic City trains aren't our usual theme.",
    "items": [
      {
        "what": "60337 Express Passenger Train (built, Powered Up hub, motor and remote, track, instructions; missing 1 minifig)",
        "value": [
          85,
          115
        ],
        "note": "BrickLink used avg ~$73 (3 sales), new ~$140"
      }
    ]
  },
  {
    "id": "fb-2178415302779244",
    "added": "2026-12-16",
    "title": "LEGO Icons Captain Jack Sparrow's Pirate Ship 10365 (new in box)",
    "url": "https://www.facebook.com/marketplace/item/2178415302779244/",
    "source": "Facebook Marketplace",
    "location": "Bridgeport, CT",
    "miles": 20,
    "listed": "Listed 10 hours ago",
    "asking": 279,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "auto",
    "passReason": "Asking is about 101% of the estimated value. Sealed current set at about its street price; no discount.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 10365 box"
      }
    ],
    "estimate": {
      "low": 250,
      "high": 300
    },
    "verdict": "Fair",
    "summary": "Sealed 10365 Captain Jack Sparrow's Pirate Ship (2,862 pieces). Retail is $379.99, but it's a current set and the seller's own screenshot shows Amazon effectively selling it for $279.99 with a gift-card offer. Used it would be worth about the asking price, so there's no discount here.",
    "items": [
      {
        "what": "10365 Captain Jack Sparrow's Pirate Ship (new, sealed)",
        "value": [
          250,
          300
        ],
        "note": "current set; retail $379.99, often discounted"
      }
    ]
  },
  {
    "id": "fb-2436566827117433",
    "added": "2026-12-16",
    "title": "LEGO Star Wars 75152 Imperial Assault Hovertank (complete, disassembled, with minifigs)",
    "url": "https://www.facebook.com/marketplace/item/2436566827117433/",
    "source": "Facebook Marketplace",
    "location": "South Salem, NY",
    "miles": 25,
    "listed": "Listed 6 hours ago",
    "asking": 65,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "auto",
    "passReason": "Asking is about 137% of the estimated value. Small set priced above what it sells for used.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Parts laid out, and Chirrut Îmwe with 2 Hovertank Pilots"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 55
    },
    "verdict": "Pass",
    "summary": "Retired 2016 Rogue One Imperial Assault Hovertank, taken apart, said to be 100% complete with instructions and all 3 minifigs (Chirrut Îmwe and 2 Hovertank Pilots), no box. It's a small set that sells for roughly $40-55 used, so $65 is above its value.",
    "items": [
      {
        "what": "75152 Imperial Assault Hovertank (disassembled, with 3 minifigs and instructions)",
        "value": [
          40,
          55
        ],
        "note": "approximate used value"
      }
    ]
  },
  {
    "id": "fb-30692132383707695",
    "added": "2026-12-16",
    "title": "Homemade LEGO table with baseplates and storage underneath",
    "url": "https://www.facebook.com/marketplace/item/30692132383707695/",
    "source": "Facebook Marketplace",
    "location": "Sandy Hook, CT",
    "miles": 2,
    "listed": "Listed a day ago",
    "asking": 100,
    "checked": "2026-12-16",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "auto",
    "passReason": "Asking is about 167% of the estimated value. Mostly a homemade table; only the baseplates are included.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Table top covered in green and gray baseplates, with sets on top and bins underneath"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "A homemade play table (39 x 40 in, 24.5 in high) with storage underneath; the listing says only the LEGO baseplates on top are included. The photos show City vehicles and builds on top, but they don't seem to be part of the sale. About 8 baseplates plus a table isn't worth $100 to us; only of interest if the sets come with it.",
    "items": [
      {
        "what": "Green and gray baseplates (roughly 8, plus road plates)",
        "value": [
          30,
          55
        ],
        "note": "probably; count is a guess from photos"
      },
      {
        "what": "Homemade wooden table",
        "value": [
          10,
          25
        ]
      }
    ]
  },
  {
    "id": "fb-1436550254914547",
    "added": "2026-12-15",
    "title": "4 Lego Sets - Likely Missing Pieces = Value $100+",
    "url": "https://www.facebook.com/marketplace/item/1436550254914547/",
    "source": "Facebook Marketplace",
    "location": "New Canaan, CT",
    "miles": 27,
    "listed": "Listed 10 hours ago",
    "asking": 20,
    "checked": "2026-12-15",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not interested. Too far",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Four bagged sets with their instruction books: City armoured money truck, Star Wars Flash Speeder, Juniors 10735 police chase and Creator 31038 Changing Seasons"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 75
    },
    "verdict": "Deal",
    "offer": 20,
    "summary": "Four used sets in bags with instructions: Creator 31038 Changing Seasons (retired), a Star Wars Flash Speeder (probably 75091), a City armoured money truck (probably 60142) and Juniors 10735 Police Truck Chase. Complete, they'd be worth about $80-90 used, but the seller says pieces are likely missing and there's only one photo, so minifigs can't be checked. Even at a heavy discount, $20 is about a third of the value. Small and a 27-mile drive, so only worth it if passing New Canaan anyway.",
    "items": [
      {
        "what": "31038 Changing Seasons (Creator 3-in-1, retired)",
        "value": [
          18,
          32
        ],
        "note": "BrickLink used avg ~$32 complete; discounted for missing pieces"
      },
      {
        "what": "Star Wars Flash Speeder (probably 75091)",
        "value": [
          12,
          22
        ],
        "note": "probably; minifigs not visible"
      },
      {
        "what": "City armoured money truck (probably 60142)",
        "value": [
          8,
          14
        ],
        "note": "probably"
      },
      {
        "what": "10735 Police Truck Chase (Juniors)",
        "value": [
          5,
          8
        ]
      }
    ]
  },
  {
    "id": "fb-1701600988234093",
    "added": "2026-12-15",
    "title": "Lego Sets, Lot of 50 Friends Legos",
    "url": "https://www.facebook.com/marketplace/item/1701600988234093/",
    "source": "Facebook Marketplace",
    "location": "Trumbull, CT",
    "miles": 15,
    "listed": "Listed 10 hours ago",
    "asking": 400,
    "checked": "2026-12-15",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not interested in Friends theme",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All 50 Friends sets laid out on a table, each bagged with its instructions"
      },
      {
        "src": "02.jpg",
        "caption": "The biggest builds: 41130 Amusement Park Roller Coaster, 41106 Pop Star Tour Bus, 41381 Rescue Mission Boat, 41395 Friendship Bus, a jet, and a boxed sealed set"
      }
    ],
    "estimate": {
      "low": 600,
      "high": 850
    },
    "verdict": "Deal",
    "offer": 325,
    "summary": "Not our usual theme, low resale. A whole Friends collection: about 50 sets, each bagged with instructions, plus two sealed sets (41126 Heartlake Riding Club and 42635). The value is driven by a few big retired sets: 41130 Amusement Park Roller Coaster, 41106 Pop Star Tour Bus, 41381 Rescue Mission Boat, 41395 Friendship Bus and 41100 Heartlake Private Jet; the other ~40 are small sets at $8-15 each. On paper $400 is about 55% of value, but Friends sells slowly and the seller can't guarantee every set is complete, so it's only worth it if you'd resell or the kids want Friends.",
    "items": [
      {
        "what": "41130 Amusement Park Roller Coaster (built)",
        "value": [
          90,
          130
        ]
      },
      {
        "what": "41126 Heartlake Riding Club (sealed, retired) and 42635 (sealed)",
        "value": [
          90,
          140
        ],
        "note": "sealed per seller"
      },
      {
        "what": "Big sets: 41106 Pop Star Tour Bus, 41381 Rescue Mission Boat, 41395 Friendship Bus, 41100 Private Jet, 41313 Summer Pool, 41349 Drifting Diner",
        "value": [
          160,
          230
        ]
      },
      {
        "what": "About 40 small and medium Friends sets with instructions",
        "value": [
          260,
          350
        ],
        "note": "$6-9 each conservatively; completeness not guaranteed"
      }
    ]
  },
  {
    "id": "fb-1503227191807249",
    "added": "2026-12-15",
    "title": "Big lego lot",
    "url": "https://www.facebook.com/marketplace/item/1503227191807249/",
    "source": "Facebook Marketplace",
    "location": "Naugatuck, CT",
    "miles": 20,
    "listed": "Listed 14 hours ago",
    "asking": 300,
    "checked": "2026-12-15",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 150% of the estimated value. One bin of broken-up Star Wars, Ninjago and Minecraft sets, maybe 20-25 lb, with a part-built Millennium Falcon on top; worth roughly $150-250.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "One grey tote: a half-built Millennium Falcon, a grey Star Wars ship, Ninjago mech parts and mixed bricks"
      }
    ],
    "estimate": {
      "low": 150,
      "high": 250
    },
    "verdict": "Pass",
    "summary": "A single large tote of mixed sets taken apart: Star Wars (a part-built Millennium Falcon, probably 75257, and a grey ship with yellow detail), Ninjago mech and dragon parts, and some Minecraft. A few minifigs show but nothing standout. Roughly 20-25 lb, so about $150-250 even counting the Falcon parts; $300 is too much.",
    "items": [
      {
        "what": "Part-built Millennium Falcon (probably 75257), no minifigs seen",
        "value": [
          40,
          80
        ],
        "note": "probably; completeness unknown"
      },
      {
        "what": "Mixed bulk, roughly 20-25 lb (Star Wars, Ninjago, some Minecraft)",
        "value": [
          100,
          160
        ],
        "note": "Minecraft not counted"
      }
    ]
  },
  {
    "id": "fb-1594966745729888",
    "added": "2026-12-15",
    "title": "Retired LEGO Harry Potter Hungarian Horntail Dragon 76406",
    "url": "https://www.facebook.com/marketplace/item/1594966745729888/",
    "source": "Facebook Marketplace",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 14 hours ago",
    "asking": 45,
    "checked": "2026-12-15",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 102% of the estimated value. Complete retired 76406 with box and instructions, but BrickLink used sales average about $40, so $45 is full price.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76406 box, bagged pieces and instruction book"
      }
    ],
    "estimate": {
      "low": 38,
      "high": 50
    },
    "verdict": "Fair",
    "summary": "Retired Harry Potter 76406 Hungarian Horntail Dragon, said to be 100% complete with the Harry minifig, box and instructions. BrickLink used sales over the last 6 months average about $40 (new about $56). At $45 it's a fair price, not a deal.",
    "items": [
      {
        "what": "76406 Hungarian Horntail Dragon (complete, box, instructions)",
        "value": [
          38,
          50
        ],
        "note": "BrickLink used avg $40"
      }
    ]
  },
  {
    "id": "fb-1397534535592311",
    "added": "2026-12-14",
    "title": "Massive Lot of Star Wars Lego Pieces, Jango's Starfighter + Bin full of Lego",
    "url": "https://www.facebook.com/marketplace/item/1397534535592311/",
    "source": "Facebook Marketplace",
    "location": "Ridgefield, CT",
    "miles": 15,
    "listed": "In stock",
    "asking": 150,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-16",
    "passedBy": "Alex",
    "passReason": "I messaged them on this, but a day or two later, they responded saying it was no longer available.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "A part-built Clone Wars-era Star Wars ship (green, white and yellow) on its instruction book, with a red-marked clone and a blue 501st clone"
      },
      {
        "src": "02.jpg",
        "caption": "A floor pile of Star Wars parts: canopies, domes, wheels, droid and ship pieces, a pirate flag"
      },
      {
        "src": "03.jpg",
        "caption": "Close-up: smoke and clear canopies, two droid-fighter domes with printed lines, a dark blue printed cockpit, an orange dome and a few minifig parts"
      },
      {
        "src": "04.jpg",
        "caption": "A clear tub of mostly grey Star Wars ship plates and wedges, with minifig heads and parts"
      },
      {
        "src": "05.jpg",
        "caption": "The big fabric bin: plates, baseplates and mixed bricks"
      },
      {
        "src": "06.jpg",
        "caption": "More of the bulk: mixed colours, a yellow boat-style hull piece and large white arches"
      }
    ],
    "estimate": {
      "low": 180,
      "high": 380
    },
    "verdict": "Fair",
    "offer": 115,
    "summary": "A tall fabric bin of mixed LEGO (roughly 20-30 lb), a tub of mostly grey Star Wars ship parts, and a floor pile of Star Wars specialty pieces: lots of canopies and cockpits (smoke, clear, printed droid-fighter domes, a printed dark blue cockpit), Geonosian-style brown domes, wheels and droid parts. There's also a part-built Clone Wars-era ship (the seller calls it Jango's starfighter) on its instruction book, plus two clone troopers. The canopies are the most interesting part: several are worth $3-10 each. Nothing vintage, but it's Star Wars-heavy. The big unknown is the fabric bin: it is laundry-hamper size and the photos only show the top layer. If it is full it could hold 40-60 lb, which would put the lot nearer $300-380 and make $150 a deal. On what is visible it is roughly $180-290, so $150 is 50-80% of value. The seller offers more photos: ask how full and heavy the bin is, and to tip some out.",
    "items": [
      {
        "what": "Mixed bulk in the fabric bin, roughly 20-30 lb visible (could be 40-60 lb if full)",
        "value": [
          80,
          210
        ],
        "note": "At about $3.50-4/lb; only the top layer is visible"
      },
      {
        "what": "Star Wars specialty parts: canopies, cockpits, domes, ship plates",
        "value": [
          50,
          90
        ],
        "note": "10+ canopies and printed cockpits at $2-10 each, plus a tub of grey ship parts"
      },
      {
        "what": "Part-built Clone Wars ship with instructions",
        "value": [
          30,
          50
        ],
        "note": "Probably not complete; check which set the book is for"
      },
      {
        "what": "2 clone troopers and loose minifig parts",
        "value": [
          20,
          30
        ],
        "note": "A red-marked clone and a blue 501st clone"
      }
    ]
  },
  {
    "id": "fb-1649477583025261",
    "added": "2026-12-14",
    "title": "Large LEGO Bulk Lot - Batman, Harry Potter, Alien Conquest",
    "url": "https://www.facebook.com/marketplace/item/1649477583025261/",
    "source": "Facebook Marketplace",
    "location": "Redding, CT",
    "miles": 10,
    "listed": "Listed 6 hours ago",
    "asking": 50,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Passed from the Possible Buys page.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The big green bin, about two-thirds full: a brown ship hull, a blue spaceship, red/tan framework builds, green and grey baseplates and loose bricks"
      },
      {
        "src": "02.jpg",
        "caption": "Built Batman vehicles: a flame-decorated car, a black Batmobile with red canopy, a bat-car, a Batcycle and a blue armoured truck, plus a tan castle-style building"
      },
      {
        "src": "03.jpg",
        "caption": "Alien Conquest UFO (grey saucer), the purple Harry Potter Knight Bus, a dark green Batman-villain boat, a green 32x32 baseplate and the tan building"
      }
    ],
    "estimate": {
      "low": 180,
      "high": 280
    },
    "verdict": "Deal",
    "offer": 50,
    "summary": "A large green bin (roughly 25-35 lb) of LEGO plus several built sets on the table: an Alien Conquest UFO (probably 7052 UFO Abduction), the purple Knight Bus, and four or five mostly 2006-2012 Batman vehicles (a flame-decorated car, two Batmobile-style cars, a Batcycle, a blue armoured truck and a dark green villain boat). The bin has a brown ship hull, a blue spaceship, framework builds and baseplates. No minifigures are shown or mentioned, and the sets probably aren't complete. Even so, the built vehicles alone are worth about the asking price, so $50 is roughly 20-30% of value. Ten minutes from home. Ask whether minifigures come with it.",
    "items": [
      {
        "what": "Mixed bulk in the green bin, roughly 25-35 lb",
        "value": [
          90,
          130
        ],
        "note": "At $3.50-4/lb; some older-looking pieces"
      },
      {
        "what": "Built Batman vehicles (4-5)",
        "value": [
          50,
          90
        ],
        "note": "Mostly 2006-2012 Batman sets; worth parts value unless they're complete and the minifigures turn up"
      },
      {
        "what": "Alien Conquest UFO and the Knight Bus",
        "value": [
          30,
          50
        ],
        "note": "Partial or complete builds; no minifigures shown"
      },
      {
        "what": "Tan castle-style building and baseplates",
        "value": [
          10,
          15
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-2041011429911722",
    "added": "2026-12-14",
    "title": "Star Wars, Harry Potter, and race car legos",
    "url": "https://www.facebook.com/marketplace/item/2041011429911722/",
    "source": "Facebook Marketplace",
    "location": "Waterbury, CT",
    "miles": 22,
    "listed": "Listed 18 hours ago",
    "asking": 60,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Already have most of these sets.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Harry Potter shelf: Hagrid's Hut, 4 Privet Drive with Ford Anglia, Hogwarts courtyard with Buckbeak, Voldemort graveyard and about 15 minifigs"
      },
      {
        "src": "02.jpg",
        "caption": "75361 Spider Tank with Mando, Grogu and Bo-Katan; Speed Champions Jaguar Formula E car and I-PACE"
      }
    ],
    "estimate": {
      "low": 130,
      "high": 180
    },
    "verdict": "Deal",
    "offer": 50,
    "summary": "Built Harry Potter and Star Wars sets with lots of minifigs, dusty from two years on a shelf. I can see 4 Privet Drive (75968) with the Ford Anglia, a two-part Hagrid's Hut that looks like 76428, a Hogwarts courtyard with Buckbeak (probably 76401), the Rise of Voldemort graveyard (75965), the Mandalorian Spider Tank (75361) and the Speed Champions Jaguar pair (76898). BrickLink used averages add up to about $170, so $60 is well under half. The seller will also sell items one by one, so it may get split up: worth asking fast whether it's all still together and whether each set is complete.",
    "items": [
      {
        "what": "76428 Hagrid's Hut: An Unexpected Visit (built)",
        "value": [
          35,
          50
        ],
        "note": "probably; could be the older 75947. BrickLink used avg $47"
      },
      {
        "what": "76401 Hogwarts Courtyard: Sirius's Rescue (built, Buckbeak)",
        "value": [
          25,
          37
        ],
        "note": "probably; used avg $37"
      },
      {
        "what": "75968 4 Privet Drive with Ford Anglia",
        "value": [
          20,
          27
        ],
        "note": "used avg $27"
      },
      {
        "what": "75965 The Rise of Voldemort",
        "value": [
          15,
          24
        ],
        "note": "used avg $24"
      },
      {
        "what": "75361 Spider Tank (Mando, Grogu, Bo-Katan)",
        "value": [
          15,
          20
        ],
        "note": "used avg $18"
      },
      {
        "what": "76898 Speed Champions Formula E and Jaguar I-PACE",
        "value": [
          12,
          18
        ],
        "note": "probably"
      },
      {
        "what": "Extra HP minifigs (Tonks, Sirius, Harry, others)",
        "value": [
          8,
          15
        ],
        "note": "some may belong to the sets"
      }
    ]
  },
  {
    "id": "fb-1694041772163900",
    "added": "2026-12-14",
    "title": "Pre-Loved Lego R2D2 set (75379)",
    "url": "https://www.facebook.com/marketplace/item/1694041772163900/",
    "source": "Facebook Marketplace",
    "location": "Hamden, CT",
    "miles": 28,
    "listed": "Listed 16 hours ago",
    "asking": 35,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Already have this. Too small a buy for me to want to drive far",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75379 R2-D2 built, with display plaque, mini R2-D2, Darth Malak minifig and the instructions"
      }
    ],
    "estimate": {
      "low": 42,
      "high": 58
    },
    "verdict": "Fair",
    "offer": 30,
    "summary": "The 2024 75379 R2-D2 (1,050 pieces), built, with the book, the display plaque, the mini R2 and the Darth Malak 25th-anniversary minifig. BrickLink used avg is about $47 over the last 6 months. $35 is about 70% of value, so Fair rather than a steal; at $30 it would be a deal. Reduced from $50; seller says probably complete but didn't count.",
    "items": [
      {
        "what": "75379 R2-D2 (built, plaque, mini R2, Darth Malak, instructions)",
        "value": [
          42,
          58
        ],
        "note": "BrickLink used avg $47"
      }
    ]
  },
  {
    "id": "fb-1481170196774402",
    "added": "2026-12-14",
    "title": "Pre-loved Lego Statue of Liberty (21042)",
    "url": "https://www.facebook.com/marketplace/item/1481170196774402/",
    "source": "Facebook Marketplace",
    "location": "Hamden, CT",
    "miles": 28,
    "listed": "Listed 16 hours ago",
    "asking": 30,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "21042 Statue of Liberty box, and the pieces partly taken apart in the box"
      }
    ],
    "estimate": {
      "low": 38,
      "high": 55
    },
    "verdict": "Deal",
    "offer": 25,
    "summary": "Architecture 21042 Statue of Liberty (1,685 pieces, retired), taken apart into chunks, with the box and instructions. BrickLink used avg is about $48. The pile in the box looks a bit small for 1,685 pieces, and the seller says they didn't count, so ask how complete it is. Not our usual theme, but at $30 (about 65% of value, same seller as the R2-D2) it's a borderline deal, better if bought together.",
    "items": [
      {
        "what": "21042 Statue of Liberty (partly apart, box and instructions)",
        "value": [
          38,
          55
        ],
        "note": "BrickLink used avg $48; completeness unsure"
      }
    ]
  },
  {
    "id": "eb-227660933376",
    "added": "2026-12-14",
    "title": "Lot of 50 Friends Lego Sets",
    "url": "https://www.ebay.com/itm/227660933376",
    "source": "eBay (local pickup)",
    "location": "Trumbull, CT",
    "miles": 15,
    "listed": "Auction ends Sun Dec 20 9:04pm, current bid $21 (reserve not met)",
    "asking": 21,
    "checked": "2026-12-14",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not interested in Friends themme",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Bigger sets: Amusement Park Roller Coaster, Pop Star Tour Bus, Private Jet, Rescue Mission Boat, Friendship Bus, sealed box"
      },
      {
        "src": "02.jpg",
        "caption": "Some of the many small sets, each bagged with its instructions"
      }
    ],
    "estimate": {
      "low": 300,
      "high": 450
    },
    "verdict": "Deal",
    "offer": 175,
    "summary": "A whole collection of 50 Friends sets, each bagged with its instructions; seller lists every set number. Bigger ones include 41130 Amusement Park Roller Coaster, 41106 Pop Star Tour Bus, 41100 Private Jet, 41381 Rescue Mission Boat, 41395 Friendship Bus and 41118 Supermarket, plus 2 sealed sets. Not our usual theme, low resale and lots of Friends colours, so valued conservatively; it would be a resale project. The $21 bid is meaningless: there's a reserve and it will rise, so I'd cap a bid at about $175.",
    "items": [
      {
        "what": "About 8 larger sets (Roller Coaster 41130, Tour Bus, Jet, Rescue Boat, Friendship Bus, Supermarket, Drifting Diner, Space Ride)",
        "value": [
          170,
          240
        ],
        "note": "probably; Friends used prices"
      },
      {
        "what": "About 40 small and polybag sets, bagged with instructions",
        "value": [
          110,
          180
        ],
        "note": "about $3-5 each"
      },
      {
        "what": "2 sealed sets (41126, 42635)",
        "value": [
          20,
          30
        ],
        "note": "per seller"
      }
    ]
  },
  {
    "id": "fb-1506529258256570",
    "added": "2026-12-14",
    "title": "Lego Pieces",
    "url": "https://www.facebook.com/marketplace/item/1506529258256570/",
    "source": "Facebook Marketplace",
    "location": "Milford, CT",
    "miles": 20,
    "listed": "Listed 19 hours ago",
    "asking": 30,
    "checked": "2026-12-14",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 260% of the estimated value. One small bag of mostly grey plates and bricks, maybe 1–2 lb, no sets or minifigs.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "One bag of mostly grey plates and bricks"
      }
    ],
    "estimate": {
      "low": 8,
      "high": 15
    },
    "verdict": "Pass",
    "summary": "A single bag of loose parts, mostly light grey plates with a few windows and yellow bricks. Maybe 1–2 lb, worth about $8–15 at bulk prices.",
    "items": [
      {
        "what": "Loose parts, about 1–2 lb",
        "value": [
          8,
          15
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-1175743824967187",
    "added": "2026-12-13",
    "title": "Legos (bundle: BOOST robot, Avengers Quinjet, Speed Champions/Creator, 2 Technic cars)",
    "url": "https://www.facebook.com/marketplace/item/1175743824967187/",
    "source": "Facebook Marketplace",
    "location": "Darien, CT",
    "miles": 27,
    "listed": "Listed 8 hours ago",
    "asking": 99,
    "checked": "2026-12-13",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested in this lot.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "BOOST Vernie robot, McLaren and Corvette Technic cars, Speed Champions Ferrari, Creator jet and mech, bag of parts"
      },
      {
        "src": "02.jpg",
        "caption": "76126 Avengers Ultimate Quinjet built, BOOST box behind, a black/yellow build on its instructions"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 195
    },
    "verdict": "Deal",
    "offer": 75,
    "summary": "Bundle only. The main value is a built 17101 BOOST Creative Toolbox (box is in the photo; BrickLink used avg about $93) and a built 76126 Avengers Ultimate Quinjet (used avg about $48 with its figs; no minifigs shown). Also a Speed Champions Ferrari, a small Creator jet and mech, a black/yellow build on its instructions I can't identify, and a bag of parts. The blue McLaren Senna GTR and orange Corvette are Technic, so not counted, though they'd resell for maybe $60–80 together. Only two angles shown; ask whether BOOST is complete with the Move Hub and whether any minifigs come with it.",
    "items": [
      {
        "what": "17101 BOOST Creative Toolbox (built as Vernie, box present)",
        "value": [
          70,
          95
        ],
        "note": "BrickLink used avg $93; completeness unknown"
      },
      {
        "what": "76126 Avengers Ultimate Quinjet (built, no minifigs seen)",
        "value": [
          25,
          40
        ],
        "note": "BrickLink used avg $48 with figs"
      },
      {
        "what": "Speed Champions Ferrari, Creator jet and mech, small green car",
        "value": [
          15,
          25
        ],
        "note": "probably"
      },
      {
        "what": "Black/yellow build with instructions",
        "value": [
          10,
          25
        ],
        "note": "can't tell which set"
      },
      {
        "what": "Bag of loose parts",
        "value": [
          5,
          10
        ]
      },
      {
        "what": "Technic 42123 McLaren Senna GTR and 42093 Corvette ZR1",
        "value": [
          0,
          0
        ],
        "note": "Technic, not counted"
      }
    ]
  },
  {
    "id": "cl-o7PNVXkXrZhBhQMFKyKbSw",
    "added": "2026-12-13",
    "title": "Various Lego kits (sealed promo sets: Retro Jukebox, Winter Snow Globe, Santa's Workshop...)",
    "url": "https://www.craigslist.org/view/d/danbury-various-lego-kits/o7PNVXkXrZhBhQMFKyKbSw",
    "source": "Craigslist",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Posted about 10 hours ago",
    "asking": 40,
    "checked": "2026-12-13",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested in these Legos.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Bagged promos: Witch's Flight, Macy's Parade 100 Santa Soars, B&N Santa's Workshop"
      },
      {
        "src": "02.jpg",
        "caption": "40914 Retro Jukebox, sealed"
      },
      {
        "src": "03.jpg",
        "caption": "40918 Winter Snow Globe, sealed"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 110
    },
    "verdict": "Deal",
    "offer": 50,
    "summary": "Five new, unbuilt promo and gift-with-purchase sets: 40914 Retro Jukebox and 40918 Winter Snow Globe (both boxed), plus bagged Barnes & Noble Santa's Workshop, Witch's Flight and Macy's Parade 100 Santa Soars. Not our usual themes, but sealed promos resell steadily, especially in December. The seller says $40 is a 'starting point' and will split them, so it isn't clear $40 buys all five; if it does, that's well under value.",
    "items": [
      {
        "what": "40914 Retro Jukebox (sealed)",
        "value": [
          25,
          40
        ],
        "note": "probably"
      },
      {
        "what": "40918 Winter Snow Globe (sealed)",
        "value": [
          25,
          35
        ],
        "note": "probably"
      },
      {
        "what": "6681246 Santa's Workshop (B&N exclusive, bagged)",
        "value": [
          8,
          15
        ]
      },
      {
        "what": "6675837 Witch's Flight (bagged)",
        "value": [
          6,
          10
        ]
      },
      {
        "what": "6670939 Macy's Parade 100 Santa Soars (bagged)",
        "value": [
          6,
          10
        ]
      }
    ]
  },
  {
    "id": "fb-3005621969796772",
    "added": "2026-12-12",
    "title": "Legos: bagged Star Wars & Indiana Jones sets with instructions (Temple of Doom, Flying Wing, Battle of Endor, Crystal Skull...)",
    "url": "https://www.facebook.com/marketplace/item/3005621969796772/",
    "source": "Facebook Marketplace",
    "location": "Ridgefield, CT",
    "miles": 16,
    "listed": "Listed about a day ago (no exact time shown)",
    "asking": 50,
    "checked": "2026-12-12",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not actually selling for that price. Just says that's one of the Legos.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot: bagged sets with their instruction books, a 405-piece bucket, Racers/Creator tins"
      }
    ],
    "estimate": {
      "low": 600,
      "high": 900
    },
    "verdict": "Deal",
    "offer": 400,
    "summary": "About a dozen 2008–2011 sets taken apart and bagged with their instruction books: Indiana Jones 7199 Temple of Doom, 7683 Fight on the Flying Wing and 7627 Temple of the Crystal Skull, plus Star Wars 8038 Battle of Endor, 7961 Darth Maul's Sith Infiltrator, 8096 Palpatine's Shuttle, 8087 TIE Defender and 8011 Jango Fett. Those four big ones alone average about $715 used on BrickLink. The $50 price is almost certainly not for everything: the seller says they'll sell separately and the price 'will vary', and completeness and minifigs aren't stated. Even so, anything up to a few hundred for the whole lot would be well under value. Only one photo plus a short video; worth asking quickly before it's split up.",
    "items": [
      {
        "what": "7199 Temple of Doom (bagged, with instructions)",
        "value": [
          180,
          240
        ],
        "note": "BrickLink used avg $244; completeness unknown"
      },
      {
        "what": "7683 Fight on the Flying Wing",
        "value": [
          130,
          170
        ],
        "note": "BrickLink used avg $173"
      },
      {
        "what": "8038 The Battle of Endor",
        "value": [
          120,
          165
        ],
        "note": "BrickLink used avg $165"
      },
      {
        "what": "7627 Temple of the Crystal Skull",
        "value": [
          100,
          135
        ],
        "note": "BrickLink used avg $134"
      },
      {
        "what": "7961 Sith Infiltrator, 8096 Palpatine's Shuttle, 8087 TIE Defender",
        "value": [
          110,
          150
        ],
        "note": "probably; not looked up this run"
      },
      {
        "what": "8011 Jango Fett, a battle pack, 405-pc bucket, Racers/Creator tins",
        "value": [
          40,
          60
        ],
        "note": "rough"
      }
    ]
  },
  {
    "id": "fb-2384735555679160",
    "added": "2026-12-12",
    "title": "Large LEGO Harry Potter Collection – Retired Sets & Numerous Minifigures",
    "url": "https://www.facebook.com/marketplace/item/2384735555679160/",
    "source": "Facebook Marketplace",
    "location": "West Haven, CT",
    "miles": 28,
    "listed": "Listed 16 hours ago",
    "asking": 500,
    "checked": "2026-12-12",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 96% of the estimated value. A nice, mostly recent Harry Potter collection, but $500 is about what the sets fetch used, so there's no margin.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole collection: Burrow, Privet Drive, Hogwarts Express, Hagrid's Hut, Hospital Wing and six Hogwarts Moments books"
      }
    ],
    "estimate": {
      "low": 450,
      "high": 590
    },
    "verdict": "Fair",
    "summary": "Built Harry Potter sets said to be 95–100% complete: Attack on the Burrow 75980, 4 Privet Drive 75968, Hogwarts Express & Hogsmeade Station 76423 (probably), Hagrid's Hut 76428, Hospital Wing 76398, all six Hogwarts Moments books, Forbidden Forest builds, gold 20th-anniversary figures and lots of loose minifigs. Most are 2020–2023 sets, so 'retired' doesn't add much yet. Totals about $450–590 used, so $500 is fair, not a deal.",
    "items": [
      {
        "what": "6 Hogwarts Moments books",
        "value": [
          120,
          160
        ]
      },
      {
        "what": "75980 Attack on the Burrow",
        "value": [
          60,
          75
        ]
      },
      {
        "what": "76423 Hogwarts Express & Hogsmeade Station",
        "value": [
          55,
          70
        ],
        "note": "probably"
      },
      {
        "what": "75968 4 Privet Drive",
        "value": [
          45,
          55
        ]
      },
      {
        "what": "76428 Hagrid's Hut, 76398 Hospital Wing",
        "value": [
          75,
          95
        ]
      },
      {
        "what": "Forbidden Forest builds, creatures",
        "value": [
          20,
          35
        ]
      },
      {
        "what": "Gold anniversary figs + loose minifigs",
        "value": [
          75,
          100
        ]
      }
    ]
  },
  {
    "id": "fb-1885478552653028",
    "added": "2026-12-12",
    "title": "Large LEGO City Vehicle and Space Collection",
    "url": "https://www.facebook.com/marketplace/item/1885478552653028/",
    "source": "Facebook Marketplace",
    "location": "Norwalk, CT",
    "miles": 22,
    "listed": "Listed 15 hours ago",
    "asking": 85,
    "checked": "2026-12-12",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Looks like all minifigs have been taken out.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "About 25 built City vehicles: Spaceport shuttle and rocket, passenger plane, Octan station, police and racing cars"
      },
      {
        "src": "02.jpg",
        "caption": "Box of extra loose parts and part-built models"
      }
    ],
    "estimate": {
      "low": 100,
      "high": 150
    },
    "verdict": "Fair",
    "offer": 60,
    "summary": "Not our usual theme, low resale. Roughly 25 built City vehicles (Spaceport 60080 shuttle and rocket, a passenger plane, Octan gas station, police, fire and racing cars, an orange helicopter) plus a box of loose parts and a grey cargo plane; no minifigs seen. Condition 'fair' and outdoor photos. Valued conservatively at $100–150, so $85 is fair; worth it only at about $60.",
    "items": [
      {
        "what": "~25 built City vehicles and small builds",
        "value": [
          70,
          100
        ],
        "note": "no figs seen"
      },
      {
        "what": "Box of loose parts + grey cargo plane",
        "value": [
          30,
          50
        ]
      }
    ]
  },
  {
    "id": "fb-1697714971852959",
    "added": "2026-12-12",
    "title": "Star Wars LEGO 75396 (actually the 2024 advent calendar 75395)",
    "url": "https://www.facebook.com/marketplace/item/1697714971852959/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 12 hours ago",
    "asking": 20,
    "checked": "2026-12-12",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "2024 Star Wars advent calendar 75395, dented box"
      }
    ],
    "estimate": {
      "low": 22,
      "high": 32
    },
    "verdict": "Fair",
    "summary": "The 2024 Star Wars advent calendar (75395; the box number differs from the title), box damaged and a door or two open, but the seller says all bags are unopened. Its minifigs and micro builds are worth roughly $22–32 used. $20 is fair; small, but a fun countdown if wanted.",
    "items": [
      {
        "what": "75395 Star Wars Advent Calendar 2024",
        "value": [
          22,
          32
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-2062145931124429",
    "added": "2026-12-12",
    "title": "Legos 2 Mixed Sets Hundres of Pieces W/ People",
    "url": "https://www.facebook.com/marketplace/item/2062145931124429/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 15 hours ago",
    "asking": 75,
    "checked": "2026-12-12",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 130% of the estimated value. Vintage basic bricks in two sorting trays; no sets or figures visible, worth about $45–70.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Two vintage LEGO sorting-tray sets of basic bricks"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "Two vintage (probably early-1980s) LEGO storage-tray sets full of basic bricks, plates, baseplates, wheels and trees. No minifigures are visible despite the title. Basic bricks run about $4–5/lb, so it's worth about $45–70; $75 is too much.",
    "items": [
      {
        "what": "Vintage basic bricks + 2 sorting trays",
        "value": [
          45,
          70
        ]
      }
    ]
  },
  {
    "id": "fb-3223600454496565",
    "added": "2026-12-12",
    "title": "LEGO Star Wars The Justifier (75323, sealed)",
    "url": "https://www.facebook.com/marketplace/item/3223600454496565/",
    "source": "Facebook Marketplace",
    "location": "New Fairfield, CT",
    "miles": 15,
    "listed": "Listed 17 hours ago",
    "asking": 75,
    "checked": "2026-12-12",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 104% of the estimated used value. Sealed 75323 for $75; built, it's worth about what it sells for used (~$67), so no margin for us (sealed resale is ~$117).",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 75323 The Justifier, light box wear"
      }
    ],
    "estimate": {
      "low": 65,
      "high": 80
    },
    "verdict": "Fair",
    "summary": "Sealed 75323 The Justifier with light box wear. BrickLink sales average $67 used and $117 new. Since we build everything, it's worth about the asking price to us. Only a flip at ~$117 would make money.",
    "items": [
      {
        "what": "75323 The Justifier (sealed)",
        "value": [
          65,
          80
        ],
        "note": "BrickLink used avg $67, new avg $117"
      }
    ]
  },
  {
    "id": "fb-2228276365228037",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/2228276365228037/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Ultimate LEGO Star Wars bundle: 15+ built sets incl. AT-AT 75288, Kylo's Shuttle 75256, Imperial Light Cruiser 75315",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 18 hours ago",
    "asking": 800,
    "passReason": "Asking is about 103% of the estimated value. A really nice lot (built, said 100% complete, minifigures ~99%), but $800 is about what the sets fetch used on BrickLink, so there's no margin.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot: AT-AT, K-2SO, 3 AT-STs, Kylo's Shuttle, TIEs, Fang Fighter, Tantive IV hallway and more"
      }
    ],
    "estimate": {
      "low": 700,
      "high": 850
    },
    "verdict": "Fair",
    "summary": "About 16 built Star Wars sets from 2016–2024, said to be 100% complete with minifigures ~99% there (1–2 may be missing). The value is led by AT-AT 75288 (~$155 used), Kylo Ren's Shuttle 75256 (~$110) and Imperial Light Cruiser 75315 (~$95), plus a dozen $20–45 sets. Added up at BrickLink used prices it's about $700–850, so $800 is a fair price, not a deal. Good theme; worth watching in case the price drops to ~$500.",
    "items": [
      {
        "what": "75288 AT-AT (built, with figs)",
        "value": [
          140,
          165
        ],
        "note": "BrickLink used avg $155"
      },
      {
        "what": "75256 Kylo Ren's Shuttle",
        "value": [
          95,
          115
        ],
        "note": "BrickLink used avg $109"
      },
      {
        "what": "75315 Imperial Light Cruiser",
        "value": [
          85,
          100
        ],
        "note": "BrickLink used avg $96"
      },
      {
        "what": "75387 Boarding the Tantive IV",
        "value": [
          25,
          30
        ],
        "note": "BrickLink used avg $28"
      },
      {
        "what": "75254 AT-ST Raider ×2",
        "value": [
          50,
          65
        ],
        "note": "estimate"
      },
      {
        "what": "75153 AT-ST, 75240 Vonreg's TIE, 75179 Kylo's TIE, 75312 Boba's Starship, 75348 Fang Fighter vs TIE Interceptor",
        "value": [
          170,
          210
        ],
        "note": "estimate, ~$35–45 each"
      },
      {
        "what": "75120 K-2SO, 75325 N-1, 75333 Obi-Wan's starfighter, 75281 Anakin's Interceptor, 75301 Luke's X-Wing",
        "value": [
          110,
          135
        ],
        "note": "estimate"
      },
      {
        "what": "2–3 small unnamed sets",
        "value": [
          15,
          30
        ],
        "note": "not pictured"
      }
    ]
  },
  {
    "id": "fb-2203193210408065",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/2203193210408065/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Bin of loose LEGO, roughly 48 lb",
    "location": "Seymour, CT",
    "miles": 17,
    "listed": "Listed 2 hours ago",
    "asking": 200,
    "passReason": "Asking is about 104% of the estimated value. $200 for ~48 lb is ~$4.15/lb, the going rate for washed bulk; nothing special visible in the photo.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Top of the bin: lots of plates and bricks in standard colours"
      }
    ],
    "estimate": {
      "low": 150,
      "high": 235
    },
    "verdict": "Fair",
    "summary": "One large bin (~48 lb, washed) of loose bricks and plates from the 2000s to now, with some minifigures mentioned. The one photo shows mostly classic colours (grey, black, tan, red, green baseplates) with few Friends colours and a little Technic, and no sets or figures you can identify. At $3–5/lb it's worth about $150–235, so $200 is fair; maybe worth it at ~$120–130.",
    "items": [
      {
        "what": "~48 lb loose bricks and plates",
        "value": [
          145,
          220
        ],
        "note": "$3–4.50/lb, good colours"
      },
      {
        "what": "some minifigures",
        "value": [
          5,
          15
        ],
        "note": "mentioned, not pictured"
      }
    ]
  },
  {
    "id": "fb-2225952945466160",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/2225952945466160/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO minifigure lot, about 100 figures",
    "location": "Stamford, CT",
    "miles": 30,
    "listed": "Listed 10 hours ago",
    "asking": 150,
    "passReason": "Asking is about 107% of the estimated value. Many of the '100 figures' are loose heads and hats, several are Minecraft, and nothing stands out as valuable.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "One plate of figures: mixed superheroes, CMFs and City"
      }
    ],
    "estimate": {
      "low": 110,
      "high": 170
    },
    "verdict": "Fair",
    "summary": "About 100 figures on four baseplates, plus loose parts: Batman figures, Iron Man, Ant-Man, Spider-Man-style heroes, some Ninjago and Collectible Minifigures, City people, and several Minecraft figures (not counted). The third plate is mostly heads and hats rather than whole figures, so it's more like 60–70 complete figs at $1.50–2.50 each. Photos are blurry; I couldn't spot any exclusives. Fair at $150, a deal only around $80.",
    "items": [
      {
        "what": "~65 complete mixed minifigures (superhero, CMF, City, Ninjago)",
        "value": [
          100,
          155
        ],
        "note": "probably; blurry photos"
      },
      {
        "what": "loose heads, hats, accessories",
        "value": [
          10,
          15
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-2367720490651295",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/2367720490651295/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO Star Wars 75015 Corporate Alliance Tank Droid (in a bag, no minifigures shown)",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listed 11 hours ago",
    "asking": 50,
    "passReason": "Asking is about 172% of the estimated value. Complete used copies with figures average ~$40 on BrickLink; this one is in a bag and doesn't mention its minifigures.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Seller's photo of the built tank droid"
      }
    ],
    "estimate": {
      "low": 18,
      "high": 40
    },
    "verdict": "Pass",
    "summary": "Set 75015 (2013), disassembled in a bag, no box or instructions; the listing doesn't mention the minifigures and doesn't show any. BrickLink used average is ~$40 complete with figures; without them it's maybe $18–25. At $50 it's above even a complete copy's value.",
    "items": [
      {
        "what": "75015 Corporate Alliance Tank Droid (bagged, figs unclear)",
        "value": [
          18,
          40
        ],
        "note": "BrickLink used avg $40 complete"
      }
    ]
  },
  {
    "id": "fb-2663970367339728",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/2663970367339728/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO Star Wars 7869 Battle for Geonosis: proton cannon only",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listed 9 hours ago",
    "asking": 40,
    "passReason": "Asking is about 364% of the estimated value. Just the cannon build from 7869, with no minifigures, no BARC speeder and no instructions.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Seller's (stock) photo of the proton cannon"
      }
    ],
    "estimate": {
      "low": 8,
      "high": 14
    },
    "verdict": "Pass",
    "summary": "Only the proton cannon from 7869 Battle for Geonosis (2011): no minifigures, no BARC speeder, no box or instructions. The figures were most of that set's value; the cannon's parts are worth about $8–14. Same Wilton seller is listing several other partial Star Wars sets at similar prices.",
    "items": [
      {
        "what": "7869 proton cannon build only",
        "value": [
          8,
          14
        ],
        "note": "parts value"
      }
    ]
  },
  {
    "id": "fb-1689019145931441",
    "added": "2026-12-11",
    "url": "https://www.facebook.com/marketplace/item/1689019145931441/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-11",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO Star Wars 8093 Plo Koon's Jedi Starfighter (no minifigure, in a bag)",
    "location": "Wilton, CT",
    "miles": 22,
    "listed": "Listed 11 hours ago",
    "asking": 30,
    "passReason": "Asking is about 273% of the estimated value. The Plo Koon minifigure (most of this set's value) isn't included.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The starfighter disassembled in a bag"
      }
    ],
    "estimate": {
      "low": 8,
      "high": 14
    },
    "verdict": "Pass",
    "summary": "8093 Plo Koon's Jedi Starfighter (2010), disassembled in a bag, no box, instructions or minifigures. Without Plo Koon and the astromech it's just a small blue-and-white ship worth about $8–14 in parts. Pass at $30.",
    "items": [
      {
        "what": "8093 ship only (no Plo Koon, no R7)",
        "value": [
          8,
          14
        ],
        "note": "estimate"
      }
    ]
  },
  {
    "id": "fb-1819882795912142",
    "added": "2026-12-10",
    "title": "LEGO MRI Scanner 4000041 (sealed, promotional hospital set)",
    "url": "https://www.facebook.com/marketplace/item/1819882795912142/",
    "source": "Facebook Marketplace",
    "location": "Fairfield, CT",
    "miles": 20,
    "listed": "Listed 13 hours ago",
    "asking": 600,
    "checked": "2026-12-10",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 143% of the estimated value. A real rarity (LEGO's MRI scanner was given to hospitals, not sold in shops), but BrickLink shows no sales in the last 6 months and sealed copies listed from $325, so $600 is well over what it would fetch; not our usual theme either.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed box: 4000041 LEGO MRI Scanner, 559 pieces, 6 minifigures"
      }
    ],
    "estimate": {
      "low": 325,
      "high": 515
    },
    "verdict": "Pass",
    "summary": "A sealed LEGO MRI Scanner (4000041), the promotional set LEGO made for hospitals: 559 pieces and 6 minifigures (patient, child, 4 staff). It's genuinely hard to find, but BrickLink has had no sales in the last 6 months; sealed copies are listed from $325, most between $325 and $715. At $600 it's priced like the top of the asking range, not like a sale. Not our usual theme, low resale demand outside collectors.",
    "items": [
      {
        "what": "4000041 LEGO MRI Scanner (sealed)",
        "value": [
          325,
          515
        ],
        "note": "BrickLink has only asking prices (from $325), no recent sales"
      }
    ]
  },
  {
    "id": "fb-1134248135973534",
    "added": "2026-12-10",
    "title": "Huge LEGO Star Wars lot: 27 built ships and vehicles incl. UCS Death Star 75159 (no minifigures)",
    "url": "https://www.facebook.com/marketplace/item/1134248135973534/",
    "source": "Facebook Marketplace",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 2 weeks ago",
    "asking": 1100,
    "checked": "2026-12-10",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 117% of the estimated value. All 27 sets are builds only, with no minifigures, boxes or instructions, and that is where much of the value of the Death Star and the clone sets is.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Clone Turbo Tank (7261) and other builds on the seller's shelves"
      }
    ],
    "estimate": {
      "low": 820,
      "high": 1060
    },
    "verdict": "Pass",
    "summary": "27 built Star Wars sets said to be 95–100% complete, but with no minifigures, boxes or instructions. The value is mainly UCS Death Star 75159 (worth maybe $250–330 without its 23 figures), Millennium Falcon 75257, 2× Imperial Light Cruiser 75315, The Justifier, Kylo's Shuttle, Captain Rex's AT-TE, Clone Turbo Tank 7261 and Midi Falcon 7778. Added up at builds-only prices it's about $820–1,060, so $1,100 (firm, cash, one lot) is above value. Listed 2 weeks ago; I hadn't logged it before.",
    "items": [
      {
        "what": "75159 UCS Death Star (built, no minifigures)",
        "value": [
          250,
          330
        ],
        "note": "figures are a big part of this set's value"
      },
      {
        "what": "75257 Millennium Falcon (built, no minifigures)",
        "value": [
          60,
          80
        ]
      },
      {
        "what": "2× 75315 Imperial Light Cruiser (built)",
        "value": [
          70,
          90
        ]
      },
      {
        "what": "75323 Justifier, 75256 Kylo Ren's Shuttle, 75157 Captain Rex's AT-TE (built)",
        "value": [
          130,
          175
        ]
      },
      {
        "what": "7261 Clone Turbo Tank, 7778 Midi Falcon, 75042 Droid Gunship (built)",
        "value": [
          85,
          115
        ]
      },
      {
        "what": "16 smaller sets (75402 ARC-170, 75364 E-Wing, 2× 75249 Y-Wing, 75234 AT-AP, 75284, 75179, 75342, 75254, 75325, 75385, 75271, 8091, 75085, 75015, 9491, 7130)",
        "value": [
          225,
          270
        ]
      }
    ]
  },
  {
    "id": "fb-1165023549249180",
    "added": "2026-12-10",
    "title": "Miscellaneous LEGO sets, most complete (Creator 3-in-1, Speed Champions, Technic) with boxes",
    "url": "https://www.facebook.com/marketplace/item/1165023549249180/",
    "source": "Facebook Marketplace",
    "location": "Trumbull, CT",
    "miles": 15,
    "listed": "Listed 16 hours ago",
    "asking": 50,
    "checked": "2026-12-10",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 120% of the estimated value. Small recent Creator and Speed Champions sets, plus a Technic set we don't count; the seller says the Technic set isn't complete.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Boxes: 31111 Cyber Drone, 31146 Flatbed Truck with Helicopter, 31145 Red Dragon, Speed Champions Ford Mustang, and a Technic set"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 48
    },
    "verdict": "Pass",
    "summary": "Five small recent sets with their opened boxes: Creator 3-in-1 Cyber Drone (31111), Flatbed Truck with Helicopter (31146) and Red Dragon (31145), a Speed Champions Ford Mustang, and a Technic car (not counted). The seller says all but the Technic one should be complete. These are cheap, common sets that resell for little used, so $50 is above value.",
    "items": [
      {
        "what": "31146 Flatbed Truck with Helicopter",
        "value": [
          10,
          14
        ],
        "note": "probably complete"
      },
      {
        "what": "31111 Cyber Drone",
        "value": [
          6,
          9
        ]
      },
      {
        "what": "31145 Red Dragon",
        "value": [
          6,
          9
        ]
      },
      {
        "what": "Speed Champions Ford Mustang (probably 76920)",
        "value": [
          13,
          16
        ],
        "note": "probably"
      },
      {
        "what": "Technic car (incomplete)",
        "value": [
          0,
          0
        ],
        "note": "Technic not counted"
      }
    ]
  },
  {
    "id": "eb-168864579792",
    "added": "2026-12-10",
    "title": "LEGO Haunted House 10273, built, incomplete (missing tower top and steeple), 6 minifigures",
    "url": "https://www.ebay.com/itm/168864579792",
    "source": "eBay (local pickup)",
    "location": "Sandy Hook, CT",
    "miles": 2,
    "listed": "Buy It Now, listed by Nov 21",
    "asking": 145,
    "checked": "2026-12-10",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 98% of the estimated value. The tower top and steeple are missing, with no box or instructions and only 6 of the 10 minifigures; complete used copies are listed locally at $175–230.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built house (tower missing its top floor and steeple), the drop-ride chain and the 6 minifigures"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 170
    },
    "verdict": "Fair",
    "summary": "A built Haunted House 10273 right in Sandy Hook (local pickup under 1 mile). The seller says it's missing the top floor of the main tower and the steeple roof, plus small parts of some sloped roofs; no box or instructions. It has 6 of the set's 10 minifigures (one ghost among them) and the drop-ride chain. Complete used copies are listed at about $175–230, so $145 is about right for what's here: Fair, not a deal. Older listing (since November), but I hadn't logged it before.",
    "items": [
      {
        "what": "10273 Haunted House (built, missing tower top and steeple, no box or instructions)",
        "value": [
          105,
          140
        ],
        "note": "rebuilding the tower would need a few hundred parts"
      },
      {
        "what": "6 minifigures (incl. butler and a ghost) and wheelchair",
        "value": [
          20,
          30
        ]
      }
    ]
  },
  {
    "id": "fb-2317994245723398",
    "added": "2026-12-09",
    "title": "Assorted LEGOs (bin of mixed bricks, ~8 unopened numbered bags, small bag of minifigures)",
    "url": "https://www.facebook.com/marketplace/item/2317994245723398/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 11 hours ago",
    "asking": 40,
    "checked": "2026-12-09",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Looks like the listing was taken down.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bin (red City helicopter, Batwing piece on top), about 8 sealed numbered bags in grey/black, and a small bag of minifigures"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Fair",
    "summary": "A medium storage tub of mixed bricks, roughly 6–8 lb, plus about 8 unopened numbered bags (mostly grey and black, so probably from one bigger set, can't tell which) and a small bag of figures and accessories. The figures I can see include Spider-Man, a few Minecraft figures (not counted) and some armour/weapon pieces; the seller says not many minifigures. Colours are mostly black, grey and red, not Friends colours. At $40 firm it's about 70% of the used value: Fair, not a deal.",
    "items": [
      {
        "what": "Loose mixed bricks, about 6–8 lb (City helicopter, Batman pieces)",
        "value": [
          25,
          35
        ],
        "note": "about $4/lb"
      },
      {
        "what": "About 8 sealed numbered bags (bags 2–6, grey/black)",
        "value": [
          12,
          25
        ],
        "note": "probably part of one set; set unknown"
      },
      {
        "what": "Small bag of minifigures and accessories (Spider-Man, a few others)",
        "value": [
          8,
          10
        ],
        "note": "Minecraft figures not counted"
      }
    ]
  },
  {
    "id": "fb-1784820655956559",
    "added": "2026-12-09",
    "title": "LEGO 76780 Wednesday Addams Figure (sealed)",
    "url": "https://www.facebook.com/marketplace/item/1784820655956559/",
    "source": "Facebook Marketplace",
    "location": "Naugatuck, CT",
    "miles": 15,
    "listed": "Listed 10 hours ago",
    "asking": 25,
    "checked": "2026-12-09",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 76780 Wednesday Addams Figure box (702 pieces)"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 40
    },
    "verdict": "Fair",
    "summary": "One sealed 76780 Wednesday Addams Figure (702 pieces, retail $70). It's well under retail, but BrickLink sales are low: about $30 sealed and $41 used over the last 6 months. Not our usual theme, low resale. At $25 it's about 71% of value: Fair, fine only if someone wants to build it.",
    "items": [
      {
        "what": "76780 Wednesday Addams Figure, sealed",
        "value": [
          30,
          40
        ],
        "note": "BrickLink: 2 new sales avg $31, 1 used sale $41"
      }
    ]
  },
  {
    "id": "eb-128242156074",
    "added": "2026-12-09",
    "title": "Vintage 1970s LEGO bricks in set 190 Farm Set box (auction)",
    "url": "https://www.ebay.com/itm/128242156074",
    "source": "eBay (local pickup)",
    "location": "Brewster, NY",
    "miles": 20,
    "listed": "Auction ends Sat Dec 19 8:52am, current bid $50 (opening bid, no bids yet)",
    "asking": 50,
    "checked": "2026-12-09",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not interested.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Inside the box: three trays of 1970s bricks, a green baseplate, wheels, windows and a maxifig head"
      },
      {
        "src": "02.jpg",
        "caption": "The worn, taped box lid for set 190 Farm Set"
      },
      {
        "src": "03.jpg",
        "caption": "Close-up of one tray: old-style bricks, wheels, a police motorbike fairing"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 80
    },
    "verdict": "Fair",
    "summary": "A worn, taped 1970s box for set 190 (Farm Set) filled with vintage bricks from different sets (the title says so: not a complete 190). Three full trays of red/white/blue/yellow 1970s bricks, a baseplate, old wheels, windows and at least one maxifig head. Vintage loose bricks sell for less than modern ones and the box is in rough shape. The $50 opening bid is already about 80% of value and the auction runs 10 more days: a pass unless it stays at the opening bid and someone wants retro bricks. Free local pickup in Brewster.",
    "items": [
      {
        "what": "Vintage 1970s loose bricks, roughly 5–7 lb, three trays",
        "value": [
          30,
          50
        ],
        "note": "probably; weight is a guess from the photos"
      },
      {
        "what": "Set 190 Farm Set box with insert (worn, taped)",
        "value": [
          10,
          20
        ],
        "note": "collector value only"
      },
      {
        "what": "Maxifig parts, old wheels, windows, baseplate",
        "value": [
          5,
          10
        ],
        "note": "can't tell how many maxifigs"
      }
    ]
  },
  {
    "id": "fb-1478105837110662",
    "added": "2026-12-08",
    "title": "LEGO Sets (may be missing pieces), 7 bagged City/Marvel/Speed Champions sets",
    "url": "https://www.facebook.com/marketplace/item/1478105837110662/",
    "source": "Facebook Marketplace",
    "location": "New Canaan, CT",
    "miles": 25,
    "listed": "Listed 15 hours ago",
    "asking": 25,
    "checked": "2026-12-08",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not available anymore.",
    "photos": [
      { "src": "01.jpg", "caption": "Seven zip bags of sets with instructions: City Town Center, fire chief truck, police patrol boat, Avengers Iron Man mech, Speed Champions and more" }
    ],
    "estimate": { "low": 45, "high": 75 },
    "verdict": "Deal",
    "offer": 20,
    "summary": "Seven sets broken down into zip bags, each with its instructions. They're mostly City: probably 60292 Town Center, 60231 Fire Chief Response Truck and 60277 Police Patrol Boat, plus a small City water set, 76140 Iron Man Mech, a black-and-green Speed Champions car and a bag of red and yellow bricks. The seller says pieces may be missing, so it's valued as partial sets. Not our usual theme, low resale. At $25 it's about 40% of the value, a cheap pickup if you're passing New Canaan, but not worth a special trip.",
    "items": [
      { "what": "60277 Police Patrol Boat (bagged, instructions)", "value": [12, 18], "note": "probably; may be incomplete" },
      { "what": "60292 Town Center (instructions, small bag)", "value": [10, 20], "note": "probably; the bag looks too small to be the whole set" },
      { "what": "60231 Fire Chief Response Truck", "value": [8, 12], "note": "probably" },
      { "what": "76140 Iron Man Mech", "value": [4, 6], "note": "" },
      { "what": "Speed Champions car (black/green)", "value": [6, 10], "note": "can't tell which" },
      { "what": "Small City water set and bag of mixed bricks", "value": [5, 9], "note": "" }
    ]
  },
  {
    "id": "fb-1492646479591956",
    "added": "2026-12-07",
    "title": "Lego 75376 Tantive IV brand new",
    "url": "https://www.facebook.com/marketplace/item/1492646479591956/",
    "source": "Facebook Marketplace",
    "location": "Shelton, CT",
    "miles": 12,
    "listed": "Listed 12 hours ago",
    "asking": 50,
    "checked": "2026-12-07",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 139% of the estimated used value. It's a sealed 75376 Tantive IV at the going new price (about $49 on BrickLink), so no discount to be had.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 75376 Tantive IV box (654 pieces, 25th anniversary)"
      }
    ],
    "estimate": {
      "low": 32,
      "high": 40
    },
    "verdict": "Pass",
    "summary": "A sealed 75376 Tantive IV (2024, 654 pieces, $80 retail) from a seller listing lots of sealed sets in Shelton. BrickLink has it selling at about $49 new and $36 used over the last 6 months, so $50 is the normal new price, not a bargain. Fine if you want this exact set, but not a deal.",
    "items": [
      {
        "what": "75376 Tantive IV (sealed)",
        "value": [
          32,
          40
        ],
        "note": "Used value; new sells for about $45-50 on BrickLink"
      }
    ]
  },
  {
    "id": "fb-2231543457781254",
    "added": "2026-12-07",
    "title": "LEGO Random Bricks and Minifigures Lot - Gallon Bag",
    "url": "https://www.facebook.com/marketplace/item/2231543457781254/",
    "source": "Facebook Marketplace",
    "location": "Milford, CT",
    "miles": 20,
    "listed": "Listed 18 hours ago",
    "asking": 20,
    "checked": "2026-12-07",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 182% of the estimated value. A single gallon bag of mixed bricks with a few minifig parts is only a couple of pounds.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "One gallon bag of mixed bricks with a few minifigure parts and a tan plate"
      }
    ],
    "estimate": {
      "low": 8,
      "high": 14
    },
    "verdict": "Pass",
    "summary": "One gallon zip bag of mixed modern bricks and plates, roughly 2-3 lb, with a few minifigure heads, torsos and legs and a tan baseplate. Nothing special visible. At $3-5/lb it's worth about $8-14, so $20 is too much for the drive to Milford.",
    "items": [
      {
        "what": "Mixed bulk, about 2-3 lb",
        "value": [
          7,
          12
        ],
        "note": "Estimated from one gallon bag"
      },
      {
        "what": "A few loose minifigure parts",
        "value": [
          1,
          2
        ]
      }
    ]
  },
  {
    "id": "fb-1876431346890356",
    "added": "2026-12-06",
    "title": "Assorted legos (box of part-built sets and a tub of bulk)",
    "url": "https://www.facebook.com/marketplace/item/1876431346890356/",
    "source": "Facebook Marketplace",
    "location": "Bridgeport, CT",
    "miles": 25,
    "listed": "Listed 6 hours ago",
    "asking": 100,
    "checked": "2026-12-06",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Already sold.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Box of part-built modern sets: a grey Star Wars starfighter with gold trim, a white/grey castle-style wall, a tan-and-light-blue building and a blue-legged structure"
      },
      {
        "src": "02.jpg",
        "caption": "A big clear tub of mixed bulk: Minecraft-style green blocks, a large tyre, an orange plate and lots of loose bricks"
      }
    ],
    "estimate": {
      "low": 130,
      "high": 190
    },
    "verdict": "Fair",
    "offer": 80,
    "summary": "Two containers of modern LEGO, about 35-45 lb in all. The seller lists Minecraft and Star Wars. The box has several part-built sets, the clearest being a grey Star Wars starfighter with gold trim (likely a prequel/Clone Wars ship), plus a white castle-style wall and a tan and light blue building. The tub is loose bulk with some Minecraft pieces. Nothing vintage and no minifigures shown. At $3.50-4/lb that's about $130-190, so $100 is around 60% of value, but you'd be paying for Minecraft and random modern parts, and the sets are unlikely to be complete.",
    "items": [
      {
        "what": "Mixed modern bulk, roughly 35-45 lb",
        "value": [
          110,
          160
        ],
        "note": "Box and tub sizes guessed from the photos; some Minecraft"
      },
      {
        "what": "Part-built Star Wars starfighter and other partial sets",
        "value": [
          20,
          30
        ],
        "note": "Likely incomplete; worth parts value unless a set number turns up"
      }
    ]
  },
  {
    "id": "fb-1134573822820864",
    "added": "2026-12-06",
    "title": "LEGO Variety Lot (30+ minifigures, Speed Champions, Batmobiles)",
    "url": "https://www.facebook.com/marketplace/item/1134573822820864/",
    "source": "Facebook Marketplace",
    "location": "Naugatuck, CT",
    "miles": 17,
    "listed": "Listed 17 hours ago",
    "asking": 80,
    "checked": "2026-12-06",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not available anymore.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot: minifigures on a baseplate, built cars, bagged sets and a box of loose pieces"
      },
      {
        "src": "02.jpg",
        "caption": "Minifigure close-up: Joker, Harley Quinn, Riddler, Two-Face, Stormtrooper, Homer Simpson, Alice, Mickey and more"
      },
      {
        "src": "03.jpg",
        "caption": "Bagged mini build, a black Batmobile and blue McLaren Elva, and the bagged Doc Ock mech with instructions"
      }
    ],
    "estimate": {
      "low": 160,
      "high": 230
    },
    "verdict": "Deal",
    "offer": 70,
    "summary": "A family lot with over 30 minifigures (DC villains like Joker, Harley Quinn, Riddler and Two-Face, a Stormtrooper, Homer Simpson, Disney Alice and Mickey figures, Ninjago), plus built Speed Champions cars (Audi, blue McLaren Elva, BMW pair with instructions in the box), two Batmobiles, a bagged Spider-Man Doc Ock mech and Ninjago mechs. The minifigures alone are worth around the asking price, and the cars and Batman builds add more. At $80 it is roughly 40% of the used value, so it's a Deal; completeness of the sets is unknown, so treat the builds as parts-plus.",
    "items": [
      {
        "what": "30+ minifigures (DC, Star Wars, Simpsons and Disney collectible figures, Ninjago)",
        "value": [
          90,
          120
        ],
        "note": "about $3–4 each; a few collectible-series figures"
      },
      {
        "what": "Speed Champions: 76922 BMW M4 GT3 & M Hybrid V8 (partly in box with instructions), Audi S1 e-tron, McLaren Elva",
        "value": [
          35,
          50
        ],
        "note": "probably; completeness unknown"
      },
      {
        "what": "Two Batman Batmobiles (one looks like the Tumbler)",
        "value": [
          20,
          35
        ],
        "note": "probably 76239 and another small Batmobile"
      },
      {
        "what": "Doc Ock mech (76198, bagged with instructions) and Ninjago mechs (71781 box seen)",
        "value": [
          15,
          25
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-3239066566283730",
    "added": "2026-12-06",
    "title": "Large Bulk LEGO Collection (bins, bags and a minifigure organiser)",
    "url": "https://www.facebook.com/marketplace/item/3239066566283730/",
    "source": "Facebook Marketplace",
    "location": "Southbury, CT",
    "miles": 9,
    "listed": "Listed about an hour ago",
    "asking": 60,
    "checked": "2026-12-06",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 105% of the estimated value. Mostly Friends pieces and mini-dolls (lots of Friends-colour pieces), so $60 is full price for what's there.",
    "photos": [
      { "src": "01.jpg", "caption": "A bin of bagged pieces, a green tub of mixed pieces and a red organiser of minifigures and parts" },
      { "src": "02.jpg", "caption": "Black bin: bags of mostly Friends-colour pieces, an opened LEGO Batman Movie box, light aqua and tan plates" },
      { "src": "03.jpg", "caption": "Green tub: grey and green baseplates, a City police station wall, a red dome and Friends bits" },
      { "src": "04.jpg", "caption": "Red organiser: about 15 Friends mini-dolls, a few minifigures and small parts" },
      { "src": "05.jpg", "caption": "Clear tub: modern grey Technic-style pieces, trans-light-blue parts, wheels and a red Spider-Man-style bike" }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "About four containers of mixed LEGO: a bin of bags, a green tub with City police and Friends pieces, a red organiser holding mostly Friends mini-dolls plus a few minifigures, and a small tub with a Spider-Man bike and mixed parts. There are lots of Friends-colour pieces (pink, magenta, lavender, light aqua), which resell poorly. Not our usual theme, low resale; $60 is about what it's worth.",
    "items": [
      {
        "what": "Mixed bulk, roughly 12–15 lb, heavy in Friends colours",
        "value": [
          35,
          55
        ],
        "note": "estimated from photos"
      },
      {
        "what": "About 15 Friends mini-dolls and a few minifigures",
        "value": [
          10,
          15
        ],
        "note": "mostly Friends"
      }
    ]
  },
  {
    "id": "fb-1604598604770911",
    "added": "2026-12-06",
    "title": "LEGO Ninjago 71709 Jay and Lloyd's Velocity Racers (98% complete, no instructions)",
    "url": "https://www.facebook.com/marketplace/item/1604598604770911/",
    "source": "Facebook Marketplace",
    "location": "Kent, CT",
    "miles": 25,
    "listed": "Listed 15 hours ago",
    "asking": 35,
    "checked": "2026-12-06",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 140% of the estimated value. A small Ninjago set missing its surfboard, some weapons and the instructions; used copies sell for well under $35.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Both vehicles built with the minifigures"
      }
    ],
    "estimate": {
      "low": 20,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "Built 71709 Jay and Lloyd's Velocity Racers with its minifigures, missing the surfboard, a few weapons and the instruction book. It's a small 322-piece Ninjago set and used copies typically go for $20–30, so $35 is over value. Ninjago is resale-only for us anyway.",
    "items": [
      {
        "what": "71709 Jay and Lloyd's Velocity Racers (built, minifigures, no instructions)",
        "value": [
          20,
          30
        ],
        "note": "missing a few small parts"
      }
    ]
  },
  {
    "id": "fb-1177660128547268",
    "added": "2026-12-06",
    "title": "LEGO Disney Princess 41067 Belle's Enchanted Castle (built, with instructions)",
    "url": "https://www.facebook.com/marketplace/item/1177660128547268/",
    "source": "Facebook Marketplace",
    "location": "Kent, CT",
    "miles": 25,
    "listed": "Listed 6 hours ago",
    "asking": 40,
    "checked": "2026-12-06",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 94% of the estimated value. Looks complete with figures and instructions, but it's a Disney Princess set (low resale) at about full used price.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built castle with Belle, the Beast, Lumière, Cogsworth and the instruction book"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 50
    },
    "verdict": "Fair",
    "summary": "Built 41067 Belle's Enchanted Castle that looks complete, with Belle, the Beast, Lumière, Cogsworth, Mrs Potts and the instruction book. Not our usual theme, low resale. $40 is about what used copies go for, so it's fair but not a deal.",
    "items": [
      {
        "what": "41067 Belle's Enchanted Castle (built, figures and instructions)",
        "value": [
          35,
          50
        ],
        "note": "looks complete"
      }
    ]
  },
  {
    "id": "fb-1484953543605301",
    "added": "2026-12-06",
    "title": "LEGO Friends 41424 Jungle Rescue Base (complete, with instructions)",
    "url": "https://www.facebook.com/marketplace/item/1484953543605301/",
    "source": "Facebook Marketplace",
    "location": "Kent, CT",
    "miles": 25,
    "listed": "Listed 5 hours ago",
    "asking": 45,
    "checked": "2026-12-06",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 106% of the estimated value. A Friends set (low resale) priced at full used value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built Jungle Rescue Base with animals and accessories"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 50
    },
    "verdict": "Pass",
    "summary": "Built 41424 Jungle Rescue Base, said to be 100% complete with mini-dolls, animals and instructions. Not our usual theme, low resale, and $45 is at or above what used copies sell for.",
    "items": [
      {
        "what": "41424 Jungle Rescue Base (built, complete, instructions)",
        "value": [
          35,
          50
        ],
        "note": "seller says complete"
      }
    ]
  },
  {
    "id": "fb-1869479600725048",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1869479600725048/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO Ideas 21321 International Space Station (built, no instructions)",
    "location": "Kent, CT",
    "miles": 30,
    "listed": "Listed 3 hours ago",
    "asking": 65,
    "passReason": "Asking is about 104% of the estimated value. BrickLink used sales average about $66 for this set, and this one has no instruction book, so $65 is full price.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built International Space Station on its stand"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "A built 21321 International Space Station that looks complete, with both astronaut micro-figures, the little shuttle and the cargo ships. It has no instruction book. BrickLink used sales average about $66 over the last 6 months (range $40–95), so $65 is full value, not a deal. The seller is a reseller who also offers shipping.",
    "items": [
      {
        "what": "21321 International Space Station (built, no instructions)",
        "value": [
          55,
          70
        ],
        "note": "BrickLink used avg $66 last 6 months; looks complete"
      }
    ]
  },
  {
    "id": "fb-1898421667816336",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1898421667816336/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Ninjago minifigure lot (about 70 figures plus parts)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 14 hours ago",
    "asking": 450,
    "passReason": "Asking is about 160% of the estimated value. About 70 mostly common 2015–2020 Ninjago figures are worth roughly $3–5 each used, and Ninjago isn't a theme we're after.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All the Ninjago figures laid out in rows"
      }
    ],
    "estimate": {
      "low": 230,
      "high": 330
    },
    "verdict": "Pass",
    "summary": "About 70 complete Ninjago minifigures (lots of Zane, Lloyd, Kai, Cole and Jay variants, Sky Pirates, Ghost warriors) plus spare torsos, legs, a snake and a bag of weapons. Most are common figures from 2015–2020 that sell for about $3–5 each used. At $450 it's well above value, and Ninjago is a resale-only theme for us.",
    "items": [
      {
        "what": "About 70 complete Ninjago minifigures",
        "value": [
          210,
          300
        ],
        "note": "mostly common figures, about $3–5 each"
      },
      {
        "what": "Spare parts, weapons and a snake",
        "value": [
          20,
          30
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-1457079939747379",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1457079939747379/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Marvel and DC super hero minifigure lot (about 150 figures)",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 14 hours ago",
    "asking": 850,
    "passReason": "Asking is about 106% of the estimated value. About 150 super hero figures plus 3 big figures are worth roughly $650–950 together, so $850 is full price.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "About 150 Marvel and DC figures laid out in rows"
      }
    ],
    "estimate": {
      "low": 650,
      "high": 950
    },
    "verdict": "Fair",
    "summary": "A big lot of about 150 Marvel and DC minifigures (Captain America, many Spider-Man and Iron Man variants, Thor, Loki, Black Panther, Falcon, Captain Marvel, lots of Batman, Joker and Harley) plus 3 big figures (Thanos, Gorilla Grodd, Bane) and bags of accessories. Super hero figures average about $5–6 each used, so the lot is worth roughly $650–950. At $850 it's a fair price, not a deal. The seller will split it into groups.",
    "items": [
      {
        "what": "About 150 Marvel and DC minifigures",
        "value": [
          600,
          870
        ],
        "note": "about $4–6 each; a few may be incomplete"
      },
      {
        "what": "3 big figures (Thanos, Gorilla Grodd, Bane)",
        "value": [
          30,
          50
        ]
      },
      {
        "what": "Bags of accessories",
        "value": [
          20,
          30
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-4467778923475759",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/4467778923475759/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Bucket of unsorted LEGO (two available)",
    "location": "Newtown, CT",
    "miles": 3,
    "listed": "Listed a day ago",
    "asking": 75,
    "passReason": "Asking is about 115% of the estimated value. It's an unsorted bucket of mostly grey bricks and plates that looks like about $50–80 of bulk; the seller wants $70 each or $130 for both.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Top of the bucket: grey plates, wedges and some red and yellow bricks"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 80
    },
    "verdict": "Fair",
    "summary": "Unsorted LEGO in a large plastic tub. You can only see the top layer: mostly grey plates and wedges (possibly parts of a Star Wars ship), some red and yellow bricks and wheels. The seller doesn't know how many minifigures there are. At about $4–5 per pound it's worth roughly $50–80 per bucket, so $70–75 is fair, not a deal. It's in Newtown, so it's easy to look at in person.",
    "items": [
      {
        "what": "Bucket of unsorted bulk LEGO",
        "value": [
          50,
          80
        ],
        "note": "can't see below the top layer"
      }
    ]
  },
  {
    "id": "fb-1109608632119055",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1109608632119055/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Two LEGO storage-brick bins of mixed LEGO",
    "location": "Wolcott, CT",
    "miles": 27,
    "listed": "Listed 22 hours ago",
    "asking": 50,
    "passReason": "Asking is about 87% of the estimated value. Two LEGO storage bricks of mixed pieces with a lot of Technic beams, worth about $45–70 together.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Both yellow storage bricks with the pieces inside"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Fair",
    "summary": "Two yellow LEGO 8-stud storage bricks filled with mixed pieces: lots of Technic beams and grey parts, some green and red bricks, wheels and at least one minifigure. Without the Technic it's maybe 5–8 lb of useful bricks, plus about $20–30 for the storage bricks themselves. At $50 it's near full value, and Wolcott is a 27-mile drive.",
    "items": [
      {
        "what": "Mixed bulk LEGO (not counting Technic)",
        "value": [
          25,
          40
        ],
        "note": "rough guess from the photos"
      },
      {
        "what": "2 LEGO storage bricks (8-stud)",
        "value": [
          20,
          30
        ]
      }
    ]
  },
  {
    "id": "fb-1804029654680072",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1804029654680072/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "Spider-Man Across the Spider-Verse minifigure series in a display case",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 15 hours ago",
    "asking": 130,
    "passReason": "Asking is about 127% of the estimated value. Collectible Minifigures sell for about $5–8 each, so the series, 2 extra figures and the display case come to about $85–120.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The figures in a 16-space LEGO display case"
      }
    ],
    "estimate": {
      "low": 85,
      "high": 120
    },
    "verdict": "Pass",
    "summary": "The full Spider-Man Across the Spider-Verse Collectible Minifigures series, plus Zombie Hunter Spidey and Wanda from Marvel Studios series 1, in a 16-space LEGO display case. These are recent collectible figures that sell for about $5–8 each. The figures and case are worth roughly $85–120, so $130 is above value.",
    "items": [
      {
        "what": "Spider-Verse Collectible Minifigures series (complete)",
        "value": [
          60,
          85
        ],
        "note": "probably; all look present"
      },
      {
        "what": "Zombie Hunter Spidey and Wanda (Marvel Studios series 1)",
        "value": [
          8,
          15
        ]
      },
      {
        "what": "LEGO 16-space minifigure display case",
        "value": [
          15,
          20
        ]
      }
    ]
  },
  {
    "id": "fb-1173375331722649",
    "added": "2026-12-05",
    "url": "https://www.facebook.com/marketplace/item/1173375331722649/",
    "source": "Facebook Marketplace",
    "checked": "2026-12-05",
    "status": "Passed",
    "passedBy": "auto",
    "title": "LEGO Island Xtreme Stunts 6740 Xtreme Tower (built, no instructions)",
    "location": "Kent, CT",
    "miles": 30,
    "listed": "Listed 18 hours ago",
    "asking": 100,
    "passReason": "Asking is about 150% of the estimated value. BrickLink has no sales in the last 6 months, and used copies for sale average about $69; this one has no instructions and is missing a string.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The Xtreme Tower with helicopter, buggy and 6 minifigures"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "A built 6740 Xtreme Tower from 2002 with the helicopter, the buggy and 6 minifigures. The seller says it's 99% complete but is missing one string and has no instruction book. There were no BrickLink sales in the last 6 months, and used copies for sale average about $69 ($27–110). At $100 it's above value. This is the same reseller as the Space Station listing.",
    "items": [
      {
        "what": "6740 Xtreme Tower (built, 6 minifigs, no instructions)",
        "value": [
          55,
          80
        ],
        "note": "BrickLink used listings avg $69; no recent sales"
      }
    ]
  },
  {
    "id": "fb-1890420472096104",
    "added": "2026-12-04",
    "title": "LEGO Ideas 21310 Old Fishing Store (built, no box or manual)",
    "url": "https://www.facebook.com/marketplace/item/1890420472096104/",
    "source": "Facebook Marketplace",
    "location": "Wolcott, CT",
    "miles": 27,
    "listed": "Listed a day ago",
    "asking": 300,
    "checked": "2026-12-04",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. A built Old Fishing Store sells for about $280 used on BrickLink with everything; this one has no box or manual and the minifigures can't be confirmed, so $300 is above value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The built Old Fishing Store sitting in the seller's city layout"
      }
    ],
    "estimate": {
      "low": 230,
      "high": 290
    },
    "verdict": "Pass",
    "summary": "A built 21310 Old Fishing Store from the seller's display, with no box or instructions. BrickLink used sales average about $280 (range $175–380), so with missing paperwork and unconfirmed minifigures it's worth roughly $230–290. At $300 it's above that.",
    "items": [
      {
        "what": "21310 Old Fishing Store (built, no box or manual)",
        "value": [
          230,
          290
        ],
        "note": "BrickLink used avg $281 last 6 months; minifigs not confirmed"
      }
    ]
  },
  {
    "id": "fb-1813636616353660",
    "added": "2026-12-04",
    "title": "LEGO 10254 Winter Holiday Train (partly built, with box and instructions)",
    "url": "https://www.facebook.com/marketplace/item/1813636616353660/",
    "source": "Facebook Marketplace",
    "location": "Wolcott, CT",
    "miles": 27,
    "listed": "Listed a day ago",
    "asking": 250,
    "checked": "2026-12-04",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 155% of the estimated value. Used 10254 trains sell for about $140 on BrickLink; the box and unopened bags add a little, but $250 is far above value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Box, instructions, the half-built engine and several still-sealed numbered bags"
      }
    ],
    "estimate": {
      "low": 140,
      "high": 180
    },
    "verdict": "Pass",
    "summary": "The 2016 Winter Holiday Train, half built: engine and tender assembled, several numbered bags still sealed, plus the box and instruction books. BrickLink used sales average about $142, so even with the box it's worth roughly $140–180. $250 (or best offer) is well over that.",
    "items": [
      {
        "what": "10254 Winter Holiday Train (half built, box, instructions)",
        "value": [
          140,
          180
        ],
        "note": "BrickLink used avg $142; completeness not stated ('as is')"
      }
    ]
  },
  {
    "id": "fb-1809638786930225",
    "added": "2026-12-04",
    "title": "LEGO Harry Potter 76450 Hogwarts Express Book Nook (sealed)",
    "url": "https://www.facebook.com/marketplace/item/1809638786930225/",
    "source": "Facebook Marketplace",
    "location": "Woodbridge, CT",
    "miles": 24,
    "listed": "Listed 2 days ago",
    "asking": 75,
    "checked": "2026-12-04",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 100% of the estimated value. New 76450 sets sell for about $76 on BrickLink, so $75 is just the going rate for a set still in stores.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The sealed 76450 box (looks like a store-shelf photo)"
      }
    ],
    "estimate": {
      "low": 65,
      "high": 85
    },
    "verdict": "Pass",
    "summary": "A sealed 76450 Hogwarts Express Book Nook (832 pieces, Harry and Ron minifigures). It's a current set and BrickLink new sales average about $76 (used about $55), so $75 is the market price, not a deal. The photo looks like a store shelf rather than the seller's own box.",
    "items": [
      {
        "what": "76450 Book Nook: Hogwarts Express (sealed)",
        "value": [
          65,
          85
        ],
        "note": "BrickLink new avg $76, used avg $55 last 6 months"
      }
    ]
  },
  {
    "id": "fb-1846537133344524",
    "added": "2026-12-03",
    "title": "LEGO Star Wars and Technic Collection (UCS X-wing, AT-TE, Republic Gunship and more)",
    "url": "https://www.facebook.com/marketplace/item/1846537133344524/",
    "source": "Facebook Marketplace",
    "location": "Redding, CT",
    "miles": 11,
    "listed": "Listed 23 hours ago",
    "asking": 750,
    "checked": "2026-12-03",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not a good enough price for what it is.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The 75355 UCS T-65 X-wing (with its plaque) behind the Technic Porsche 911 RSR, plus Speed Champions and small City sets"
      },
      {
        "src": "02.jpg",
        "caption": "Older 7675 Clone Wars AT-TE with a squad of battle droids"
      },
      {
        "src": "03.jpg",
        "caption": "Clone Wars Y-wing and minifigures: Chewbacca, clone troopers, an ARC trooper, Watto and more"
      },
      {
        "src": "04.jpg",
        "caption": "Republic Gunship, 76187 Venom head, Apollo Lunar Lander and Speed Champions cars"
      }
    ],
    "estimate": {
      "low": 850,
      "high": 1200
    },
    "verdict": "Fair",
    "offer": 600,
    "summary": "A big, mostly assembled collection close to home: the 75355 UCS X-wing, a Clone Wars AT-TE (probably 7675) with battle droids, a Republic Gunship (probably 7676 or 75021), a Clone Wars Y-wing, 76187 Venom, the Apollo Lunar Lander, Tranquil Garden, plenty of City and Speed Champions, several tubs of loose and colour-sorted bulk, and most instructions. The Technic Porsche 911 RSR and Ford GT aren't counted. At $750 it's about 73% of my estimate, a fair price rather than a steal, but the seller says they want it to go to someone who'll enjoy it, so an offer around $600 is worth a try. Ask how complete the UCS X-wing and the AT-TE/gunship minifigures are.",
    "items": [
      {
        "what": "75355 UCS T-65 X-wing (built, plaque present)",
        "value": [
          170,
          220
        ],
        "note": "Seller calls it UCS; plaque visible in the photo"
      },
      {
        "what": "AT-TE Walker with battle droids (probably 7675, 2008)",
        "value": [
          100,
          150
        ],
        "note": "probably; red front cabin matches the Clone Wars version"
      },
      {
        "what": "Republic Gunship (probably 7676 or 75021)",
        "value": [
          100,
          150
        ],
        "note": "can't tell which version from the photo"
      },
      {
        "what": "Clone Wars Y-wing plus ~10 Star Wars minifigures",
        "value": [
          70,
          110
        ],
        "note": "Clone-Wars-era figures hold value"
      },
      {
        "what": "76187 Venom, 10266 Apollo Lunar Lander, 10315 Tranquil Garden",
        "value": [
          160,
          210
        ],
        "note": "probably"
      },
      {
        "what": "City, Creator and Speed Champions sets (Toys R Us truck, Supra, police, plane...)",
        "value": [
          120,
          180
        ],
        "note": "small sets, completeness unknown"
      },
      {
        "what": "Several tubs of loose and colour-sorted bulk, plus instructions",
        "value": [
          130,
          180
        ],
        "note": "rough: about 30–40 lb"
      },
      {
        "what": "Technic Porsche 911 RSR and Ford GT",
        "value": [
          0,
          0
        ],
        "note": "not counted (Technic)"
      }
    ]
  },
  {
    "id": "fb-3107399656259091",
    "added": "2026-12-03",
    "title": "Mixed Lego sets lot (Star Wars, Batman, Ideas, Friends, City)",
    "url": "https://www.facebook.com/marketplace/item/3107399656259091/",
    "source": "Facebook Marketplace",
    "location": "New Canaan, CT",
    "miles": 27,
    "listed": "Listed a day ago",
    "asking": 250,
    "checked": "2026-12-03",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not available anymore.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The only photo: two tubs, Republic ships (a Clone Turbo Tank and a red-and-white gunship-style ship) on top, part-built Ideas/Batman/City builds below"
      }
    ],
    "estimate": {
      "low": 220,
      "high": 400
    },
    "verdict": "Unsure",
    "offer": 180,
    "summary": "One sideways photo of two tubs of part-built sets. The top tub looks like a Clone Turbo Tank and a red-and-white Republic ship (possibly the 75021 gunship); the bottom has Batman, Ideas and City builds that I can't identify. The seller says no minifigures, which cuts the Star Wars value a lot. Ask for a list of set numbers and more photos before driving; around $180 would be worth it if the Star Wars ships are mostly complete.",
    "items": [
      {
        "what": "Clone Turbo Tank (no minifigs)",
        "value": [
          60,
          110
        ],
        "note": "probably; version unclear"
      },
      {
        "what": "Red-and-white Republic ship (possibly 75021 gunship, no minifigs)",
        "value": [
          60,
          110
        ],
        "note": "can't tell"
      },
      {
        "what": "Batman, Ideas, City and Friends builds (unidentified)",
        "value": [
          100,
          180
        ],
        "note": "Friends: not our usual theme, low resale"
      }
    ]
  },
  {
    "id": "fb-1490301543292414",
    "added": "2026-12-03",
    "title": "LEGO Star Wars Collection (15–20 modern sets, mostly built)",
    "url": "https://www.facebook.com/marketplace/item/1490301543292414/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Listed 11 hours ago",
    "asking": 1000,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 121% of the estimated value. 15–20 modern Star Wars sets (AT-AT, Razor Crest, Kylo Ren's shuttle, K-2SO, Sith TIE, AT-STs, Jedi Interceptor, microfighters), said to be 99% complete with most figures and instructions; nice, but common recent sets worth about $700–950 used.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole collection on the counter"
      }
    ],
    "estimate": {
      "low": 700,
      "high": 950
    },
    "verdict": "Pass",
    "summary": "Modern Star Wars collection: AT-AT, Razor Crest, Kylo Ren's command shuttle, K-2SO, Sith TIE, TIE Silencer-style ship, two or three AT-STs, Jedi Interceptor and several microfighters, plus a display stand. All common recent sets; $1,000 is above their used value.",
    "items": [
      {
        "what": "Big sets: AT-AT, Razor Crest, Kylo's shuttle, Sith TIE, TIE Silencer",
        "value": [
          400,
          520
        ],
        "note": "probably 75288, 75292, 75256, 75272, 75179"
      },
      {
        "what": "K-2SO, AT-STs, Jedi Interceptor and smaller sets",
        "value": [
          200,
          300
        ],
        "note": ""
      },
      {
        "what": "Extra minifigures and display stand",
        "value": [
          100,
          130
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-1142235478557642",
    "added": "2026-12-03",
    "title": "Lego Blocks - 8 Vintage Sets (1973–76)",
    "url": "https://www.facebook.com/marketplace/item/1142235478557642/",
    "source": "Facebook Marketplace",
    "location": "Hamden, CT",
    "miles": 30,
    "listed": "Listed 9 hours ago",
    "asking": 250,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 135% of the estimated value. Boxed 1970s sets (145 universal set, two 901 motor sets sold as-is, and five small vehicle boxes); nice nostalgia, but used they're worth about $140–230 and they're pre-minifigure era.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "145 universal set, two 901 motor sets and five small 1970s vehicle boxes"
      }
    ],
    "estimate": {
      "low": 140,
      "high": 230
    },
    "verdict": "Pass",
    "summary": "Eight 1970s boxed sets: 145 Universal Building Set (1974), two 901 Universal Motor sets (sold as-is), and small Tipper Truck, Biplane, Rescue Units, Police Units and Fork Lift boxes. Collectible boxes but modest used value; overpriced at $250.",
    "items": [
      {
        "what": "145 Universal Building Set (1974, boxed)",
        "value": [
          50,
          80
        ],
        "note": ""
      },
      {
        "what": "2x 901 Universal Motor (1976, as-is)",
        "value": [
          30,
          60
        ],
        "note": "motors untested"
      },
      {
        "what": "5 small 1970s vehicle sets, boxed",
        "value": [
          60,
          90
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-1482779373817524",
    "added": "2026-12-03",
    "title": "Large Lego bundle (Minecraft set + bins + mixed bricks)",
    "url": "https://www.facebook.com/marketplace/item/1482779373817524/",
    "source": "Facebook Marketplace",
    "location": "Hamden, CT",
    "miles": 30,
    "listed": "Listed a day ago",
    "asking": 75,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 103% of the estimated value. Kids' City, Creator, Friends and Minecraft instructions with mixed loose bricks and two LEGO storage bricks; Minecraft not counted, so it's about worth the asking and a long drive.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Instructions and part-built vehicles: City, Creator 3-in-1, Friends, Minecraft and one small Star Wars set"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 90
    },
    "verdict": "Pass",
    "summary": "A boxed Minecraft set (not counted), loose bricks from City, Creator, Friends and Star Wars sets, and two yellow LEGO storage bricks plus a bin. Not our usual themes, and some Friends-colour pieces; fair at best.",
    "items": [
      {
        "what": "Mixed loose bricks (City, Creator, Friends), ~8 lb",
        "value": [
          25,
          40
        ],
        "note": "rough"
      },
      {
        "what": "Two LEGO 8-stud storage bricks",
        "value": [
          30,
          50
        ],
        "note": ""
      },
      {
        "what": "Minecraft set",
        "value": [
          0,
          0
        ],
        "note": "not counted (Minecraft)"
      }
    ]
  },
  {
    "id": "fb-1525317082427343",
    "added": "2026-12-03",
    "title": "Lego Star Wars clone troopers, 247 minifigures (new)",
    "url": "https://www.facebook.com/marketplace/item/1525317082427343/",
    "source": "Facebook Marketplace",
    "location": "New Haven, CT",
    "miles": 30,
    "listed": "Listed a day ago",
    "asking": 2100,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 127% of the estimated value. 247 new modern clone troopers (187th, 212th, 501st, 332nd, Phase 1) at about $8.50 each; these common battle-pack clones sell for about $5–8 each.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Piles of 187th, 212th, 501st and 332nd clone troopers"
      }
    ],
    "estimate": {
      "low": 1400,
      "high": 1900
    },
    "verdict": "Pass",
    "summary": "247 new clone trooper minifigures from recent battle packs: 78 187th troopers, 44 187th commanders, 39 Phase 2, 25 501st, 24 Phase 1, 20 212th, 12 332nd and 5 jet troopers. Common army-builder figures; at $2,100 (about $8.50 each) it's above what they sell for.",
    "items": [
      {
        "what": "247 modern clone troopers (sw1207, sw1206, sw1319, sw1094, sw1189, sw1235, sw1278, sw1093)",
        "value": [
          1400,
          1900
        ],
        "note": "about $5–8 each"
      }
    ]
  },
  {
    "id": "fb-5269868006572783",
    "added": "2026-12-03",
    "title": "LEGO Bionicle Bulk Lot Figures and Parts",
    "url": "https://www.facebook.com/marketplace/item/5269868006572783/",
    "source": "Facebook Marketplace",
    "location": "Orange, CT",
    "miles": 25,
    "listed": "Listed a day ago",
    "asking": 75,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 136% of the estimated value. 8–10 part-built Bionicle and Hero Factory figures, all missing pieces; worth about $40–70.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Part-built Bionicle and Hero Factory figures"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "Eight to ten incomplete Bionicle and Hero Factory figures (a blue Gali-style Toa, several 2008-era Toa and Hero Factory heroes) plus loose parts. Not a theme we collect, and overpriced at $75.",
    "items": [
      {
        "what": "8–10 incomplete Bionicle/Hero Factory figures and parts",
        "value": [
          40,
          70
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-1128582923556660",
    "added": "2026-12-03",
    "title": "Lego Star Wars Darth Revan minifigure (2014 promo)",
    "url": "https://www.facebook.com/marketplace/item/1128582923556660/",
    "source": "Facebook Marketplace",
    "location": "Litchfield, CT",
    "miles": 29,
    "listed": "Listed 2 hours ago",
    "asking": 280,
    "checked": "2026-12-03",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 181% of the estimated value. A single Darth Revan (sw0500, 2014 May the 4th promo); BrickLink used sales average about $150 over the last 6 months.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Darth Revan with cape and lightsaber"
      }
    ],
    "estimate": {
      "low": 130,
      "high": 180
    },
    "verdict": "Pass",
    "summary": "One Darth Revan minifigure (sw0500), looks genuine and in good shape. BrickLink used sales: 32 sold, average $149 (range $110–213). At $280 it's far above value.",
    "items": [
      {
        "what": "sw0500 Darth Revan",
        "value": [
          130,
          180
        ],
        "note": "BrickLink used avg $149"
      }
    ]
  },
  {
    "id": "fb-1488664043242934",
    "added": "2026-12-01",
    "title": "LEGO Star Wars lot (60 minifigures + builds)",
    "url": "https://www.facebook.com/marketplace/item/1488664043242934/",
    "source": "Facebook Marketplace",
    "location": "Naugatuck, CT",
    "miles": 20,
    "listed": "Listed 10 hours ago",
    "asking": 275,
    "checked": "2026-12-01",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Just not interested.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot: 60 Star Wars minifigures, five part-built ships and a tub of broken-up builds"
      },
      {
        "src": "02.jpg",
        "caption": "Minifigure close-up: clones (501st and Phase 2), stormtroopers, three C-3POs, two R2-D2s, BB-8, Chewbacca, Yoda, Han, Luke, Rey, Finn and more"
      },
      {
        "src": "03.jpg",
        "caption": "The tub: a printed T-65 X-wing display plaque (from the UCS-style 75355 X-wing), long Technic beams and white/dark red ship parts"
      }
    ],
    "estimate": {
      "low": 290,
      "high": 430
    },
    "verdict": "Fair",
    "offer": 210,
    "summary": "60 Star Wars minifigures, mostly modern and fairly common (clones, stormtroopers, C-3POs, R2-D2s, Rey, Finn, Han, Luke, Yoda, Chewbacca), plus incomplete builds: a red/white Republic ship, a white X-wing-style fighter, a Slave I-style ship, an A-wing microfighter and a small TIE. The tub holds the printed plaque from the 75355 UCS X-wing and lots of big-ship parts, so part of that set may be in there, but the seller says most builds are missing pieces. The figures carry most of the value; at $275 it's about 76% of value, so a fair price rather than a steal. Worth an offer around $210, and ask whether the UCS X-wing is mostly there.",
    "items": [
      {
        "what": "60 Star Wars minifigures (mostly common modern)",
        "value": [
          200,
          270
        ],
        "note": "About $3.50–4.50 each on average; no obvious rare figures"
      },
      {
        "what": "Five incomplete builds (Republic ship, X-wing-style fighter, Slave I-style ship, A-wing and TIE microfighters)",
        "value": [
          40,
          70
        ],
        "note": "Seller says most are missing pieces"
      },
      {
        "what": "Tub of Star Wars parts, including the 75355 UCS X-wing plaque",
        "value": [
          50,
          90
        ],
        "note": "Could be worth more if much of the UCS X-wing is there; can't tell from photos"
      }
    ]
  },
  {
    "id": "fb-3662671487231812",
    "added": "2026-12-01",
    "title": "Legos (2 new sets: Creator Exotic Peacock + Disney 101 Dalmatians)",
    "url": "https://www.facebook.com/marketplace/item/3662671487231812/",
    "source": "Facebook Marketplace",
    "location": "Monroe, CT",
    "miles": 10,
    "listed": "Listed recently",
    "asking": 40,
    "checked": "2026-12-01",
    "status": "Passed",
    "statusChanged": "2026-12-15",
    "passedBy": "Alex",
    "passReason": "Not interested in these sets.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "31157 Exotic Peacock and 43271 Lucky & Penny 101 Dalmatians Puppies, both new in box"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 55
    },
    "verdict": "Fair",
    "summary": "Two current sets, new in box: 31157 Creator 3-in-1 Exotic Peacock and 43271 Disney Lucky & Penny Puppies, about $60 together at retail. $40 is about 84% of what they'd fetch, and the seller says make an offer. Not our usual theme, low resale; only worth it as gifts.",
    "items": [
      {
        "what": "31157 Exotic Peacock (new)",
        "value": [
          22,
          30
        ],
        "note": "Current set"
      },
      {
        "what": "43271 Lucky & Penny 101 Dalmatians Puppies (new)",
        "value": [
          18,
          25
        ],
        "note": "Current set; Disney, low resale"
      }
    ]
  },
  {
    "id": "fb-1174710121664285",
    "added": "2026-12-01",
    "title": "LEGO Minifigures (DC exclusives, priced individually)",
    "url": "https://www.facebook.com/marketplace/item/1174710121664285/",
    "source": "Facebook Marketplace",
    "location": "Cheshire, CT",
    "miles": 30,
    "listed": "Listed 21 hours ago",
    "asking": 1060,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 113% of the estimated value. Seven figures priced one by one (the $123 headline isn't the real price): Nightwing $430, Superboy $210, John Stewart $135, Reverse Flash $100, hot tub stormtrooper $90, Lobo $70 and a cracked Two-Face $25, all at or above going rates.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Superboy, Nightwing, Reverse Flash, Lobo, Two-Face (cracked torso), John Stewart and the hot tub stormtrooper"
      }
    ],
    "estimate": {
      "low": 800,
      "high": 1080
    },
    "verdict": "Pass",
    "summary": "Collector DC exclusives (Comic-Con style Nightwing, Superboy and John Stewart, plus Reverse Flash and Lobo) and a hot tub stormtrooper, each priced separately at full collector prices adding up to about $1,060. Nothing here is below market.",
    "items": [
      {
        "what": "Nightwing (exclusive)",
        "value": [
          330,
          430
        ],
        "note": "probably the 2012 Comic-Con figure"
      },
      {
        "what": "Superboy",
        "value": [
          150,
          210
        ]
      },
      {
        "what": "John Stewart Green Lantern",
        "value": [
          100,
          135
        ]
      },
      {
        "what": "Reverse Flash",
        "value": [
          70,
          100
        ]
      },
      {
        "what": "Lobo",
        "value": [
          55,
          75
        ]
      },
      {
        "what": "Hot tub stormtrooper",
        "value": [
          15,
          30
        ],
        "note": "Asking $90 is well above"
      },
      {
        "what": "Two-Face (bad torso crack)",
        "value": [
          5,
          10
        ]
      }
    ]
  },
  {
    "id": "fb-1178018444729094",
    "added": "2026-12-01",
    "title": "Legos - Assorted Building Blocks and Craft Supplies",
    "url": "https://www.facebook.com/marketplace/item/1178018444729094/",
    "source": "Facebook Marketplace",
    "location": "Weston, CT",
    "miles": 22,
    "listed": "Listed 22 hours ago",
    "asking": 150,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 158% of the estimated value. Mixed bulk with lots of Friends-colour pieces and non-LEGO craft supplies mixed in, no sets or minifigs shown.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bin: lots of Friends-colour pieces (lavender, light aqua, pink), a Friends car, plus markers and a toy calculator"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 120
    },
    "verdict": "Pass",
    "summary": "A green bin and basket of mixed modern LEGO, maybe 15–25 lb, with lots of Friends-colour pieces, a bag of flower stems (probably from a Botanical set) and some sorted parts, mixed with non-LEGO craft supplies. Photos are small and blurry. At $150 it's well above bulk value for a Friends-heavy lot.",
    "items": [
      {
        "what": "Mixed bulk, lots of Friends-colour pieces (~15–25 lb)",
        "value": [
          50,
          85
        ],
        "note": "Low rate for Friends colours"
      },
      {
        "what": "Bag of flower stems and blooms",
        "value": [
          15,
          30
        ],
        "note": "probably from a Botanical set; incomplete?"
      }
    ]
  },
  {
    "id": "fb-1462487775420939",
    "added": "2026-12-01",
    "title": "Lot of two LEGO Star Wars minifigures: Even Piell (sw0392)",
    "url": "https://www.facebook.com/marketplace/item/1462487775420939/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed recently",
    "asking": 50,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 143% of the estimated value. Two copies of the same Clone Wars Jedi figure, which sell for about $15–20 each.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Two Even Piell minifigures with lightsabers"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 40
    },
    "verdict": "Pass",
    "summary": "Two Even Piell minifigures (sw0392, from 7931 T-6 Jedi Shuttle). Nice figures, but $50 (marked down from $60) is above what two copies sell for.",
    "items": [
      {
        "what": "Even Piell sw0392 x2",
        "value": [
          30,
          40
        ]
      }
    ]
  },
  {
    "id": "fb-1080155455081259",
    "added": "2026-12-01",
    "title": "LEGO Star Wars 75051 Jedi Scout Fighter, complete with box and instructions",
    "url": "https://www.facebook.com/marketplace/item/1080155455081259/",
    "source": "Facebook Marketplace",
    "location": "Litchfield, CT",
    "miles": 28,
    "listed": "Listed 20 hours ago",
    "asking": 125,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 116% of the estimated value. BrickLink used sales average about $95 for 75051, and $125 is at the top of the range even with the box.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75051 Jedi Scout Fighter built, with its four minifigures"
      }
    ],
    "estimate": {
      "low": 90,
      "high": 125
    },
    "verdict": "Pass",
    "summary": "75051 Jedi Scout Fighter (2014, Yoda Chronicles), said to be 100% complete with all four minifigures, the instructions and a bent box. BrickLink used sales over the last 6 months average about $95, so $125 is full price.",
    "items": [
      {
        "what": "75051 Jedi Scout Fighter (complete, with box and instructions)",
        "value": [
          90,
          125
        ],
        "note": "BrickLink 6-month used average $95"
      }
    ]
  },
  {
    "id": "fb-1843006977033383",
    "added": "2026-12-01",
    "title": "LEGO Collection (Harry Potter, Ninjago, Star Wars, Ideas sets) + $700 in LEGO gift cards",
    "url": "https://www.facebook.com/marketplace/item/1843006977033383/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 10,
    "listed": "Listed 13 hours ago",
    "asking": 2000,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 93% of the estimated value. Sealed sets plus $700 of LEGO gift cards at face value; a collector/reseller price, and the gift cards can't be checked in advance.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The sealed sets: Home Alone, The X-Files, Hogwarts Clock Tower, Apollo 11 Lunar Lander, Indoraptor Rampage, Ninjago dragons and smaller sets"
      }
    ],
    "estimate": {
      "low": 1900,
      "high": 2400
    },
    "verdict": "Pass",
    "summary": "All sealed: 21330 Home Alone, Ideas The X-Files, 10266 Apollo 11 Lunar Lander, 75930 Indoraptor Rampage, 75948 Hogwarts Clock Tower, 70679 Ultra Dragon, a Ninjago Land Bounty, the Darksaber and several small Harry Potter and Ninjago sets, plus $700 in LEGO gift cards (reduced from $2,300). Roughly $1,200–1,700 in sealed sets plus the cards, so the price is near full value, and you'd want the gift-card balances checked before paying.",
    "items": [
      {
        "what": "Sealed sets (Home Alone, X-Files, Apollo Lander, Indoraptor, Clock Tower, Ninjago and small sets)",
        "value": [
          1200,
          1700
        ],
        "note": "Rough sealed resale; not looked up one by one"
      },
      {
        "what": "LEGO gift cards",
        "value": [
          700,
          700
        ],
        "note": "Face value, as stated by the seller"
      }
    ]
  },
  {
    "id": "fb-2405495080305274",
    "added": "2026-12-01",
    "title": "LEGO 10185 Green Grocer (previously built, complete, with box and instructions)",
    "url": "https://www.facebook.com/marketplace/item/2405495080305274/",
    "source": "Facebook Marketplace",
    "location": "Woodbridge, CT",
    "miles": 25,
    "listed": "Listed 13 hours ago",
    "asking": 900,
    "checked": "2026-12-01",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 120% of the estimated value. BrickLink used sales average about $705 for 10185 over the last 6 months.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10185 Green Grocer rebuilt by the seller to check it's complete"
      }
    ],
    "estimate": {
      "low": 650,
      "high": 850
    },
    "verdict": "Pass",
    "summary": "The 2008 Green Grocer modular, rebuilt by the seller to check it's complete, with all 4 minifigures, worn instructions and a folded box; now taken apart in 4 bags. BrickLink used sales average about $705 (range $525–1,075), so $900 is above going rate.",
    "items": [
      {
        "what": "10185 Green Grocer (used, complete, box and instructions)",
        "value": [
          650,
          850
        ],
        "note": "BrickLink 6-month used average $705"
      }
    ]
  },
  {
    "id": "fb-2144104293163700",
    "added": "2026-12-01",
    "title": "LEGOs (26 gallon bin)",
    "url": "https://www.facebook.com/marketplace/item/2144104293163700/",
    "source": "Facebook Marketplace",
    "location": "New Haven, CT",
    "miles": 30,
    "listed": "Listed 6 weeks ago",
    "asking": 150,
    "checked": "2026-12-01",
    "status": "Considering",
    "photos": [
      { "src": "01.jpg", "caption": "Top view: modern mixed bulk, a sand-blue gear ring, a Batman tile, Technic beams and sealed numbered set bags (bag 9)" },
      { "src": "02.jpg", "caption": "Closer look: big grey wedge plates, the ring assembly, red and blue vehicle parts and more sealed bags" },
      { "src": "03.jpg", "caption": "The whole bin from above" },
      { "src": "04.jpg", "caption": "Side view: the bin is filled nearly to the rim" },
      { "src": "05.jpg", "caption": "The seller's minifig photo: about 20 figures, mostly City workers and townspeople, a few Ninjago-style ones, plus a golden staff" }
    ],
    "estimate": { "low": 210, "high": 330 },
    "verdict": "Deal",
    "offer": 110,
    "summary": "A 26 gallon bin filled almost to the rim with modern mixed LEGO, roughly 45-60 lb. Some sealed numbered set bags (one is bag 9, in dark red, pink and olive), a Batman tile, a sand-blue gear ring from a larger build, yellow Technic beams, big grey wedge plates and a few Friends-colour bits. The seller also sent a photo of about 20 minifigures that come with it, mostly common City figures. With the figures it's worth about $210-330, so $150 is about 55% of value, which is a deal. It's been listed 6 weeks, so there's room to offer about $110-120.",
    "items": [
      { "what": "Mixed modern bulk, about 45-60 lb", "value": [150, 220], "note": "At about $3.50-4/lb, the same rate as the Sandy Hook tub" },
      { "what": "Sealed numbered set bags", "value": [20, 40], "note": "Part of an unbuilt set; which set is unknown" },
      { "what": "About 20 minifigures (seller photo)", "value": [40, 70], "note": "Mostly common City figures (construction and hi-vis workers, explorers, townspeople) at $1.50-4 each, plus 2-3 Ninjago-style ones. Some are missing hair or have mixed parts" }
    ]
  },
  {
    "id": "fb-1129906913192964",
    "added": "2026-11-30",
    "title": "Bulk LEGO Bricks and Pieces (one big tub)",
    "url": "https://www.facebook.com/marketplace/item/1129906913192964/",
    "source": "Facebook Marketplace",
    "location": "Sandy Hook, CT",
    "miles": 3,
    "listed": "Listed 19 hours ago",
    "asking": 75,
    "checked": "2026-11-30",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 110% of the estimated value. A half-full tub of mixed bulk (roughly 15–20 lb) with no sets, instructions or minifigs shown, so $75 is a little above the going bulk rate.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The tub: mixed bricks, tan and grey plates, a few vehicle parts and some Friends-colour pieces"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 80
    },
    "verdict": "Pass",
    "summary": "One 24 x 17 x 12 inch clear tub about half full of loose LEGO: plates, bricks, wheels, a cockpit and what look like bits of a grey Star Wars-style speeder, plus a few Friends-colour pieces (light aqua, lavender, magenta). No built sets, instructions or minifigs in the two photos. At $3–5 a pound that is about $55–80, so $75 is full price for unsorted bulk. Very close by, but not a deal.",
    "items": [
      {
        "what": "Loose mixed bulk, roughly 15–20 lb",
        "value": [
          55,
          80
        ],
        "note": "weight guessed from the tub size; some Friends colours"
      }
    ]
  },
  {
    "id": "fb-1462553872710315",
    "added": "2026-11-30",
    "title": "LEGO Harry Potter 76391 Hogwarts Icons Collectors' Edition (opened box, bags sealed)",
    "url": "https://www.facebook.com/marketplace/item/1462553872710315/",
    "source": "Facebook Marketplace",
    "location": "Trumbull, CT",
    "miles": 17,
    "listed": "Listed 17 hours ago",
    "asking": 190,
    "checked": "2026-11-30",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 86% of the estimated value. A fair price for a Harry Potter set we'd like, but not a deal: BrickLink used sales average about $192 and this is $190.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "76391 box, opened but seller says nothing inside has been touched"
      }
    ],
    "estimate": {
      "low": 190,
      "high": 250
    },
    "verdict": "Fair",
    "summary": "Hogwarts Icons Collectors' Edition (3,010 pieces, Hedwig on a stack of books, with the gold 20th-anniversary minifigs). The seller says the box is opened but the bags are untouched. BrickLink last 6 months: used about $192, new about $295. Since the bags are sealed it is worth a bit more than a used copy, so $190 is a fair price, about 80–90% of value. Harry Potter is a good theme; worth watching in case the price drops to $150 or so.",
    "items": [
      {
        "what": "76391 Hogwarts Icons Collectors' Edition (unbuilt, bags sealed per seller)",
        "value": [
          190,
          250
        ],
        "note": "BrickLink used avg $192, new avg $295"
      }
    ]
  },
  {
    "id": "fb-1150601007553612",
    "added": "2026-11-30",
    "title": "LEGO Ideas 21348 Dungeons & Dragons: Red Dragon's Tale + complete D&D minifig series (all sealed)",
    "url": "https://www.facebook.com/marketplace/item/1150601007553612/",
    "source": "Facebook Marketplace",
    "location": "Newtown, CT",
    "miles": 1,
    "listed": "Listed 19 hours ago",
    "asking": 625,
    "checked": "2026-11-30",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 152% of the estimated value. Sealed 21348 sells for about $340 on BrickLink and the 12 D&D minifigures add about $60–80, so $625 is far above value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 21348 box and 12 sealed D&D minifigure packs"
      }
    ],
    "estimate": {
      "low": 390,
      "high": 430
    },
    "verdict": "Pass",
    "summary": "A sealed 21348 Dungeons & Dragons: Red Dragon's Tale plus all 12 sealed packs of the D&D Collectible Minifigures series, pickup in Newtown. BrickLink last 6 months: 21348 about $342 new and $340 used; the full minifig series about $60–80. Everything together is worth about $400–420, so $625 is roughly 1.5 times value.",
    "items": [
      {
        "what": "21348 Dungeons & Dragons: Red Dragon's Tale (sealed)",
        "value": [
          330,
          350
        ],
        "note": "BrickLink new avg $342"
      },
      {
        "what": "71047 D&D Collectible Minifigures, complete set of 12 (sealed)",
        "value": [
          60,
          80
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "eb-128223495445",
    "added": "2026-11-30",
    "title": "Vintage 1970s LEGO 190 Basic Building Set box with 800–875 mixed pieces",
    "url": "https://www.ebay.com/itm/128223495445",
    "source": "eBay (local pickup)",
    "location": "Brewster, NY",
    "miles": 22,
    "listed": "Auction ends Wed Dec 9, 7:26 AM; opening bid $50, no bids yet",
    "asking": 50,
    "checked": "2026-11-30",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 91% of the estimated value. The opening bid is already about what the old basic bricks and tatty box are worth, and vintage basic bricks aren't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Box 190 open: three trays of 1970s basic bricks, a green baseplate and a few early figures"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "A 1970s LEGO 190 Basic Building Set box (taped and torn) holding about 800–875 mixed classic bricks, a green baseplate, windows, wheels and a couple of early figures, plus an accessory booklet and instructions for set 585. Nice nostalgia but mostly plain basic bricks, about 4–5 lb. Worth roughly $40–70 with the box and booklets, and the auction opens at $50.",
    "items": [
      {
        "what": "About 850 vintage basic bricks, baseplate, a few early figures",
        "value": [
          30,
          50
        ],
        "note": "weight guessed"
      },
      {
        "what": "Set 190 box (worn, taped) and 585 instructions",
        "value": [
          10,
          20
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "eb-276831891537",
    "added": "2026-11-30",
    "title": "LEGO Star Wars 75001 Republic Troopers vs. Sith Troopers + 30058 STAP polybag (both sealed)",
    "url": "https://www.ebay.com/itm/276831891537",
    "source": "eBay (local pickup)",
    "location": "New Milford, CT",
    "miles": 14,
    "listed": "Buy It Now $70 (photos look about a year old; probably relisted)",
    "asking": 70,
    "checked": "2026-11-30",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 122% of the estimated value. Sealed 75001 sells for about $58 on BrickLink (used about $25), and the box is crushed.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 75001 (box crushed at the corner) and the 30058 STAP polybag"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "A sealed 2013 Old Republic battle pack (75001: two Republic Troopers, two Sith Troopers and a speeder) with a crushed box, plus a sealed 30058 STAP polybag. BrickLink last 6 months: 75001 about $58 new and $25 used; the polybag about $8–12. Good Star Wars figures, but $70 is above what the pair sells for.",
    "items": [
      {
        "what": "75001 Republic Troopers vs. Sith Troopers (sealed, crushed box)",
        "value": [
          40,
          58
        ],
        "note": "BrickLink new avg $58, used $25"
      },
      {
        "what": "30058 STAP polybag (sealed)",
        "value": [
          5,
          12
        ],
        "note": "probably"
      }
    ]
  },
  {
    "id": "fb-1850163152866299",
    "added": "2026-11-29",
    "title": "Lego table and bin of legos",
    "url": "https://www.facebook.com/marketplace/item/1850163152866299/",
    "source": "Facebook Marketplace",
    "location": "Waterbury, CT",
    "miles": 20,
    "listed": "Listed 22 hours ago",
    "asking": 30,
    "checked": "2026-11-29",
    "status": "Passed",
    "passedBy": "Alex",
    "statusChanged": "2026-11-29",
    "passReason": "Alex passed. Cheap ($30) but mostly a kids' LEGO table, a small bin of City-style bulk with some DUPLO mixed in, and a few partly built cars. Nothing we're after.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Folding wooden LEGO table with baseplates and partly built City / Speed Champions cars"
      },
      {
        "src": "02.jpg",
        "caption": "The bin: mixed City-style pieces, wheels and a few DUPLO bricks"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 65
    },
    "verdict": "Deal",
    "offer": 25,
    "summary": "A foldable wooden LEGO table (baseplates on top) plus a medium bin of mixed pieces and a few partly built cars, probably Speed Champions and City. Not our usual theme, low resale: no Star Wars, Ninjago or Castle in sight, and some DUPLO is mixed in. Still, the table alone is worth $20–30, so $30 for everything is about half its value. Small, cheap pickup if you want a building table.",
    "items": [
      {
        "what": "Folding wooden LEGO table with baseplates",
        "value": [
          20,
          30
        ],
        "note": "probably"
      },
      {
        "what": "4–5 partly built cars (Speed Champions / City)",
        "value": [
          10,
          20
        ],
        "note": "can't tell if complete"
      },
      {
        "what": "Bin of mixed bulk, roughly 4–5 lb",
        "value": [
          10,
          15
        ],
        "note": "some DUPLO mixed in"
      }
    ]
  },
  {
    "id": "fb-2320351148786030",
    "added": "2026-11-29",
    "title": "Ninjago dragons rising legos (71854 Cole's Mission Mech, sealed)",
    "url": "https://www.facebook.com/marketplace/item/2320351148786030/",
    "source": "Facebook Marketplace",
    "location": "Norwalk, CT",
    "miles": 25,
    "listed": "Listed 21 hours ago",
    "asking": 30,
    "checked": "2026-11-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. One small sealed Ninjago set (retail $40); $30 is a normal store-sale price, not a deal, for a 25-mile drive.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "71854 Cole's Mission Mech, sealed"
      }
    ],
    "estimate": {
      "low": 22,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "A single sealed 71854 Cole's Mission Mech (Ninjago Dragons Rising, 364 pieces, Cole, Zane dragon form and an Acid monster). Retail is $39.99; built and used it's worth about $22–30. $30 is about what it goes for on sale in stores, so there's no real saving.",
    "items": [
      {
        "what": "71854 Cole's Mission Mech (sealed)",
        "value": [
          22,
          30
        ],
        "note": "used value; about $30–35 sealed"
      }
    ]
  },
  {
    "id": "fb-1151664724507716",
    "added": "2026-11-29",
    "title": "Bulk lego (9.7 lb, 2010s)",
    "url": "https://www.facebook.com/marketplace/item/1151664724507716/",
    "source": "Facebook Marketplace",
    "location": "Litchfield, CT",
    "miles": 27,
    "listed": "Listed 14 hours ago",
    "asking": 80,
    "checked": "2026-11-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 200% of the estimated value. Just under 10 lb of ordinary mixed bulk with no sets or minifigs shown; worth about $30–50.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The 9.7 lb tub: mixed bricks, plates, wheels and Technic beams"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 50
    },
    "verdict": "Pass",
    "summary": "9.7 pounds of mixed 2010s LEGO (the seller doesn't know the sets) in one tub plus a small bag. It's ordinary bulk: bricks, plates, wheels, some Technic beams and tracks, with no minifigs or recognizable builds. At $3–5/lb it's worth about $30–50, so $80 is far too much.",
    "items": [
      {
        "what": "About 9.7 lb mixed bulk",
        "value": [
          30,
          50
        ],
        "note": "$3–5/lb"
      }
    ]
  },
  {
    "id": "fb-1504451161626066",
    "added": "2026-11-29",
    "title": "Massive lego lot (4 bins + sealed Fortnite sets)",
    "url": "https://www.facebook.com/marketplace/item/1504451161626066/",
    "source": "Facebook Marketplace",
    "location": "Naugatuck, CT",
    "miles": 17,
    "listed": "Listed 18 hours ago",
    "asking": 1000,
    "checked": "2026-11-29",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 165% of the estimated value. Four bins of mostly broken-up sets plus three or four boxed sets add up to roughly $500–700, and the seller says 'no stupid offers'.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Four bins: broken-up Millennium Falcon, Y-wing, Stitch and Luxo builds, plus Jango Fett helmet and Luxo boxes"
      }
    ],
    "estimate": {
      "low": 490,
      "high": 725
    },
    "verdict": "Pass",
    "summary": "Four big bins of mostly broken-up sets (a Millennium Falcon, probably 75257, a Y-wing, a red Ninjago dragon, Disney Stitch and Luxo Jr.) plus boxed 77072 Peely Bone, 77073 Battle Bus and 75409 Jango Fett helmet, which look sealed. Some of it is Minecraft (not counted). Taken together it's worth about $500–700 used, so $1,000 is well over value. It would only make sense well under $500.",
    "items": [
      {
        "what": "77072 Fortnite Peely Bone (box, looks sealed)",
        "value": [
          80,
          100
        ],
        "note": "probably sealed"
      },
      {
        "what": "77073 Fortnite Battle Bus (box, looks sealed)",
        "value": [
          80,
          100
        ],
        "note": "probably sealed"
      },
      {
        "what": "75409 Jango Fett helmet (box)",
        "value": [
          55,
          70
        ],
        "note": "can't tell if sealed"
      },
      {
        "what": "43263 Luxo Jr. (box + built lamp in bin)",
        "value": [
          20,
          30
        ],
        "note": "probably"
      },
      {
        "what": "Millennium Falcon, probably 75257 (broken up)",
        "value": [
          50,
          80
        ],
        "note": "completeness unknown"
      },
      {
        "what": "Y-wing and other Star Wars ships (broken up)",
        "value": [
          30,
          60
        ],
        "note": "can't tell"
      },
      {
        "what": "43249 Stitch (built, in bin)",
        "value": [
          25,
          35
        ],
        "note": "probably"
      },
      {
        "what": "Bulk, about 50–70 lb (minus Minecraft)",
        "value": [
          150,
          250
        ],
        "note": "$3–4/lb"
      }
    ]
  },
  {
    "id": "eb-397014820327",
    "added": "2026-11-28",
    "title": "Massive LEGO lot: built adult sets (Fender, Grogu, Razor Crest, BrickHeadz...)",
    "url": "https://www.ebay.com/itm/397014820327",
    "source": "eBay (local pickup)",
    "location": "Woodbury, CT",
    "miles": 14,
    "listed": "Buy It Now $275 (listing date not shown; probably not brand new)",
    "asking": 275,
    "checked": "2026-11-28",
    "status": "Passed",
    "passedBy": "Alex",
    "passReason": "Seller is holding out for decent prices (listing unchanged since Jan 2026, several sets already sold elsewhere) and the lot doesn't have sets Alex really wants.",
    "statusChanged": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Steamboat Willie, Winnie the Pooh, Fender Stratocaster, Medieval Blacksmith and Grogu's plaque (Pooh, Blacksmith and Steamboat Willie already sold)"
      },
      {
        "src": "02.jpg",
        "caption": "The Child (Grogu), Central Perk, a birds build and the Pickup Truck (truck already sold)"
      },
      {
        "src": "03.jpg",
        "caption": "Razor Crest 75292 and the Tree House 21318 (Tree House already sold)"
      },
      {
        "src": "04.jpg",
        "caption": "BrickHeadz (Maleficent, R2-D2, Luke, Cruella...), Speed Champions and small Disney builds"
      }
    ],
    "estimate": {
      "low": 450,
      "high": 600
    },
    "verdict": "Unsure",
    "offer": 275,
    "summary": "Built adult sets, all with instructions but no boxes, from a seller 14 miles away. The description says the whole lot was 'around $500', but the Tree House, Medieval Blacksmith, Steamboat Willie, Winnie the Pooh and Pickup Truck have ALREADY SOLD, so the photos show more than is left. It isn't clear what the $275 Buy It Now covers. What looks left (Fender Stratocaster, Grogu, Razor Crest, Kylo Ren's shuttle 75256, a bagged Fiat 500, Central Perk, about 8 BrickHeadz and some Speed Champions) is worth roughly $450–600 used. If $275 really buys all of that it's a Deal, so it's worth asking the seller exactly what's included.",
    "items": [
      {
        "what": "21329 Fender Stratocaster (built)",
        "value": [
          90,
          110
        ],
        "note": "probably still available"
      },
      {
        "what": "75292 The Mandalorian's Razor Crest (built)",
        "value": [
          90,
          110
        ],
        "note": "probably still available"
      },
      {
        "what": "75256 Kylo Ren's Shuttle (with minifigs and instructions)",
        "value": [
          80,
          100
        ],
        "note": "in description, not pictured"
      },
      {
        "what": "75318 The Child / Grogu (built)",
        "value": [
          50,
          65
        ]
      },
      {
        "what": "10271 Fiat 500 (in bags)",
        "value": [
          50,
          65
        ],
        "note": "'yellow Fiat in plastic bags'"
      },
      {
        "what": "21319 Central Perk (built)",
        "value": [
          50,
          65
        ],
        "note": "probably; seen on the shelf"
      },
      {
        "what": "About 8 BrickHeadz plus 2–3 Speed Champions cars and small builds",
        "value": [
          60,
          100
        ],
        "note": "rough count"
      },
      {
        "what": "21318 Tree House, 21325 Medieval Blacksmith, 21317 Steamboat Willie, 21326 Winnie the Pooh, 10290 Pickup Truck",
        "value": [
          0,
          0
        ],
        "note": "already sold per the seller"
      }
    ]
  },
  {
    "id": "eb-397017525208",
    "added": "2026-11-28",
    "title": "5 sealed sets: 75325 N-1 Starfighter, 21340 Space Age, 10314 Dried Flowers, 40622, 76914",
    "url": "https://www.ebay.com/itm/397017525208",
    "source": "eBay (local pickup)",
    "location": "Woodbury, CT",
    "miles": 14,
    "listed": "Buy It Now $155 (listing date not shown)",
    "asking": 155,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "75325 The Mandalorian's N-1 Starfighter, sealed"
      }
    ],
    "estimate": {
      "low": 140,
      "high": 175
    },
    "verdict": "Fair",
    "summary": "Five sealed, retired sets from the same Woodbury seller as the big built lot: 75325 Mandalorian's N-1 Starfighter, 21340 Tales of the Space Age, 10314 Dried Flower Centerpiece, 40622 Disney 100 BrickHeadz and 76914 Ferrari 812 Speed Champions. Built and used they're worth about $140–175; sealed they'd resell for about $210–250. At $155 it's a fair price, not a deal.",
    "items": [
      {
        "what": "75325 The Mandalorian's N-1 Starfighter (sealed)",
        "value": [
          40,
          55
        ]
      },
      {
        "what": "21340 Tales of the Space Age (sealed)",
        "value": [
          35,
          45
        ]
      },
      {
        "what": "10314 Dried Flower Centerpiece (sealed)",
        "value": [
          30,
          40
        ]
      },
      {
        "what": "40622 Disney 100 BrickHeadz (sealed)",
        "value": [
          25,
          30
        ]
      },
      {
        "what": "76914 Ferrari 812 Competizione (sealed)",
        "value": [
          10,
          15
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "Alex",
    "statusChanged": "2026-11-28",
    "passReason": "Asking is about 98% of the estimated value. Five sealed retired sets worth about $140–175 used (more like $210–250 sealed); $155 is a fair price, not a deal."
  },
  {
    "id": "fb-2015859002382005",
    "added": "2026-11-28",
    "title": "LEGO 75951 Grindelwald's Escape + 75200 Ahch-To Island Training, sealed",
    "url": "https://www.facebook.com/marketplace/item/2015859002382005/",
    "source": "Facebook Marketplace",
    "location": "Bristol, CT",
    "miles": 30,
    "listed": "Listed a day ago",
    "asking": 70,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Both boxes, factory sealed"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 60
    },
    "verdict": "Pass",
    "summary": "Two small retired sets, both sealed: Fantastic Beasts 75951 Grindelwald's Escape and Star Wars 75200 Ahch-To Island Training. BrickLink sold them for about $19.50 and $37 sealed in the last 6 months (about $12 and $18.50 used), so even sealed they're worth about $57. $70 is above value.",
    "items": [
      {
        "what": "75951 Grindelwald's Escape (sealed)",
        "value": [
          17,
          22
        ],
        "note": "BrickLink new avg $19.55; used $12"
      },
      {
        "what": "75200 Ahch-To Island Training (sealed)",
        "value": [
          33,
          40
        ],
        "note": "BrickLink new avg $37.17; used $18.50"
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 127% of the estimated value. BrickLink sealed prices add up to about $57 ($31 used), so $70 is more than they're worth."
  },
  {
    "id": "fb-2593609957693584",
    "added": "2026-11-28",
    "title": "\"Huge LEGO collection\" bundle: one bin and four bags",
    "url": "https://www.facebook.com/marketplace/item/2593609957693584/",
    "source": "Facebook Marketplace",
    "location": "Weston, CT",
    "miles": 17,
    "listed": "Listing date not shown (cross-posted)",
    "asking": 60,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The whole lot: a small bin, some numbered set bags and loose bags"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 45
    },
    "verdict": "Pass",
    "summary": "Not really huge: one small bin plus four zip bags of mixed bricks (some numbered bags from a set), maybe 8–12 lb in all. Mostly normal City/Creator colours, no minifigs visible. Worth about $3–5 a pound, so $30–45.",
    "items": [
      {
        "what": "About 8–12 lb of mixed bricks",
        "value": [
          30,
          45
        ],
        "note": "estimated from photos"
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 160% of the estimated value. About 8–12 lb of loose bricks for $60, about 1.5 times what it's worth."
  },
  {
    "id": "eb-168587033397",
    "added": "2026-11-28",
    "title": "1 lb 8 oz of minifig weapons and accessories, organised",
    "url": "https://www.ebay.com/itm/168587033397",
    "source": "eBay (local pickup)",
    "location": "Prospect, CT",
    "miles": 22,
    "listed": "Buy It Now $174.99 or Best Offer (store listing)",
    "asking": 175,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sorted organiser of minifig weapons, helmets, hair and accessories"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 110
    },
    "verdict": "Pass",
    "summary": "A reseller's sorted organiser of minifig accessories: swords, guns, helmets, hair, chains, flames, spider webs and some castle shields. Useful but common; loose accessories sell for about $45–70 a pound. Asking $175 is about double.",
    "items": [
      {
        "what": "About 1.5 lb of minifig accessories",
        "value": [
          70,
          110
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 194% of the estimated value. Loose minifig accessories priced at about double their value; same seller has a second, similar tub (eb-158084236655)."
  },
  {
    "id": "eb-158084236655",
    "added": "2026-11-28",
    "title": "1 lb 7 oz of minifig weapons and accessories (loose tub)",
    "url": "https://www.ebay.com/itm/158084236655",
    "source": "eBay (local pickup)",
    "location": "Prospect, CT",
    "miles": 22,
    "listed": "Buy It Now $174.99 or Best Offer (store listing)",
    "asking": 175,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Loose tub of minifig accessories"
      }
    ],
    "estimate": {
      "low": 65,
      "high": 100
    },
    "verdict": "Pass",
    "summary": "Twin of eb-168587033397 from the same seller: a loose tub of minifig weapons, wings, hair and accessories, plus some odd bricks. About 1.5 lb, worth roughly $65–100.",
    "items": [
      {
        "what": "About 1.4 lb of loose minifig accessories",
        "value": [
          65,
          100
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 212% of the estimated value. Loose minifig accessories priced at about double their value."
  },
  {
    "id": "eb-267766065861",
    "added": "2026-11-28",
    "title": "8 lb bulk LEGO bricks, mixed colours",
    "url": "https://www.ebay.com/itm/267766065861",
    "source": "eBay (local pickup)",
    "location": "Naugatuck, CT",
    "miles": 20,
    "listed": "Buy It Now $34.99 or Best Offer",
    "asking": 35,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The bin: lots of Duplo bricks plus Bionicle and a few System pieces"
      }
    ],
    "estimate": {
      "low": 18,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "An 8 lb bin, but the photo shows mostly big Duplo bricks (including Duplo animal pieces) plus Bionicle parts and a few ordinary bricks. Duplo-heavy bulk resells poorly, so it's worth about $18–30.",
    "items": [
      {
        "what": "8 lb mixed, mostly Duplo with some Bionicle",
        "value": [
          18,
          30
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 146% of the estimated value. Mostly Duplo and Bionicle bulk; at $35 it's more than it's worth."
  },
  {
    "id": "eb-235932874273",
    "added": "2026-11-28",
    "title": "2 lb of LEGO wheels, rims and tyres",
    "url": "https://www.ebay.com/itm/235932874273",
    "source": "eBay (local pickup)",
    "location": "Ansonia, CT",
    "miles": 22,
    "listed": "Buy It Now $39.99 or Best Offer",
    "asking": 40,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Bowl of wheels and tyres"
      }
    ],
    "estimate": {
      "low": 20,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "A bowl of common car and truck wheels and tyres, about 2 lb. Handy for MOCs, but tyres are heavy and common; worth about $20–30.",
    "items": [
      {
        "what": "About 2 lb of wheels and tyres",
        "value": [
          20,
          30
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 160% of the estimated value. Common wheels and tyres at well above their value."
  },
  {
    "id": "eb-137919164574",
    "added": "2026-11-28",
    "title": "24 LEGO and LEGO-inspired minifigures with accessories",
    "url": "https://www.ebay.com/itm/137919164574",
    "source": "eBay (local pickup)",
    "location": "Oxford, CT",
    "miles": 13,
    "listed": "Buy It Now $37.49 or Best Offer",
    "asking": 37,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All 24 figures, two baby dinosaurs and a few accessories"
      }
    ],
    "estimate": {
      "low": 18,
      "high": 30
    },
    "verdict": "Pass",
    "summary": "24 figures, but the title says 'LEGO inspired' and many are clearly knockoffs (chrome Thor, Buzz Lightyear, the soldier figures). Maybe 8–10 are real LEGO City and town figures, plus two real Jurassic World baby dinosaurs. Worth about $18–30.",
    "items": [
      {
        "what": "8–10 real LEGO figures (City, construction)",
        "value": [
          10,
          20
        ],
        "note": "can't tell exactly from the photo"
      },
      {
        "what": "2 Jurassic World baby dinosaurs (ankylosaurus, triceratops)",
        "value": [
          8,
          12
        ]
      },
      {
        "what": "About 14 knockoff figures",
        "value": [
          0,
          0
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 154% of the estimated value. Many of the figures are knockoffs; the real LEGO is worth less than the asking price."
  },
  {
    "id": "eb-137753821794",
    "added": "2026-11-28",
    "title": "10 LEGO Harry Potter instruction booklets (76422, 75955, 75957...)",
    "url": "https://www.ebay.com/itm/137753821794",
    "source": "eBay (local pickup)",
    "location": "Newtown, CT",
    "miles": 2,
    "listed": "Buy It Now $24.49 or Best Offer",
    "asking": 24,
    "checked": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The booklets: Diagon Alley Weasleys', Hogwarts Express, Knight Bus, Privet Drive, Shrieking Shack and more"
      }
    ],
    "estimate": {
      "low": 22,
      "high": 32
    },
    "verdict": "Fair",
    "summary": "Ten Harry Potter instruction booklets only (no bricks), in Newtown: 76422 Weasleys' Wizard Wheezes, 75955 Hogwarts Express, 75957 Knight Bus, 75968 Privet Drive, a Shrieking Shack and several Hogwarts Moments. Only useful if we're rebuilding those sets; booklets sell for about $2–5 each.",
    "items": [
      {
        "what": "10 Harry Potter instruction booklets",
        "value": [
          22,
          32
        ]
      }
    ],
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 89% of the estimated value. Instruction booklets only, priced about at their value; only worth it if we need one of these manuals."
  },
  {
    "id": "eb-327472960934",
    "added": "2026-11-27",
    "title": "Bionicle Phantoka (2008) lot of 12",
    "url": "https://www.ebay.com/itm/327472960934",
    "source": "eBay (local pickup)",
    "location": "Sandy Hook, CT",
    "miles": 2,
    "listed": "Auction ends Mon Nov 30, 6:48 PM; opening bid $170, no bids yet",
    "asking": 170,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 110% of the estimated value. The opening bid alone is above what these used Bionicle sets are worth, and Bionicle isn't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Toa Pohatu, Kopaka and Lewa Phantoka with canisters, plus three Av-Matoran"
      }
    ],
    "estimate": {
      "low": 120,
      "high": 190
    },
    "verdict": "Pass",
    "offer": 130,
    "summary": "Twelve 2008 Bionicle Phantoka sets, built, with some canisters and booklets: the three Toa (Pohatu, Kopaka, Lewa), the three Makuta (Antroz, Vamprah, Chirox) and six small Matoran. It's less than a mile away, but the auction opens at $170, which is already above what they're worth used (about $15–25 per big canister set, $5–10 per small one). If no one bids, it would be worth no more than about $130.",
    "items": [
      {
        "what": "3 Toa Phantoka canister sets (8685–8687)",
        "value": [
          45,
          70
        ],
        "note": "built, with canisters"
      },
      {
        "what": "3 Makuta Phantoka canister sets (8691–8693)",
        "value": [
          45,
          70
        ],
        "note": "built, with canisters"
      },
      {
        "what": "6 small Matoran sets",
        "value": [
          30,
          50
        ],
        "note": "probably 8944–8949"
      }
    ]
  },
  {
    "id": "eb-800397491174",
    "added": "2026-11-27",
    "title": "11 organized LEGO bins + bases (Friends, Disney, Star Wars pieces)",
    "url": "https://www.ebay.com/itm/800397491174",
    "source": "eBay (local pickup)",
    "location": "Brookfield, CT",
    "miles": 9,
    "listed": "Buy It Now or best offer (listing last updated Oct 12)",
    "asking": 130,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 113% of the estimated value. Lots of Friends-colour pieces, and a good part of the value is the storage cases rather than the LEGO.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "A sorted case: lots of lavender, magenta and light aqua"
      }
    ],
    "estimate": {
      "low": 90,
      "high": 140
    },
    "verdict": "Pass",
    "summary": "Eleven HDX-style organizer cases (7 large, 2 medium, 2 small) of LEGO sorted by part type, plus a bin of 8+ large baseplates. Lots of Friends-colour pieces (lavender, magenta, pink, light aqua), which we value lower. Maybe 10–15 lb of LEGO; the cases are worth about as much as the parts. $130 is above what it's worth to us.",
    "items": [
      {
        "what": "Sorted loose LEGO, roughly 10–15 lb, Friends-colour heavy",
        "value": [
          35,
          60
        ],
        "note": "guess from photos"
      },
      {
        "what": "8+ large baseplates",
        "value": [
          15,
          25
        ],
        "note": ""
      },
      {
        "what": "11 organizer cases",
        "value": [
          40,
          55
        ],
        "note": "about $15–20 new each"
      }
    ]
  },
  {
    "id": "eb-840046394021",
    "added": "2026-11-27",
    "title": "Lot of 5 Ninjago sets, missing pieces",
    "url": "https://www.ebay.com/itm/840046394021",
    "source": "eBay (local pickup)",
    "location": "Woodbury, CT",
    "miles": 14,
    "listed": "Buy It Now",
    "asking": 60,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 115% of the estimated value. Small 2022 Ninjago sets in their boxes, but the seller says pieces are missing and only the boxes are shown, not the contents or minifigs.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The five boxes (71783, 71759, 71761, 71782, 71760)"
      }
    ],
    "estimate": {
      "low": 40,
      "high": 65
    },
    "verdict": "Pass",
    "summary": "Five small 2022 Ninjago sets in their boxes: 71783 Kai's Mech Rider EVO, 71759 Ninja Dragon Temple, 71761 Zane's Power Up Mech EVO, 71782 Cole's Earth Dragon EVO and 71760 Jay's Thunder Dragon EVO. The seller says each box has most of its contents but some pieces are missing, and the photos only show the boxes, so we can't check the minifigs. Complete, they'd be worth about $70–80 used together; incomplete, $40–65. Ninjago is a theme we like, but $60 is too much for unknown contents.",
    "items": [
      {
        "what": "71782 Cole's Earth Dragon EVO (incomplete)",
        "value": [
          12,
          18
        ],
        "note": ""
      },
      {
        "what": "71783 Kai's Mech Rider EVO (incomplete)",
        "value": [
          10,
          15
        ],
        "note": ""
      },
      {
        "what": "71759 Ninja Dragon Temple (incomplete)",
        "value": [
          8,
          14
        ],
        "note": ""
      },
      {
        "what": "71760 Jay's Thunder Dragon EVO (incomplete)",
        "value": [
          6,
          10
        ],
        "note": ""
      },
      {
        "what": "71761 Zane's Power Up Mech EVO (incomplete)",
        "value": [
          4,
          8
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "eb-335833957800",
    "added": "2026-11-27",
    "title": "Giant box of 13.5 lb assorted LEGO",
    "url": "https://www.ebay.com/itm/335833957800",
    "source": "eBay (local pickup)",
    "location": "Bethlehem, CT",
    "miles": 20,
    "listed": "Buy It Now or best offer",
    "asking": 99.95,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 174% of the estimated value. About $7.40 a pound for plain older bricks, about twice the going rate for bulk.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The box: older basic bricks and plates in primary colours"
      }
    ],
    "estimate": {
      "low": 45,
      "high": 70
    },
    "verdict": "Pass",
    "summary": "A 13.5 lb box of older, mostly basic LEGO (primary-colour bricks, plates, some old gray, baseplates, a few wheels) from a big reseller ('The Vault'). No minifigs or sets visible. Bulk like this is worth about $3.50–5 a pound, so $100 is about double.",
    "items": [
      {
        "what": "13.5 lb loose older LEGO",
        "value": [
          45,
          70
        ],
        "note": "$3.50–5/lb"
      }
    ]
  },
  {
    "id": "eb-128204721579",
    "added": "2026-11-27",
    "title": "Vintage LEGO set 190 box with about 850 mixed pieces",
    "url": "https://www.ebay.com/itm/128204721579",
    "source": "eBay (local pickup)",
    "location": "Brewster, NY",
    "miles": 22,
    "listed": "Auction ends Sun Nov 29, 6:57 AM; opening bid $50, no bids yet",
    "asking": 50,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 105% of the estimated value. A worn 1970s box filled with 800–875 mixed old pieces; the opening bid is already about what it's worth.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Set 190 box with its tray of mixed vintage bricks"
      }
    ],
    "estimate": {
      "low": 35,
      "high": 60
    },
    "verdict": "Pass",
    "offer": 35,
    "summary": "A 1970s LEGO set 190 box (creased and taped) filled with 800–875 mixed vintage pieces from different sets, plus an accessory manual and the creased manual for set 585. It's a nice nostalgic item, but the pieces are worth about $20–30 and the box and manuals maybe $15–30 to a collector. The auction opens at $50; it's only worth bidding up to about $35.",
    "items": [
      {
        "what": "800–875 mixed vintage pieces (about 4–5 lb)",
        "value": [
          20,
          30
        ],
        "note": ""
      },
      {
        "what": "Set 190 box (worn) and manuals for 585 and accessories",
        "value": [
          15,
          30
        ],
        "note": "collector value only"
      }
    ]
  },
  {
    "id": "eb-407063992949",
    "added": "2026-11-27",
    "title": "Mixed LEGO lot, pre-sorted bags, large yellow storage case",
    "url": "https://www.ebay.com/itm/407063992949",
    "source": "eBay (local pickup)",
    "location": "Northfield, CT",
    "miles": 25,
    "listed": "Buy It Now or best offer",
    "asking": 35,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 93% of the estimated value. A small amount of loose bricks; most of the value is the yellow storage brick.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "A few bags of colour-sorted bricks"
      }
    ],
    "estimate": {
      "low": 30,
      "high": 45
    },
    "verdict": "Fair",
    "summary": "A LEGO 8-stud yellow storage brick with a few zip bags of colour-sorted bricks, plus manuals for 10696 (Classic) and 43214 (Disney). Not inventoried and probably only 2–3 lb of LEGO. The storage brick is worth about $25–30 used, so $35 is about fair, not a deal.",
    "items": [
      {
        "what": "Large yellow 8-stud LEGO storage brick",
        "value": [
          20,
          30
        ],
        "note": ""
      },
      {
        "what": "2–3 lb of sorted loose bricks and two manuals",
        "value": [
          10,
          15
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "eb-206368239386",
    "added": "2026-11-27",
    "title": "Ninjago minifigures villain lot of 14",
    "url": "https://www.ebay.com/itm/206368239386",
    "source": "eBay (local pickup)",
    "location": "New Canaan, CT",
    "miles": 25,
    "listed": "Buy It Now or best offer",
    "asking": 94.99,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 112% of the estimated value. Recent Ninjago villains are common figures worth about $4–8 each.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The 14 villain minifigures"
      }
    ],
    "estimate": {
      "low": 70,
      "high": 100
    },
    "verdict": "Fair",
    "summary": "Fourteen recent Ninjago villain minifigures (the title says 13): Acid Monster, Loyalist Leader, Red Visor, Earth Monster, Spectral Draconian, two Vermillion warriors, two Anacondrai leaders, Soul Archer, Flintlocke, Nokt, a Draconian and Jordana. Ninjago is one of our themes, but these are mostly common figures from 2019–2024 sets worth about $4–8 each, so $95 is a bit over value. Could make sense at $60–65 if the seller takes offers.",
    "items": [
      {
        "what": "14 Ninjago villain minifigures",
        "value": [
          70,
          100
        ],
        "note": "about $4–8 each; can't price each one exactly"
      }
    ]
  },
  {
    "id": "eb-137872334069",
    "added": "2026-11-27",
    "title": "Harry Potter LEGO sets: 11 built sets + collectible minifigures",
    "url": "https://www.ebay.com/itm/137872334069",
    "source": "eBay (local pickup)",
    "location": "About 25 miles away (town not shown)",
    "miles": 25,
    "listed": "Buy It Now or best offer",
    "asking": 800,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 167% of the estimated value. Good Harry Potter sets with manuals and lots of collectible minifigures, but used they're worth about $420–540 together.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Manuals for the 10 built sets"
      }
    ],
    "estimate": {
      "low": 420,
      "high": 540
    },
    "verdict": "Pass",
    "summary": "Eleven 2018–2020 Harry Potter sets, built, with minifigures and manuals: 75954 Great Hall, 75955 Hogwarts Express, 75948 Clock Tower, 75953 Whomping Willow, 75968 4 Privet Drive, 75957 Knight Bus, 75956 Quidditch Match, 75946 Hungarian Horntail, 75945 Expecto Patronum, 75967 Forbidden Forest, plus an unbuilt 30628 Monster Book of Monsters. Also a large group of Harry Potter collectible minifigures (Series 1 and 2, maybe 30–40). Exactly our theme, but used prices for these sets are low (Great Hall about $54, Hogwarts Express $38 on BrickLink), so it's worth about $420–540. $800 is far too high; worth a look only if the seller would come down to about $400.",
    "items": [
      {
        "what": "75954 Hogwarts Great Hall (built)",
        "value": [
          50,
          60
        ],
        "note": "BrickLink used avg $54 (22 sales)"
      },
      {
        "what": "75948 Hogwarts Clock Tower (built)",
        "value": [
          40,
          50
        ],
        "note": "BrickLink used avg $44"
      },
      {
        "what": "75955 Hogwarts Express (built)",
        "value": [
          35,
          42
        ],
        "note": "BrickLink used avg $38"
      },
      {
        "what": "75953 Whomping Willow and 75968 4 Privet Drive (built)",
        "value": [
          55,
          65
        ],
        "note": "BrickLink used avg $31 and $29"
      },
      {
        "what": "75957 Knight Bus, 75956 Quidditch, 75946 Horntail, 75945 Expecto Patronum, 75967 Forbidden Forest (built)",
        "value": [
          75,
          95
        ],
        "note": "Knight Bus BrickLink used avg $19; others estimated"
      },
      {
        "what": "30628 Monster Book of Monsters (unbuilt, boxed)",
        "value": [
          35,
          45
        ],
        "note": "estimate"
      },
      {
        "what": "Harry Potter collectible minifigures (Series 1 and 2, roughly 30–40)",
        "value": [
          120,
          180
        ],
        "note": "count is a guess from the photos"
      }
    ]
  },
  {
    "id": "eb-235575152918",
    "added": "2026-11-27",
    "title": "Pink LEGO storage box, large, with LEGO",
    "url": "https://www.ebay.com/itm/235575152918",
    "source": "eBay (local pickup)",
    "location": "Norwalk, CT",
    "miles": 23,
    "listed": "Buy It Now or best offer",
    "asking": 70,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 112% of the estimated value. A small amount of loose LEGO with lots of Friends-colour pieces; the pink storage brick is most of the value.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Pink storage brick with loose LEGO, lots of Friends colours"
      }
    ],
    "estimate": {
      "low": 50,
      "high": 75
    },
    "verdict": "Pass",
    "summary": "A large pink 8-stud LEGO storage brick holding maybe 6–8 lb of loose LEGO, with three green baseplates. Lots of Friends-colour pieces (pink, magenta, lime, light aqua), which we value lower. The storage brick alone sells for about $25–35. $70 is above what it's worth to us.",
    "items": [
      {
        "what": "Pink 8-stud LEGO storage brick",
        "value": [
          25,
          35
        ],
        "note": ""
      },
      {
        "what": "6–8 lb loose LEGO, Friends-colour heavy",
        "value": [
          15,
          25
        ],
        "note": "guess from photos"
      },
      {
        "what": "Three green baseplates",
        "value": [
          10,
          15
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "fb-1151358924197052",
    "added": "2026-11-27",
    "title": "LEGO Minecraft The Red Barn 21187, sealed",
    "url": "https://www.facebook.com/marketplace/item/1151358924197052/",
    "source": "Facebook Marketplace",
    "location": "Brookfield, CT",
    "miles": 9,
    "listed": "Listed 2 days before we looked",
    "asking": 60,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "Alex",
    "passReason": "Minecraft isn't a theme Alex collects.",
    "statusChanged": "2026-11-27",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 21187 The Red Barn box"
      }
    ],
    "estimate": {
      "low": 90,
      "high": 110
    },
    "verdict": "Deal",
    "offer": 55,
    "summary": "Sealed Minecraft 21187 The Red Barn (799 pieces), retired in 2024. Sealed copies sold for about $102 on BrickLink in the last six months (BrickEconomy says $120), and the cheapest one for sale there now is $81. At $60 (down from $100, best offer) it's about 60% of value. Minecraft isn't one of our usual themes, but a sealed retired set like this is easy to resell or a good gift. Offer $55, or just pay $60.",
    "items": [
      {
        "what": "21187 The Red Barn (sealed)",
        "value": [
          90,
          110
        ],
        "note": "BrickLink new avg $102 (5 sales); BrickEconomy $120"
      }
    ]
  },
  {
    "id": "fb-1160829076812148",
    "added": "2026-11-27",
    "title": "Huge LEGO collection: 60-drawer storage + LEGO table (West Orange, NJ)",
    "url": "https://www.facebook.com/marketplace/item/1160829076812148/",
    "source": "Facebook Marketplace",
    "location": "West Orange, NJ",
    "miles": 75,
    "listed": "Listed in West Orange, NJ (date not shown)",
    "asking": 650,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 173% of the estimated value. Unsorted bulk plus storage carts, 75 miles away, and the display models on top aren't included.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Three rolling drawer carts; the display models on top are NOT included"
      }
    ],
    "estimate": {
      "low": 300,
      "high": 450
    },
    "verdict": "Pass",
    "summary": "A big unsorted collection (seller counted about 70 sets' worth, all broken up) in three rolling drawer carts, plus a building table with a pile of loose LEGO on it. The best things in the photos (the Chewbacca, dragon and mech displays) are not included. The loose LEGO looks like maybe 40–70 lb of mixed parts, worth about $4/lb, and the carts are worth about $40 each used. Facebook shows 'Message again', so Alex may have contacted this seller before. Too far and too expensive.",
    "items": [
      {
        "what": "Loose mixed LEGO, roughly 40–70 lb, unsorted",
        "value": [
          180,
          300
        ],
        "note": "guess from photos"
      },
      {
        "what": "Three rolling drawer carts (15/15/20 drawers)",
        "value": [
          90,
          120
        ],
        "note": "about $68 new each"
      },
      {
        "what": "Building table with gray baseplates",
        "value": [
          30,
          40
        ],
        "note": ""
      }
    ]
  },
  {
    "id": "cl-4jjnaZug98c21wRqnvbgnd",
    "added": "2026-11-27",
    "title": "LEGO Collection: 18 sealed sets from an ex-LEGO employee (priced individually, $2,400 for all)",
    "url": "https://www.craigslist.org/view/d/fairfield-lego-collection/4jjnaZug98c21wRqnvbgnd",
    "source": "Craigslist",
    "location": "Fairfield, CT",
    "miles": 22,
    "listed": "Posted 24 days before we looked",
    "asking": 2400,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 86% of the estimated value. Every set is sealed and priced at roughly 85–95% of market; the $25 in the title is just the cheapest item. Fine prices, but no real deals, and most aren't our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "The sealed boxes"
      }
    ],
    "estimate": {
      "low": 2600,
      "high": 2950
    },
    "verdict": "Fair",
    "summary": "A former LEGO employee is selling 18 sealed sets individually (the $25 in the title is just the cheapest item) or all of them for $2,400. Highlights: 10316 Rivendell $499 (still $499.99 at LEGO), 10278 Police Station $330 (sealed value about $375), 21330 Home Alone $285, 4002023 and 4002024 employee gifts, 76423 Hogwarts Express $120, two 10321 Corvettes. Each price is roughly 85–95% of market, so nothing is a real deal; the closest are the 10281 Bonsai Tree at $30 and the Harry Potter 40496 at $27.",
    "items": [
      {
        "what": "10316 Rivendell (sealed, plain shipping box)",
        "value": [
          450,
          500
        ],
        "note": "still sold by LEGO at $499.99; asking $499"
      },
      {
        "what": "10278 Police Station (sealed, box OK)",
        "value": [
          340,
          375
        ],
        "note": "BrickEconomy $375; asking $330"
      },
      {
        "what": "21330 Home Alone (sealed)",
        "value": [
          270,
          300
        ],
        "note": "retail $299.99; asking $285"
      },
      {
        "what": "4002023 Gingerbread House (employee gift, sealed)",
        "value": [
          200,
          222
        ],
        "note": "BrickEconomy $222; asking $190"
      },
      {
        "what": "10321 Corvette x2 (sealed)",
        "value": [
          360,
          400
        ],
        "note": "BrickEconomy $200 each; asking $185 and $200"
      },
      {
        "what": "4002024 Animals (employee gift, sealed)",
        "value": [
          140,
          152
        ],
        "note": "BrickEconomy $152; asking $150"
      },
      {
        "what": "21343 Viking Village, 21336 The Office, 21333 Starry Night (sealed)",
        "value": [
          440,
          490
        ],
        "note": "asking $145 each"
      },
      {
        "what": "76423 Hogwarts Express & Hogsmeade Station (sealed, dented)",
        "value": [
          115,
          130
        ],
        "note": "asking $120"
      },
      {
        "what": "76401, 76400, 40496 Harry Potter small sets (sealed)",
        "value": [
          110,
          130
        ],
        "note": "asking $58, $25, $27"
      },
      {
        "what": "60440 Delivery Truck, 2x 10281 Bonsai, 10311 Orchid (sealed)",
        "value": [
          180,
          230
        ],
        "note": "asking $85, $30, $38, $40"
      }
    ]
  },
  {
    "id": "cl-jzrSvqZPQzd7HTkwaMyWxP",
    "added": "2026-11-27",
    "title": "legos legos legos: 65 lb in two bins + bin of instruction books",
    "url": "https://www.craigslist.org/view/d/trumbull-legos-legos-legos/jzrSvqZPQzd7HTkwaMyWxP",
    "source": "Craigslist",
    "location": "Trumbull, CT",
    "miles": 14,
    "listed": "Posted 8 days before we looked",
    "asking": 200,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "Alex",
    "passReason": "Seller says there aren't many minifigures, and nothing recognizable shows in the photos.",
    "statusChanged": "2026-11-28",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Bin 1, 28 lb: mixed plates, bricks, slopes, some City pieces"
      },
      {
        "src": "02.jpg",
        "caption": "Bin 2, 37 lb: lots of black, gray and tan, big plates"
      },
      {
        "src": "03.jpg",
        "caption": "Bin 3: binders of instruction books, including Star Wars 75234"
      }
    ],
    "estimate": {
      "low": 250,
      "high": 375
    },
    "verdict": "Deal",
    "offer": 170,
    "summary": "Two bins of loose LEGO weighed at 28 lb and 37 lb (65 lb in all), plus a bin of instruction books in binders (a Star Wars 75234 AT-AP booklet is visible). The seller says off-brand pieces have been removed and it's clean. Mostly useful colours (black, gray, tan, white, green), not Friends-heavy, with only a few minifigs. At $200 for everything (about $3/lb, best offer) it's about 64% of value. Offer $170; the seller also sells the bins separately ($75 / $100 / $25).",
    "items": [
      {
        "what": "Bin 1, 28 lb loose LEGO",
        "value": [
          95,
          140
        ],
        "note": "$3.50–5/lb"
      },
      {
        "what": "Bin 2, 37 lb loose LEGO",
        "value": [
          125,
          185
        ],
        "note": "$3.50–5/lb"
      },
      {
        "what": "Bin of instruction books in binders",
        "value": [
          30,
          50
        ],
        "note": "can't see which sets beyond 75234"
      }
    ]
  },
  {
    "id": "cl-2sLDGQ5XTEzqcKsnLWEMCi",
    "added": "2026-11-27",
    "title": "LEGO Star Trek Enterprise (10356) with shuttle, new in box",
    "url": "https://www.craigslist.org/view/d/danbury-lego-star-trek-enterprise-with/2sLDGQ5XTEzqcKsnLWEMCi",
    "source": "Craigslist",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Posted 4 months before we looked, renewed a day ago",
    "asking": 485,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 133% of the estimated value. More than LEGO's own retail ($399.99) for a set that's still in stores, and Star Trek isn't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10356 box (photo from the same seller's other Enterprise listing; this one has no photos)"
      }
    ],
    "estimate": {
      "low": 320,
      "high": 410
    },
    "verdict": "Pass",
    "summary": "New-in-box 10356 U.S.S. Enterprise NCC-1701-D plus a shuttle (probably the gift-with-purchase shuttle set), no photos. The Enterprise is still sold by LEGO for $399.99 and new copies have sold for about $289 on BrickLink; the shuttle adds maybe $20–40. $485 is well over value.",
    "items": [
      {
        "what": "10356 U.S.S. Enterprise NCC-1701-D (sealed)",
        "value": [
          290,
          380
        ],
        "note": "retail $399.99; BrickLink new avg $289 (9 sales)"
      },
      {
        "what": "Shuttle (probably a gift-with-purchase set)",
        "value": [
          20,
          40
        ],
        "note": "not shown"
      }
    ]
  },
  {
    "id": "cl-3qhLUR5mdpa6PXsHa574vx",
    "added": "2026-11-27",
    "title": "LEGO Star Trek Enterprise (10356), brand new in box",
    "url": "https://www.craigslist.org/view/d/danbury-lego-star-trek-enterprise/3qhLUR5mdpa6PXsHa574vx",
    "source": "Craigslist",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Posted 4 months before we looked, renewed a day ago",
    "asking": 400,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 119% of the estimated value. Full retail for a set LEGO still sells, and Star Trek isn't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "10356 U.S.S. Enterprise NCC-1701-D box"
      }
    ],
    "estimate": {
      "low": 290,
      "high": 380
    },
    "verdict": "Pass",
    "summary": "Brand new in box 10356 U.S.S. Enterprise NCC-1701-D (3,600 pieces). LEGO still sells it for $399.99 and new copies have sold for about $289 on BrickLink, so $400 is full retail with no discount. Same seller as the $485 listing with a shuttle.",
    "items": [
      {
        "what": "10356 U.S.S. Enterprise NCC-1701-D (sealed)",
        "value": [
          290,
          380
        ],
        "note": "retail $399.99; BrickLink new avg $289 (9 sales)"
      }
    ]
  },
  {
    "id": "cl-8TpHy97Ki2v1HS6rxM2AEP",
    "added": "2026-11-27",
    "title": "LEGO VW T1 Camper Van 10220, sealed",
    "url": "https://www.craigslist.org/view/d/shelton-lego-vw-t1-camper-van/8TpHy97Ki2v1HS6rxM2AEP",
    "source": "Craigslist",
    "location": "Shelton, CT",
    "miles": 15,
    "listed": "Posted 6 months before we looked, renewed 2 days ago",
    "asking": 200,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 121% of the estimated value. Sealed 10220 sells for about $156 on BrickLink, so $200 is above market (the seller's price includes shipping).",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 10220 box"
      }
    ],
    "estimate": {
      "low": 150,
      "high": 180
    },
    "verdict": "Pass",
    "summary": "Sealed 10220 Volkswagen T1 Camper Van (2011, retired). Sealed copies have sold for about $156 on BrickLink in the last six months (35 sales; BrickEconomy says $175). $200, which the seller says includes shipping, is above market, and it's not one of our themes.",
    "items": [
      {
        "what": "10220 Volkswagen T1 Camper Van (sealed)",
        "value": [
          150,
          180
        ],
        "note": "BrickLink new avg $156 (35 sales); BrickEconomy $175"
      }
    ]
  },
  {
    "id": "fb-2224595054842399",
    "added": "2026-11-27",
    "title": "LEGO Star Wars UCS Razor Crest (75331), sealed",
    "url": "https://www.facebook.com/marketplace/item/2224595054842399/",
    "source": "Facebook Marketplace",
    "location": "Brookfield, CT",
    "miles": 9,
    "listed": "Listed about an hour before we looked",
    "asking": 650,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 93% of the estimated value. A sealed, retired UCS Razor Crest at roughly the going sealed price (BrickEconomy about $710), so there's no discount here.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 75331 box, still in its shipping carton"
      }
    ],
    "estimate": {
      "low": 650,
      "high": 750
    },
    "verdict": "Fair",
    "summary": "New, sealed UCS Razor Crest (75331, 6,187 pieces), retired in 2024. Sealed copies are valued at about $710 on BrickEconomy. $650 is a normal market price, not a deal, and it's a display piece rather than something worth opening at that price.",
    "items": [
      {
        "what": "75331 UCS The Razor Crest (sealed)",
        "value": [
          650,
          750
        ],
        "note": "BrickEconomy sealed value $710; retail was $599.99"
      }
    ]
  },
  {
    "id": "fb-1016006084877127",
    "added": "2026-11-27",
    "title": "Sealed Lord of the Rings 9473 Mines of Moria + 9471 Uruk-hai Army",
    "url": "https://www.facebook.com/marketplace/item/1016006084877127/",
    "source": "Facebook Marketplace",
    "location": "Danbury, CT",
    "miles": 11,
    "listed": "Listed 2 days before we looked",
    "asking": 950,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 106% of the estimated value. Two genuinely good retired LOTR sets, sealed, but $950 firm is above what they sell for sealed (about $600 + $330).",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 9473 The Mines of Moria box"
      }
    ],
    "estimate": {
      "low": 850,
      "high": 950
    },
    "verdict": "Pass",
    "summary": "Two sealed 2012 Lord of the Rings sets: 9473 The Mines of Moria and 9471 Uruk-hai Army. Both are retired and sought after; BrickEconomy values them sealed at about $596 and $330. The price is firm at $950 for both, which is at or above market, so there's no room for a deal.",
    "items": [
      {
        "what": "9473 The Mines of Moria (sealed)",
        "value": [
          560,
          620
        ],
        "note": "BrickEconomy sealed $596"
      },
      {
        "what": "9471 Uruk-hai Army (sealed)",
        "value": [
          290,
          330
        ],
        "note": "BrickEconomy sealed $330"
      }
    ]
  },
  {
    "id": "fb-2422511871616077",
    "added": "2026-11-27",
    "title": "Star Wars LEGO lot: 6 sealed sets + free Speed Champions F1",
    "url": "https://www.facebook.com/marketplace/item/2422511871616077/",
    "source": "Facebook Marketplace",
    "location": "Bristol, CT",
    "miles": 32,
    "listed": "Listed 2 days before we looked",
    "asking": 650,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 85% of the estimated value. All sealed, but four of the six are still in stores, so they sell for around or below retail; only the Jedi Scout Fighter (damaged box) and Onyx Cinder are retired.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "All seven boxes: Razor Crest, V-19, Dark Falcon, Onyx Cinder, Millennium Falcon, Jedi Scout Fighter, Audi F1"
      }
    ],
    "estimate": {
      "low": 700,
      "high": 830
    },
    "verdict": "Fair",
    "summary": "Six sealed Star Wars sets (75447 Razor Crest, 75389 Dark Falcon, 75426 Millennium Falcon, 75432 V-19 Torrent, 75374 Onyx Cinder, 75051 Jedi Scout Fighter with a damaged box) plus a free 77259 Audi F1 car. The seller's '$905 market' uses full retail; four of these are still sold in stores and go for less on the secondary market. Worth roughly $700–830 as sealed sets, so $650 is only about 15% off: fair, not a deal. Seller takes offers.",
    "items": [
      {
        "what": "75051 Jedi Scout Fighter (2014, sealed, damaged box)",
        "value": [
          180,
          220
        ],
        "note": "BrickLink new avg $219 (6 sales); box damage lowers it"
      },
      {
        "what": "75389 The Dark Falcon (sealed, retiring soon)",
        "value": [
          150,
          170
        ],
        "note": "retail $179.99"
      },
      {
        "what": "75447 The Razor Crest (2026, sealed)",
        "value": [
          120,
          140
        ],
        "note": "retail $149.99, still in stores"
      },
      {
        "what": "75374 The Onyx Cinder (sealed, retired)",
        "value": [
          100,
          120
        ],
        "note": "BrickLink new avg $108"
      },
      {
        "what": "75426 Millennium Falcon (SMART Play, sealed)",
        "value": [
          80,
          90
        ],
        "note": "retail $99.99, still in stores"
      },
      {
        "what": "75432 V-19 Torrent Starfighter (sealed)",
        "value": [
          50,
          60
        ],
        "note": "retail $64.99"
      },
      {
        "what": "77259 Audi Revolut F1 R26 (sealed, free)",
        "value": [
          20,
          25
        ],
        "note": "retail $27.99"
      }
    ]
  },
  {
    "id": "fb-3516760208503761",
    "added": "2026-11-27",
    "title": "Legos (bins of mixed, mostly taken-apart sets)",
    "url": "https://www.facebook.com/marketplace/item/3516760208503761/",
    "source": "Facebook Marketplace",
    "location": "Bristol, CT",
    "miles": 32,
    "listed": "Listed 4 days before we looked",
    "asking": 300,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 158% of the estimated value. Mostly loose, taken-apart sets with lots of Friends-colour pieces; $300 is well above what this kind of bulk is worth.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Three bins: bagged parts, a bag of about 40–50 minifigs, lots of pink, lavender and light aqua plates"
      }
    ],
    "estimate": {
      "low": 150,
      "high": 230
    },
    "verdict": "Pass",
    "summary": "Three or four bins of mixed, mostly taken-apart LEGO going in a garbage bag (bins not included). The seller mentions a Disney castle, a Frozen set, a tree house, Baby Yoda and Mandalorian, and lots of Friends sets and pets; the photos show lots of Friends-colour pieces (pink, lavender, light aqua) plus a bag of maybe 40–50 minifigures. Not our usual theme, low resale, and it would need hours of sorting. $300 is far over what it's worth.",
    "items": [
      {
        "what": "Loose mixed parts, roughly 25–35 lb, Friends-colour heavy",
        "value": [
          90,
          140
        ],
        "note": "guess from photos; Friends colours valued lower"
      },
      {
        "what": "Bag of about 40–50 minifigures (mostly City/Friends/Disney)",
        "value": [
          40,
          70
        ],
        "note": "can't identify individually"
      },
      {
        "what": "Star Wars Mandalorian/Grogu pieces",
        "value": [
          20,
          30
        ],
        "note": "mentioned, not clearly shown"
      }
    ]
  },
  {
    "id": "fb-1149231631189407",
    "added": "2026-11-27",
    "title": "Yoda 2002 LEGO set #7194 (UCS), built",
    "url": "https://www.facebook.com/marketplace/item/1149231631189407/",
    "source": "Facebook Marketplace",
    "location": "Ansonia, CT",
    "miles": 20,
    "listed": "Listed 3 days before we looked",
    "asking": 200,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 98% of the estimated value. Built UCS Yoda at the normal used price (BrickLink used avg about $207). Also, the description says 'door pickup in Deltona Florida', which doesn't match the Ansonia location.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Built 7194 Yoda"
      }
    ],
    "estimate": {
      "low": 180,
      "high": 230
    },
    "verdict": "Fair",
    "summary": "The 2002 UCS Yoda (7194), built and looking complete, with no box or instructions shown. Used ones have sold for about $207 on BrickLink in the last six months, so $200 is market price. Be careful: the listing says Ansonia, CT but the description says door pickup in Deltona, Florida.",
    "items": [
      {
        "what": "7194 UCS Yoda (built, no box shown)",
        "value": [
          180,
          230
        ],
        "note": "BrickLink used avg $207 (8 sales)"
      }
    ]
  },
  {
    "id": "fb-1674330497766731",
    "added": "2026-11-27",
    "title": "LEGO Wild West Limited Edition Gift Pack 6755 6712 6716 (vintage, used, incomplete)",
    "url": "https://www.facebook.com/marketplace/item/1674330497766731/",
    "source": "Facebook Marketplace",
    "location": "Wolcott, CT",
    "miles": 26,
    "listed": "Listed 3 days before we looked",
    "asking": 1200,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 706% of the estimated value. Used, partly incomplete 1996 Western sets are worth about $140–200 together, nowhere near $1,200.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Gift pack box, 6755 box and manuals, the covered wagon"
      }
    ],
    "estimate": {
      "low": 140,
      "high": 200
    },
    "verdict": "Pass",
    "summary": "A 1996 Wild West gift pack box with 6755 Sheriff's Lock-Up (seller says complete with manual), 6716 Covered Wagon (missing a few pieces) and only the box and manual for 6712. Used, 6755 sells for about $80 and 6716 about $49 on BrickLink. The seller is pricing it as if sealed ($1,200), which is several times what it's worth.",
    "items": [
      {
        "what": "6755 Sheriff's Lock-Up (used, complete, manual, box)",
        "value": [
          75,
          100
        ],
        "note": "BrickLink used avg $80 (19 sales)"
      },
      {
        "what": "6716 Covered Wagon (used, missing a few pieces)",
        "value": [
          35,
          50
        ],
        "note": "BrickLink used avg $49 (29 sales)"
      },
      {
        "what": "6712 box and manual only, plus the gift pack outer box",
        "value": [
          30,
          50
        ],
        "note": "collectors' value only"
      }
    ]
  },
  {
    "id": "fb-1453984126801667",
    "added": "2026-11-27",
    "title": "Family Reunion Celebration 80113, retired, factory sealed",
    "url": "https://www.facebook.com/marketplace/item/1453984126801667/",
    "source": "Facebook Marketplace",
    "location": "Pound Ridge, NY",
    "miles": 30,
    "listed": "Listed 2 days before we looked",
    "asking": 179,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 94% of the estimated value. Sealed retired 80113 at around the going sealed price, and Chinese New Year isn't one of our themes.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Sealed 80113 box"
      }
    ],
    "estimate": {
      "low": 170,
      "high": 210
    },
    "verdict": "Fair",
    "summary": "Sealed 80113 Family Reunion Celebration (Chinese Traditional Festivals, 1,823 pieces), retired. Sealed copies sell for about $180 on BrickLink (BrickEconomy says $218). $179 (reduced from $199) is a market price, and it's not our usual theme.",
    "items": [
      {
        "what": "80113 Family Reunion Celebration (sealed)",
        "value": [
          170,
          210
        ],
        "note": "BrickLink new avg $181 (11 sales); BrickEconomy $218"
      }
    ]
  },
  {
    "id": "fb-3052919625043692",
    "added": "2026-11-27",
    "title": "LEGO Harry Potter Hogwarts Chamber of Secrets 76389, sealed",
    "url": "https://www.facebook.com/marketplace/item/3052919625043692/",
    "source": "Facebook Marketplace",
    "location": "Bridgeport, CT",
    "miles": 20,
    "listed": "Listed 4 days before we looked",
    "asking": 100,
    "checked": "2026-11-27",
    "status": "Considering",
    "statusChanged": "2026-11-27",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "Front of the sealed 76389 box"
      },
      {
        "src": "02.jpg",
        "caption": "Back of the box, light shelf wear"
      }
    ],
    "estimate": {
      "low": 125,
      "high": 155
    },
    "verdict": "Fair",
    "offer": 85,
    "summary": "Sealed Hogwarts Chamber of Secrets (76389, 1,176 pieces, 11 minifigures including the gold 20th-anniversary Voldemort), retired. Sealed copies sell for about $131 on BrickLink (43 sales in six months); BrickEconomy says $160. At $100 it's about 70% of value: fair and close to a deal. A good Harry Potter set to build; worth offering $85.",
    "items": [
      {
        "what": "76389 Hogwarts Chamber of Secrets (sealed)",
        "value": [
          125,
          155
        ],
        "note": "BrickLink new avg $131 (43 sales); used avg $93"
      }
    ]
  },
  {
    "id": "fb-931748613239213",
    "added": "2026-11-27",
    "title": "LEGO Dinosaur, James Bond, Pokemon",
    "url": "https://www.facebook.com/marketplace/item/931748613239213/",
    "source": "Facebook Marketplace",
    "location": "Waterbury, CT",
    "miles": 22,
    "listed": "Listed 3 days before we looked",
    "asking": 65,
    "checked": "2026-11-27",
    "status": "Passed",
    "passedBy": "auto",
    "passReason": "Asking is about 96% of the estimated value. Two small built LEGO sets plus a Pokémon build that matches no LEGO Pokémon set (probably Mega), so $65 is about what it's worth.",
    "photos": [
      {
        "src": "01.jpg",
        "caption": "T. rex, Aston Martin DB5 and the Squirtle/Wartortle/Blastoise build"
      }
    ],
    "estimate": {
      "low": 55,
      "high": 80
    },
    "verdict": "Fair",
    "summary": "Built 31151 Terrifying T. rex (Creator 3-in-1), 76911 007 Aston Martin DB5 (Speed Champions) and a Squirtle/Wartortle/Blastoise build. LEGO doesn't make a Blastoise set like that, so it's probably Mega Pokémon, not LEGO. The two LEGO sets are worth about $50 used together; not our usual themes.",
    "items": [
      {
        "what": "31151 Terrifying T. rex (built)",
        "value": [
          30,
          40
        ],
        "note": "BrickLink used avg $33 (4 sales)"
      },
      {
        "what": "76911 007 Aston Martin DB5 (built)",
        "value": [
          15,
          20
        ],
        "note": "BrickLink used avg $18 (26 sales)"
      },
      {
        "what": "Squirtle/Wartortle/Blastoise build",
        "value": [
          10,
          20
        ],
        "note": "probably Mega, not LEGO"
      }
    ]
  },
  {
    id: "fb-1176325258141815",
    added: "2026-11-27",
    title: "Lego Friends",
    url: "https://www.facebook.com/marketplace/item/1176325258141815/",
    source: "Facebook Marketplace",
    location: "Milford, CT", miles: 23,
    listed: "Listed 2 hours ago",
    asking: 40,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "Alex",
    passReason: "A whole LEGO Friends collection (about 10–12 sets with booklets, ~22 mini-dolls, 4 horses) for $40, worth about $150–220 used. Cheap for what it is, but Friends isn't our theme and resells poorly, so we passed.",
    wasStatus: "New",
    photos: [
      { src: "01.jpg", caption: "Everything laid out: builds, about 22 mini-dolls, horses, and a bin of bags and booklets" },
      { src: "02.jpg", caption: "Instruction booklets (Andrea's Family House, Horse Training, Organic Café, Elsa's Jewelry Box and more)" }
    ],
    estimate: { low: 150, high: 220 },
    verdict: "Deal",
    offer: 40,
    summary: "A whole Lego Friends collection from one family: about 10–12 sets with all the booklets, roughly 22 mini-dolls, four horses and a bin of extra pieces. Some sets are built and some half taken apart, but the seller says the pieces were kept together. Even with some parts missing it's worth well over $100 used, so $40 is about a quarter of its value. Pay the asking price and pick up fast; it was listed two hours ago and won't last.",
    items: [
      { what: "41449 Andrea's Family House (3 booklets, partly built)", value: [35, 47], note: "BrickLink used avg $47" },
      { what: "41168 Elsa's Jewelry Box Creation (built, with Elsa)", value: [20, 28], note: "probably" },
      { what: "41444 Heartlake City Organic Café", value: [15, 22], note: "booklet seen, build probably in the bin" },
      { what: "41441 Horse Training and Trailer (built, with horse)", value: [12, 18], note: "probably" },
      { what: "Vet ambulance, rescue helicopter, horse stable, camper and small sets", value: [40, 60], note: "set numbers not all readable" },
      { what: "About 22 mini-dolls, 4 horses/foals, pets", value: [25, 45], note: "most belong to the sets above" }
    ]
  },
  {
    id: "fb-1921751735862942",
    added: "2026-11-27",
    title: "Lego Boost Creative Toolbox #17101",
    url: "https://www.facebook.com/marketplace/item/1921751735862942/",
    source: "Facebook Marketplace",
    location: "Westport, CT", miles: 24,
    listed: "Listed 2 hours ago",
    asking: 129,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Asking is about 147% of the estimated value. Complete used Boost Creative Toolbox with its box, sorted into numbered bags. LEGO retired the Boost app (it now runs through Powered Up), and used ones have been selling on BrickLink for about $88. At $129 it's above what it's worth used.",
    photos: [
      { src: "01.jpg", caption: "Box, booklet and the parts sorted into bags" }
    ],
    estimate: { low: 75, high: 100 },
    verdict: "Pass",
    summary: "Complete used Boost Creative Toolbox with its box, sorted into numbered bags. LEGO retired the Boost app (it now runs through Powered Up), and used ones have been selling on BrickLink for about $88. At $129 it's above what it's worth used.",
    items: [
      { what: "17101 Boost Creative Toolbox (complete, boxed)", value: [75, 100], note: "BrickLink used avg $88 (14 sales)" }
    ]
  },
  {
    id: "fb-2036447427048284",
    added: "2026-11-27",
    title: "LEGO Spider-Man Far From Home Molten Man Battle 76128",
    url: "https://www.facebook.com/marketplace/item/2036447427048284/",
    source: "Facebook Marketplace",
    location: "Bristol, CT", miles: 32,
    listed: "Listed 13 hours ago",
    asking: 20,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Asking is about 89% of the estimated value. The big Molten Man figure is built and looks complete, with the booklet. The set's minifigures (Spider-Man and Mysterio) aren't in any photo, and they're a good part of its value. Worth about $15 without them and $30 with them; price is firm, so only worth it if the minifigs are included.",
    photos: [
      { src: "01.jpg", caption: "Molten Man built, front and back" },
      { src: "02.jpg", caption: "Instruction booklet" }
    ],
    estimate: { low: 15, high: 30 },
    verdict: "Fair",
    summary: "The big Molten Man figure is built and looks complete, with the booklet. The set's minifigures (Spider-Man and Mysterio) aren't in any photo, and they're a good part of its value. Worth about $15 without them and $30 with them; price is firm, so only worth it if the minifigs are included.",
    items: [
      { what: "76128 Molten Man Battle (built, minifigs not shown)", value: [15, 30], note: "ask if the minifigs are included" }
    ]
  },
  {
    id: "fb-1366000582177152",
    added: "2026-11-27",
    title: "Mixed LEGO Bricks and Pieces",
    url: "https://www.facebook.com/marketplace/item/1366000582177152/",
    source: "Facebook Marketplace",
    location: "Trumbull, CT", miles: 16,
    listed: "Listed 18 hours ago",
    asking: 60,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Asking is about 150% of the estimated value. Two small bins of loose pieces, mostly gray, white and black, which looks like broken-up Star Wars ships. No minifigs or booklets. It's maybe 8–10 pounds, about $30–50 at bulk prices, so $60 is too much.",
    photos: [
      { src: "01.jpg", caption: "Both bins" }
    ],
    estimate: { low: 30, high: 50 },
    verdict: "Pass",
    summary: "Two small bins of loose pieces, mostly gray, white and black, which looks like broken-up Star Wars ships. No minifigs or booklets. It's maybe 8–10 pounds, about $30–50 at bulk prices, so $60 is too much.",
    items: [
      { what: "Loose bulk, about 8–10 lb (mostly gray/white, Star Wars-looking parts)", value: [30, 50], note: "weight is a guess from photos" }
    ]
  },
  {
    id: "fb-2999239850455751",
    added: "2026-11-27",
    title: "3 retired LEGO sets: Dobby, Bowser's Muscle Car, & Nutcracker, plus more!",
    url: "https://www.facebook.com/marketplace/item/2999239850455751/",
    source: "Facebook Marketplace",
    location: "Ships (+$14 shipping)",
    listed: "Listed recently",
    asking: 150,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Shipped, not local pickup. Asking is about 79% of the estimated value. Six sealed sets, and the biggest is the Grogu with Hover Pram (75403, $100 retail). The others are Dobby (76421), Bowser's Muscle Car (71431), the Toyota Supra Speed Champions car, the Turtle 3-in-1 (31377) and the Nutcracker (40640). Together they're about $200 at retail. $150 plus shipping is about 75% of that, which is a fair price, not a steal. Worth it at around $110.",
    photos: [
      { src: "01.jpg", caption: "All six sealed boxes" }
    ],
    estimate: { low: 170, high: 210 },
    verdict: "Fair",
    offer: 110,
    summary: "Six sealed sets, and the biggest is the Grogu with Hover Pram (75403, $100 retail). The others are Dobby (76421), Bowser's Muscle Car (71431), the Toyota Supra Speed Champions car, the Turtle 3-in-1 (31377) and the Nutcracker (40640). Together they're about $200 at retail. $150 plus shipping is about 75% of that, which is a fair price, not a steal. Worth it at around $110.",
    items: [
      { what: "75403 Grogu with Hover Pram (sealed)", value: [80, 100], note: "" },
      { what: "76421 Dobby the House-Elf (sealed, retired)", value: [30, 40], note: "" },
      { what: "71431 Bowser's Muscle Car (sealed, retired)", value: [22, 30], note: "" },
      { what: "Speed Champions Fast & Furious Toyota Supra (sealed)", value: [18, 25], note: "" },
      { what: "40640 Nutcracker + 31377 Turtle with a Water Lily (sealed)", value: [18, 25], note: "" }
    ]
  },
  {
    id: "fb-1826825091897109",
    added: "2026-11-27",
    title: "LEGO Monster Fighters 9468 Vampyre Castle - PARTIAL - Bags 4 5 6 7 Sealed + Box + Manual 2",
    url: "https://www.facebook.com/marketplace/item/1826825091897109/",
    source: "Facebook Marketplace",
    location: "Bristol, CT", miles: 32,
    listed: "Listed a day ago",
    asking: 60,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Asking is about 109% of the estimated value. Only half of the Vampyre Castle: sealed bags 4–7, the worn box and booklet 2. Bags 1–3, booklet 1 and all the minifigures are missing, and the minifigures are what make this set valuable. It won't build the castle, and finishing it would cost more than buying a used complete one. Pass unless you already have bags 1–3.",
    photos: [
      { src: "01.jpg", caption: "Box, sealed bags 4–7 and booklet 2" }
    ],
    estimate: { low: 40, high: 70 },
    verdict: "Pass",
    summary: "Only half of the Vampyre Castle: sealed bags 4–7, the worn box and booklet 2. Bags 1–3, booklet 1 and all the minifigures are missing, and the minifigures are what make this set valuable. It won't build the castle, and finishing it would cost more than buying a used complete one. Pass unless you already have bags 1–3.",
    items: [
      { what: "9468 Vampyre Castle bags 4–7 (sealed) + box + booklet 2", value: [40, 70], note: "parts value; no minifigs" }
    ]
  },
  {
    id: "fb-1783141066092548",
    added: "2026-11-27",
    title: "Bulk bin Legos",
    url: "https://www.facebook.com/marketplace/item/1783141066092548/",
    source: "Facebook Marketplace",
    location: "Watertown, CT", miles: 20,
    listed: "Listed 2 days ago",
    asking: 25,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "Alex",
    statusChanged: "2026-11-27",
    photos: [
      { src: "01.jpg", caption: "The bin" }
    ],
    estimate: { low: 20, high: 40 },
    verdict: "Fair",
    offer: 20,
    summary: "One tote of mixed loose pieces in lots of colors (some Friends-style pinks and teals). No minifigs, and the seller says a few non-LEGO bricks are mixed in. It looks like 6–10 pounds, so about $20–40 at bulk prices. It's cheap but not clearly a deal; worth $20 if you want extra pieces.",
    items: [
      { what: "Loose mixed bulk, about 6–10 lb", value: [20, 40], note: "can't see how deep it goes" }
    ]
  },
  {
    id: "fb-1583135616981823",
    added: "2026-11-27",
    title: "Lego Mech",
    url: "https://www.facebook.com/marketplace/item/1583135616981823/",
    source: "Facebook Marketplace",
    location: "Derby, CT", miles: 16,
    listed: "Listed 2 days ago",
    asking: 65,
    checked: "2026-11-27",
    status: "Passed",
    passedBy: "auto",
    passReason: "Asking is about 93% of the estimated value. This is Ninjago 71821 Cole's Titan Dragon Mech (1,055 pieces), built. It matches the box picture: black, white and copper with the gold blades. Used complete ones sell for about $93 on BrickLink, but the seller says the minifig is missing. At $65 it's a fair price; worth it at around $45.",
    photos: [
      { src: "01.jpg", caption: "The mech, built" }
    ],
    estimate: { low: 60, high: 80 },
    verdict: "Fair",
    offer: 45,
    summary: "This is Ninjago 71821 Cole's Titan Dragon Mech (1,055 pieces), built. It matches the box picture: black, white and copper with the gold blades. Used complete ones sell for about $93 on BrickLink, but the seller says the minifig is missing. At $65 it's a fair price; worth it at around $45.",
    items: [
      { what: "71821 Cole's Titan Dragon Mech (built, no minifig)", value: [60, 80], note: "BrickLink used avg $93 complete" }
    ]
  },
  {
    id: "fb-2581007512325511",
    added: "2026-11-26",
    title: "Lego set and minifigure lot",
    url: "https://www.facebook.com/marketplace/item/2581007512325511/",
    source: "Facebook Marketplace",
    location: "Shelton, CT", miles: 16,
    asking: 220,
    askingWas: 250,
    condition: "Used - Good",
    listed: "Listed about 14 weeks before we looked",
    checked: "2026-12-26",
    status: "Bought",
    boughtOn: "2026-12-26",
    sellerSays: "Huge lot of various Lego sets. Pirates of the Caribbean, Star Wars, Ninjago and a lot more. Includes some minifigures but not all. Any offers will be considered, looking to get rid of ASAP to clear up space.",
    estimate: { low: 520, high: 645, complete: 890 },
    verdict: "Deal",
    verdictNote: "Bought December 26 as part of one $425 deal covering all four of this seller's listings. See the December 26th purchase card for the total. $220 is about 35–40% of what's on the table. The seller has separate listings for the minifig boards ($175), the X-wing ($20) and the Razor Crest lot ($80), so those aren't part of this price. The Batman Funhouse, the plates of loose minifigs and the 7256 box aren't in any listing we've seen, so ask about them. The loose minifigs alone are worth about $200–315 (not counted in the estimate), led by Gloin and probably Oin from The Hobbit.",
    offer: 220,
    maxPay: 220,
    message: "",
    photos: [
      { src: "01-table.jpg", caption: "The whole lot" },
      { src: "02-hogwarts-side.jpg", caption: "Hogwarts, Fight for the Dagger, Swamp Speeder, Small Cottage" },
      { src: "03-hogwarts-bridge.jpg", caption: "Hogwarts towers and bridge, London Escape building" },
      { src: "04-skiff-mill.jpg", caption: "Desert Skiff, The Cannibal Escape, London Escape carriage" },
      { src: "05-skull-truck.jpg", caption: "Skull Truck and the bagged Spinjitzu Dojo" },
      { src: "06-minifigs.jpg", caption: "Minifigs, The Cannibal Escape, carriage" },
      { src: "07-cantina-atv.jpg", caption: "Bike Shop & Cafe building, Boba Fett's Throne Room, Nuckal's ATV, Sarlacc pit" },
      { src: "08-planes-racer.jpg", caption: "Boba Fett's Throne Room, biplanes, Racers car" },
      { src: "09-dojo-bag.jpg", caption: "Spinjitzu Dojo in a bag" },
      { src: "10-minifig-closeup.jpg", caption: "Minifig close-up" },
      { src: "11-london-carriage.jpg", caption: "London Escape carriage: Gibbs and King George's Officer, plus a bandana Jack Sparrow from a different set" },
      { src: "12-london-building.jpg", caption: "London Escape building" },
      { src: "13-swamp-speeder.jpg", caption: "Republic Swamp Speeder" },
      { src: "14-cantina-sarlacc.jpg", caption: "Boba Fett's Throne Room and the Sarlacc pit" },
      { src: "17-funhouse.jpg", caption: "Batman Funhouse Escape with Joker and Harley" },
      { src: "18-hagrids-hut.jpg", caption: "Hogwarts, Hagrid's Hut, London Escape" },
      { src: "19-table-minifigs.jpg", caption: "Table minifigs and Hagrid's Hut" },
      { src: "20-cantina-planes.jpg", caption: "Boba Fett's Throne Room, planes, Racers car" },
      { src: "23-plates.jpg", caption: "Bowls: we only bought the Harry Potter one (top right)" },
      { src: "25-7256-box.jpg", caption: "7256 box (contents not shown)" },
      { src: "26-loose-figs-matched.jpg", caption: "Best loose minifigs matched to BrickLink" },
      { src: "34-batch1-matches.jpg", caption: "Sets matched from our own photos, December 26" },
      { src: "35-batch2-matches.jpg", caption: "Second batch matched from our own photos" },
      { src: "36-landspeeder-goat-boat.jpg", caption: "Landspeeder engine covers and Goat Boat hull pieces" },
      { src: "37-santas-front-yard.jpg", caption: "Santa's Front Yard: snowy base and trees" },
      { src: "38-luke-helmet.jpg", caption: "Luke Skywalker (Red Five) Helmet: shell sections and Rebel dish" }
    ],
    checklistImage: "minifig-checklist.jpg",
    sets: [
      { setNumber: "4738", name: "Hagrid's Hut", theme: "Harry Potter", year: 2010, used: 26, asShown: [18, 25], sure: true,
        note: "Gray stone hut with the green lower roof. The big spider isn't in the photos.",
        figs: [["hp111", "Rubeus Hagrid", true], ["hp112", "Ron Weasley", true], ["hp095", "Hermione Granger", true], ["hp094", "Harry Potter"]] },
      { setNumber: "4193", name: "The London Escape", theme: "Pirates of the Caribbean", year: 2011, used: 119, asShown: [70, 90], sure: true,
        note: "Building and green carriage are here. The brown cart with the white horse isn't in the photos.",
        figs: [["poc011", "Jack Sparrow (tricorne)"], ["poc017", "Gibbs", true], ["poc018", "King George's Officer", true], ["poc016", "Coachman"], ["poc019", "King George's Soldier"]] },
      { setNumber: "2506", name: "Skull Truck", theme: "Ninjago", year: 2011, used: 127, asShown: [70, 90], sure: true,
        note: "White skull front, purple deck, big tires. Nuckal is sitting in it, but he belongs to Nuckal's ATV.",
        figs: [["njo0004", "Jay"], ["njo0001", "Zane"], ["njo0013", "Lord Garmadon"], ["njo0027", "Wyplash"]] },
      { setNumber: "4182", name: "The Cannibal Escape", theme: "Pirates of the Caribbean", year: 2011, used: 64, asShown: [20, 35], sure: true,
        note: "Brown tree hut with the crane arm. First listed here as The Mill by mistake.",
        figs: [] },
      { setNumber: "7571", name: "The Fight for the Dagger", theme: "Prince of Persia", year: 2010, used: 70, asShown: [35, 45], sure: true,
        note: "Tan tower with the gold dome and red awning.",
        figs: [["pop001", "Alamut Merchant"], ["pop002", "Asoka", true], ["pop004", "Dastan (scabbard)"], ["pop003", "Princess Tamina"]] },
      { setNumber: "2504", name: "Spinjitzu Dojo", theme: "Ninjago", year: 2011, used: 67, asShown: [35, 45], sure: true,
        note: "Not received: it was in the listing photos but wasn't in the lot we picked up. Taken apart, in a Ziploc bag.",
        figs: [["njo0002", "Sensei Wu"], ["njo0001", "Zane"], ["njo0003", "Nuckal"]] },
      { setNumber: "4867", name: "Hogwarts", theme: "Harry Potter", year: 2011, used: 65, usedNote: "only 2 recent sales ($43); likely $60–90", asShown: [40, 60], sure: true,
        note: "Two green-roofed towers and the bridge.",
        figs: [["hp094", "Harry Potter", true], ["hp101", "Dementor", true], ["hp104", "Lucius Malfoy"], ["hp132", "Goyle"], ["hp129", "Neville"], ["hp131", "Prof. Sprout"], ["hp130", "Prof. Lupin"]] },
      { setNumber: "31026", name: "Bike Shop & Cafe", theme: "Creator", year: 2014, used: 64, asShown: [25, 35], sure: true,
        note: "Only the bike shop half. The tan and blue cafe building isn't here. Not in our collection.",
        figs: [["twn211", "Man, black vest"], ["twn213", "Woman, blue shirt"], ["twn212", "Orange hoodie"]] },
      { setNumber: "8091", name: "Republic Swamp Speeder", theme: "Star Wars", year: 2010, used: 45, usedNote: "BrickEconomy", asShown: [20, 30], sure: true,
        note: "Round gray hover base with the big fan engine.",
        figs: [["sw0269", "Barriss Offee"], ["sw0272", "Clone Trooper Ph.2"], ["sw0092", "Super Battle Droid"], ["sw0001c", "Battle Droid x2"]] },
      { setNumber: "2518", name: "Nuckal's ATV", theme: "Ninjago", year: 2011, used: 40, usedNote: "estimate, no recent sales", asShown: [25, 35], sure: true,
        note: "White tusked skull front with black paddle wheels.",
        figs: [["njo0009", "Kai DX"], ["njo0003", "Nuckal (in the Skull Truck)", true]] },
      { setNumber: "75326", name: "Boba Fett's Throne Room", theme: "Star Wars", year: 2022, used: 40, asShown: [20, 30], sure: true,
        note: "Throne room plus side buildings. First listed here as Mos Eisley Cantina by mistake.",
        figs: [] },
      { setNumber: "9496", name: "Desert Skiff", theme: "Star Wars", year: 2012, used: 25, asShown: [18, 25], sure: true,
        note: "The brown skiff and the Sarlacc pit.",
        figs: [["sw0395", "Luke Skywalker"], ["sw0398", "Lando (skiff guard)", true], ["sw0396", "Boba Fett"], ["sw0397", "Kithaba", true]] },
      { setNumber: "31009", name: "Small Cottage", theme: "Creator", year: 2013, used: 17, asShown: [12, 17], sure: true,
        note: "Red house with the blue roof.",
        figs: [] }
    ],
    otherFigs: [
      { name: "Dastan, shirtless", from: "7570 The Ostrich Race" },
      { name: "Seso (different helmet)", from: "7570 The Ostrich Race" },
      { name: "Sheikh Amar? (no turban)", from: "7570 The Ostrich Race" },
      { name: "Alamut soldier", from: "7573 Battle of Alamut" },
      { name: "Clone Trooper (Clone Wars style)", from: "a Clone Wars set, not the Swamp Speeder" },
      { name: "Two figures in the dark red hot rod", from: "Creator style, not identified" },
      { name: "Bald man with a red scarf", from: "not identified" },
      { name: "Seated bald man in black", from: "not identified" },
      { name: "Pilot with aviator cap", from: "not identified" },
      { name: "Racing driver", from: "old Town / Racers" },
      { name: "Teal torso", from: "no head or legs" }
    ],
    unidentified: [
      { what: "8227 Dragon Dueler, red dragon car", value: [10, 25] },
      { what: "Blue Racers car", value: [5, 15] },
      { what: "Red biplane from 7307 Flying Mummy Attack, and a white seaplane", value: [10, 20] },
      { what: "Pharaoh's Quest pieces from 7306, 7307 and 7325", value: [10, 25] },
      { what: "Red hot rod with two figures", value: [5, 10] }
    ],
    minifigValue: [60, 100],
    checklist: [
      "Loose plate, if included: check that Gloin (~$48) and Oin (~$58) are there with hair, beards and Oin's cape, plus the two Mirkwood elves and the Lion King.",
      "Ask what's included: the Batman Funhouse (6857), the plates of loose minifigs and the 7256 box aren't in any listing we've seen.",
      "Make sure the Skull Truck, The Cannibal Escape and the London Escape are mostly complete. They hold the most value.",
      "Look for the London Escape cart with the white horse, and the missing Ninjago and Pirates figures."
    ]
  }
  ,
  {
    id: "fb-1056761413671090",
    added: "2026-12-26",
    title: "Lego 9493 X-wing Starfighter",
    url: "https://www.facebook.com/marketplace/item/1056761413671090/",
    source: "Facebook Marketplace",
    location: "Shelton, CT", miles: 16,
    asking: 20, askingWas: 30,
    condition: "Used - like new",
    listed: "Listed about 18 weeks before we looked. Same seller as the $220 lot.",
    checked: "2026-12-26",
    status: "Bought",
    boughtOn: "2026-12-26",
    sellerSays: "Lego starwars set 9493 x wing star fighter",
    estimate: { low: 30, high: 40, complete: 39 },
    verdict: "Deal",
    verdictNote: "Bought December 26 as part of one $425 deal covering all four of this seller's listings. See the December 26th purchase card for the total. $20 is about half of what it sells for used ($39). Looks nearly complete, with Luke, Jek Porkins and R2-D2.",
    offer: 20,
    maxPay: 20,
    photos: [
      { src: "15-x-wing.jpg", caption: "X-wing with Luke, Jek Porkins and R2-D2" }
    ],
    sets: [
      { setNumber: "9493", name: "X-wing Starfighter", theme: "Star Wars", year: 2012, used: 39, asShown: [30, 40], sure: true,
        note: "Built and looks close to complete.",
        figs: [["sw0295", "Luke Skywalker", true], ["sw0372", "Jek Porkins", true], ["sw0217", "R2-D2", true], ["sw0373", "R5-D8"]] }
    ],
    otherFigs: [

    ],
    unidentified: [

    ],
    minifigValue: [12, 14],
    checklist: ["Check for R5-D8 and the stickers."]
  }
  ,
  {
    id: "fb-2407390979752975",
    added: "2026-12-26",
    title: "Lego minifigures 50+",
    url: "https://www.facebook.com/marketplace/item/2407390979752975/",
    source: "Facebook Marketplace",
    location: "Shelton, CT", miles: 16,
    asking: 175,
    condition: "Used - Good",
    listed: "Listed about 18 weeks before we looked. Same seller as the $220 lot.",
    checked: "2026-12-26",
    status: "Bought",
    boughtOn: "2026-12-26",
    sellerSays: "Lot of random Lego minifigures looking to sell all together. Includes some rare and expensive figures. Will consider offers but no lowball.",
    estimate: { low: 200, high: 270, complete: 270 },
    verdict: "Fair",
    verdictNote: "Bought December 26 as part of one $425 deal covering all four of this seller's listings. See the December 26th purchase card for the total. $175 is about 75% of value, so it is only worth it as part of a bundle. Best figures: tan-shirt Indiana Jones, Bellatrix, Scarlet Witch.",
    offer: 120,
    maxPay: 140,
    photos: [
      { src: "21-minifig-board.jpg", caption: "Indiana Jones, Harry Potter, heroes, series figures" },
      { src: "22-atlantis-board.jpg", caption: "Atlantis divers, Lotso, chili costumes" },
      { src: "27-pickup-star-wars-batman.jpg", caption: "Picked up: Star Wars, Bilbos, Dumbledore, Batman figures" },
      { src: "28-pickup-marvel.jpg", caption: "Picked up: Iron Man, Lucius Malfoy in his mask, Scarlet Witch, Vision" },
      { src: "29-pickup-indiana-jones.jpg", caption: "Picked up: Indiana Jones, Prince of Persia, pirates" },
      { src: "30-pickup-mixed.jpg", caption: "Picked up: mixed figures, heads and loose parts" },
      { src: "31-pickup-series.jpg", caption: "Picked up: chili costumes and series figures" },
      { src: "32-pickup-atlantis.jpg", caption: "Picked up: 11 Atlantis divers, trophy winners, Lotso" },
      { src: "33-pickup-harry-potter.jpg", caption: "Picked up: Harry Potter bowl" }
    ],
    sets: [

    ],
    otherFigs: [
      { name: "Indiana Jones x4 or more, plus one in the white tuxedo jacket (wrong legs)", from: "2008–09 sets, $5–18 each" },
      { name: "Cairo Swordsman, Cairo Thug, Irina Spalko, German Soldier", from: "Indiana Jones sets, $3–7 each" },
      { name: "Bellatrix Lestrange and Molly Weasley", from: "4840 The Burrow, about $17 and $8" },
      { name: "Scarlet Witch", from: "Marvel minifig series, about $12" },
      { name: "Iron Man (Mark 42) and Batman with wings", from: "Super Heroes sets, $7–8 each" },
      { name: "About 10 Atlantis divers", from: "about $1.50 each" },
      { name: "6 chili costumes, 4 trophy winners, other series figures", from: "collectible minifig series" },
      { name: "Lotso, Patrick, Steve, Aurora", from: "various" }
    ],
    unidentified: [

    ],
    minifigValue: [200, 270],
    checklist: ["Check the faces, capes and cracked arms on the Indiana Jones and Harry Potter figures."]
  }
  ,
  {
    id: "fb-2050324619181156",
    added: "2026-12-26",
    title: "Giant Lego lot (Star Wars, Marvel, Minecraft)",
    url: "https://www.facebook.com/marketplace/item/2050324619181156/",
    source: "Facebook Marketplace",
    location: "Shelton, CT", miles: 16,
    asking: 80, askingWas: 100,
    condition: "Used - Good",
    listed: "Listed about 18 weeks before we looked. Same seller as the $220 lot.",
    checked: "2026-12-26",
    status: "Bought",
    boughtOn: "2026-12-26",
    sellerSays: "Huge lot of Legos with some nearly complete sets like the Razor Crest. No minifigures. Sets should be complete. Majority Star Wars.",
    estimate: { low: 100, high: 150, complete: 205 },
    verdict: "Fair",
    verdictNote: "Bought December 26 as part of one $425 deal covering all four of this seller's listings. See the December 26th purchase card for the total. $80 is about 65% of value. We already have the 2026 Razor Crest, so this is mostly resale and parts.",
    offer: 60,
    maxPay: 80,
    photos: [
      { src: "16-razor-crest.jpg", caption: "Razor Crest and the Trash Compactor base" },
      { src: "24-bulk-bin.jpg", caption: "Bin of loose parts" }
    ],
    sets: [
      { setNumber: "75292", name: "The Razor Crest", theme: "Star Wars", year: 2020, used: 86, asShown: [45, 60], sure: true,
        note: "Both engines show in the listing photos; one is off in the newest photo. No minifigs.",
        figs: [["sw1057", "The Mandalorian"], ["sw1113", "Grogu"], ["sw1114", "Greef Karga"], ["sw1115", "IG-11"], ["sw1116", "Scout Trooper"]] },
      { setNumber: "75339", name: "Death Star Trash Compactor Diorama", theme: "Star Wars", year: 2022, used: 61, asShown: [15, 30], sure: false,
        note: "Black base with a Star Wars nameplate and the matching dark orange and gray floor. Walls not seen assembled. No minifigs.", figs: [] }
    ],
    otherFigs: [

    ],
    unidentified: [
      { what: "Loose and half-built parts, some Minecraft", value: [40, 60] }
    ],
    minifigValue: [0, 0],
    checklist: ["Check that both Razor Crest engines are there.", "Look for the Trash Compactor walls."]
  }
  ,
  {
    id: "fb-1919554739484319",
    added: "2026-11-26",
    title: "50+ pounds Legos 100+ mini figs",
    url: "https://www.facebook.com/marketplace/item/1919554739484319/",
    source: "Facebook Marketplace",
    location: "Fort Montgomery, NY", miles: 45,
    asking: 400,
    checked: "2026-11-26",
    status: "Passed",
    passedBy: "Alex",
    estimate: { low: 365, high: 590 },
    photos: [{ src: "01-lot.jpg", caption: "The whole lot" }, { src: "02-minifigs.jpg", caption: "Minifig close-up" }],
    passReason: "Loose bulk and common figures, with nothing pointing to a set we could rebuild. About 70 City/Town minifigs ($1–3 each; C-3PO, Leia, Batman and a TMNT Leonardo are the best at $4–8), about 25 Friends and Disney mini-dolls (Elsa, Anna, Kristoff, Ariel), animals, capes and 50+ lbs of loose bricks. Worth about $365–590, so $400 is fair, not a deal. Would need to be about $250."
  },
  {
    id: "fb-city-lot-2026-11-26",
    added: "2026-11-26",
    title: "City and Jurassic World bins with instructions",
    url: "",
    source: "Facebook Marketplace",
    location: "",
    asking: 200,
    checked: "2026-11-26",
    status: "Passed",
    passedBy: "Alex",
    estimate: { low: 180, high: 280 },
    photos: [{ src: "01-lot.jpg", caption: "The lot" }],
    passReason: "Mostly common City and Jurassic World sets, partly taken apart: 60196 Arctic Supply Plane, 60228 Deep Space Rocket, 75928 Blue's Helicopter Pursuit, 60182 Pickup & Caravan and 10757 Raptor Rescue Truck (about $210 if complete), plus 30–40 common minifigs and some dinos. Several bags were Mega Construx and other brands. Worth about $180–280, so $200 is fair, not a deal. Would need to be about $120."
  },
  {
    id: "fb-1706211831126705",
    added: "2026-11-28",
    title: "Large Bulk LEGO Lot – City Pieces, Vehicles, Bricks & Partial Builds",
    url: "https://www.facebook.com/marketplace/item/1706211831126705/",
    source: "Facebook Marketplace",
    location: "Danbury, CT", miles: 10,
    listed: "2026-11-28",
    asking: 75,
    checked: "2026-11-28",
    status: "Considering",
    statusChanged: "2026-11-28",
    estimate: { low: 60, high: 130 },
    photos: [{ src: "01-lot.jpg", caption: "Basket and tote" }, { src: "02-basket.jpg", caption: "Basket: mostly Friends in bags" }, { src: "03-tote.jpg", caption: "Tote with a City box and manuals" }, { src: "04-tote-open.jpg", caption: "Tote: City vehicles, plates and bags" }],
    summary: "About 12–18 lb of mixed bulk the seller won in a storage unit auction. The basket is mostly Friends in bags (pink, lime, purple pool and house pieces); the tote is broken-up City vehicles, gray plates, a City box, a few manuals and a bag with orange roller coaster track that looks like 60501 Lava Land (2026, 1,131 pieces; about $60–70 used, $100 new). Without Lava Land it's worth about $55–90; if Lava Land is mostly there, about $100–130, which makes $75 a reasonable buy.",
    verdict: "Unsure",
    verdictNote: "Depends on Lava Land. Alex asked the seller on Nov 28 whether the orange coaster set is Lava Land and how complete it is; he'll check on Monday (Nov 30). He won the lot in a storage unit auction, so he doesn't know what's in it either.",
    checklist: [
      "Is the orange roller coaster set 60501 Lava Land, and is most of it there (gray volcano, coaster cars, minifigs)?",
      "What set is the City box on top of the tote?",
      "Offer about $45 if Lava Land is mostly missing; $75 is fine if it's mostly complete."
    ]
  },
  {
    id: "fb-1916936262808841",
    added: "2026-11-29",
    title: "Large LEGO Bulk Lot",
    url: "https://www.facebook.com/marketplace/item/1916936262808841/",
    source: "Facebook Marketplace",
    location: "West Hartford, CT", miles: 45,
    listed: "2026-11-29",
    asking: 250,
    checked: "2026-11-29",
    status: "Passed",
    passedBy: "Alex",
    statusChanged: "2026-11-29",
    estimate: { low: 300, high: 480 },
    photos: [{ src: "01.jpg", caption: "Three fabric bins" }, { src: "02.jpg", caption: "Middle bin: the red 'DESTINY'S BOUNTY' plaque piece from 71797" }, { src: "03.jpg", caption: "Left bin: Ninjago sail and gray plates" }, { src: "04.jpg", caption: "Right bin: City camper van and two gray baseplates" }, { src: "05.jpg", caption: "Organizer with heads, hair and accessories" }, { src: "06.jpg", caption: "Bag of minifigures" }, { src: "07.jpg", caption: "Minifig close-up (top)" }, { src: "08.jpg", caption: "Minifig close-up (bottom)" }, { src: "09.jpg", caption: "Seller photo: minifigs laid out" }, { src: "10.jpg", caption: "Seller photo: minifigs and the pile of fig parts" }, { src: "11.jpg", caption: "Seller photo: organizer close-up" }, { src: "12.jpg", caption: "Seller photo: Ninjago jet parts in a bin" }, { src: "13-figure-prices.jpg", caption: "All 34 laid-out figures with estimated prices (about $79–133; 6 are Among Us knockoffs)" }],
    summary: "Three full fabric cube bins (about 25–35 lb), a parts organizer, two gray 48x48 baseplates and a bag of minifigs. The seller sent close-ups on Nov 29. About 35 whole figures are laid out. Roughly 15 are Ninjago: several Lloyds, Kai, Jay, Zane, Cole, a gold ninja, a dragon with tan wings and a white ghost. About 5 are Minecraft (blocky heads and a pink pig), which we skip. About 5 are Among Us crewmates (the round bodies with blue visors), which aren't LEGO and are worth nothing. There's also a pile of loose fig parts: maybe 40–60 more torsos and legs with heads, hair, helmets and weapons. The figs are worth about $90–150. The best clue to a set is the red curved 8x2 slope printed 'DESTINY'S BOUNTY' (42918pb14L), which only comes in 71797 Destiny's Bounty – Race Against Time (2023; about $110–150 used if mostly complete). One bin also has a white Ninjago jet with light blue spinners and gold blades. There's also a broken-up 60283 Holiday Camper Van (about $11) and a blue mesh fidget ball that isn't LEGO. Bulk at $7–9/lb is about $180–280, so about $300–480 total. $250 is about 65% of the midpoint.",
    passReason: "Mostly Ninjago, which isn't a theme we're after: about 20 Ninjago figs at $3–5 each, parts of 71797 Destiny's Bounty – Race Against Time, 2 Minecraft figs and 6 Among Us knockoffs (not LEGO). Nothing stood out as great. The seller first listed it at about $125, then raised it to $250 after seeing the Ninjago value. At $250 it's only an average deal and an hour's drive each way (about $300–480 estimated). The figure IDs were guesses from blurry photos, not exact matches."

  },
  {
    id: "fb-2102530810453822",
    added: "2026-11-29",
    title: "Large Bulk LEGO Collection with Baseplates",
    url: "https://www.facebook.com/marketplace/item/2102530810453822/",
    source: "Facebook Marketplace",
    location: "West Babylon, NY", miles: 75,
    listed: "2026-11-29",
    asking: 120,
    checked: "2026-11-29",
    status: "Passed",
    passedBy: "Alex",
    estimate: { low: 250, high: 420 },
    photos: [{ src: "01.jpg", caption: "Two bins and the baseplates" }, { src: "02.jpg", caption: "Clear bin of mixed bulk" }, { src: "03.jpg", caption: "Teal tote" }, { src: "04.jpg", caption: "About 10 baseplates on top" }],
    passReason: "Already sold when we looked, about 2 hours after it was listed. It was a good deal: two big bins of mixed bulk (roughly 40–55 lb: lots of gray, black, white, brown roof pieces, windows and wheels, not Friends- or Ninjago-heavy) plus about 10 baseplates (gray 48x48s, green, blue and tan). Worth about $250–420, so $120 was about 35% of value. It was too far anyway: West Babylon on Long Island is about 75 miles and 1.5–2 hours each way."
  },
  {
    id: "fb-2026-12-26",
    added: "2026-12-26",
    title: "December 26th Shelton Facebook purchase",
    url: "",
    source: "Facebook Marketplace",
    location: "Shelton, CT",
    asking: 425,
    checked: "2026-12-26",
    status: "Bought",
    boughtOn: "2026-12-26",
    lot: "fb-2026-12-26",
    photos: [],
    summary: "From the Shelton seller for $425: the big set lot, the minifigures, the Harry Potter bowl, the X-wing and the Razor Crest lot. Not bought: the Lord of the Rings, skeleton and castle bowls."
  },
  {
    id: "fb-2026-11-25",
    added: "2026-11-25",
    title: "November 25th Facebook Marketplace purchase",
    url: "",
    source: "Facebook Marketplace",
    location: "",
    asking: 200,
    checked: "2026-11-25",
    status: "Bought",
    boughtOn: "2026-11-25",
    lot: "fb-2026-11-25",
    photos: [],
    summary: "A whole bunch of bins of used LEGO for $200. The listing is down now. The sets that came from it, their values and anything we sell are tracked on this card."
  }
];
