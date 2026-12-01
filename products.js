// 1. STORE SETTINGS, WHATSAPP & DELIVERY FEE
const STORE_CONFIG = {
  storeName: "E.N. Supermarket",
  tagline: "Convenience Shopping • Provisions delivered to your door",
  whatsappNumber: "233599602669",
  currency: "GH₵",
  deliveryFee: 20.00,
  deliveryBadgeText: "Riders Active Around UCC • Fast Hostel Delivery",
  paymentNotice: "Payment Before Delivery",
  bannerImage: "banner.jpg",
  appIcon: "icon.png"
};

// 2. UCC & CAPE COAST DELIVERY LOCATIONS
const UCC_LOCATIONS = [
  "Valco Hall (UCC)",
  "Casely Hayford Hall / Casford (UCC)",
  "Kwame Nkrumah Hall (UCC)",
  "Oguaa Hall (UCC)",
  "Adehye Hall (UCC)",
  "Atlantic Hall / ATL (UCC)",
  "Superannuation / SRC Hall (UCC)",
  "PSI / Alumni Hall (UCC)",
  "Science Market (UCC)",
  "Old Site (UCC)",
  "New Site (UCC)",
  "Sam Jonah Library Area",
  "Shuttle Station (UCC)",
  "Amamoma",
  "Kwaprow",
  "Apewosika",
  "Kokoado",
  "Ayensu",
  "Duakor",
  "Abura",
  "Pedu",
  "Ola / Poly",
  "Cape Coast Town / Kotokuraba"
];

// 3. DAIRY, CREAMERS & BEVERAGES
const DAIRY_AND_BEVERAGES = [
  { id: 1, name: "Abena Non-Dairy Creamer (Big sachet)", category: "Dairy & Beverages", price: 10.00, popular: false, description: "Smooth, rich non-dairy creamer sachet ideal for morning tea, coffee, and oats.", image: "abena-creamer-big.jpg", inStock: true },
  { id: 2, name: "Blue Star Evaporated milk", category: "Dairy & Beverages", price: 6.50, popular: false, description: "Creamy full-bodied evaporated milk for beverages, gari soakings, and baking.", image: "blue-star-milk.jpg", inStock: true },
  { id: 3, name: "COWBELL, Evaporated Filled Milk 100ml", category: "Dairy & Beverages", price: 6.50, popular: false, description: "Convenient 100ml Cowbell evaporated milk pack—just right for single servings.", image: "cowbell-evaporated-100ml.jpg", inStock: true },
  { id: 4, name: "COWBELL, Premium (Big Sachet)", category: "Dairy & Beverages", price: 46.00, popular: true, description: "Economical big family refill sachet of rich, nutritious Cowbell instant milk powder.", image: "cowbell-premium-big.jpg", inStock: true },
  { id: 5, name: "COWBELL, VitaRich (Big Sachet)", category: "Dairy & Beverages", price: 47.50, popular: false, description: "Vitamin-enriched Cowbell VitaRich powdered milk in a value-sized hostel refill pack.", image: "cowbell-vitarich-big.jpg", inStock: true },
  { id: 6, name: "COWBELL, VitaRich (Tin Size)", category: "Dairy & Beverages", price: 66.00, popular: false, description: "Airtight tin of Cowbell VitaRich milk powder to keep your hostel supply fresh.", image: "cowbell-vitarich-tin.jpg", inStock: true },
  { id: 7, name: "DANO Cool Cow, Instant Filled Milk Powder (Tin Size) 400g", category: "Dairy & Beverages", price: 66.50, popular: false, description: "400g tin of creamy Dano Cool Cow instant milk powder packed with essential vitamins.", image: "dano-cool-cow-400g.jpg", inStock: true },
  { id: 8, name: "FESTIVA Soya Milk 330ml", category: "Dairy & Beverages", price: 11.50, popular: false, description: "Refreshing 330ml soya milk drink—great chilled as a quick snack between lectures.", image: "festiva-soya-milk-330ml.jpg", inStock: true },
  { id: 9, name: "FRU TELLI 1L", category: "Dairy & Beverages", price: 25.00, popular: false, description: "1-liter Fru Telli fruit juice pack—crisp, fruity refreshment to share or chill.", image: "frutelli-1l.jpg", inStock: true },
  { id: 10, name: "LAGUNA Non-Dairy Creamer", category: "Dairy & Beverages", price: 9.00, popular: false, description: "Affordable, smooth-dissolving Laguna creamer for hot beverages and cereals.", image: "laguna-creamer.jpg", inStock: true },
  { id: 11, name: "Nestle, CHOCOLIM 800g", category: "Dairy & Beverages", price: 62.50, popular: false, description: "800g value pouch of rich Nestle Chocolim cocoa drink for chocolate lovers.", image: "nestle-chocolim-800g.jpg", inStock: true },
  { id: 12, name: "Nestle MILO, SUPPORTS ENERGY RELEASE 400g", category: "Dairy & Beverages", price: 42.50, popular: true, description: "400g sachet of classic Nestle Milo chocolate malt drink for daily study energy.", image: "nestle-milo-400g.jpg", inStock: true },
  { id: 13, name: "Nestle MILO, SUPPORTS ENERGY RELEASE (Tin Size)", category: "Dairy & Beverages", price: 52.50, popular: false, description: "Classic sealed tin of Nestle Milo—stays dry, crunchy, and fresh in your room.", image: "nestle-milo-tin.jpg", inStock: true }
];

// 4. RICE, SPAGHETTI & NOODLES
const RICE_AND_NOODLES = [
  { id: 14, name: "FIRST CHOICE Spaghetti 400g", category: "Rice & Noodles", price: 6.50, popular: false, description: "400g pack of firm, non-sticky First Choice spaghetti—cooks fast for quick hostel meals.", image: "first-choice-spaghetti-400g.jpg", inStock: true },
  { id: 15, name: "FIRST CHOICE spaghetti (Carton) 20x400g", category: "Rice & Noodles", price: 118.00, popular: false, description: "Full carton of 20 packs (400g each)—best bulk value for semester stocking.", image: "first-choice-spaghetti-carton.jpg", inStock: true },
  { id: 16, name: "Indomie, CHICKEN FLAVOR (HUNGRY MAN SIZE) 180g", category: "Rice & Noodles", price: 9.50, popular: true, description: "Extra-filling 180g Hungry Man chicken-flavored Indomie instant noodles.", image: "indomie-chicken-hungry-man.jpg", inStock: true },
  { id: 17, name: "Indomie, Onion Chicken Flavor 70g", category: "Rice & Noodles", price: 4.30, popular: false, description: "Classic 70g Onion Chicken Indomie pack—ready in 3 minutes.", image: "indomie-onion-70g.jpg", inStock: true },
  { id: 18, name: "Indomie, Onion Chicken Flavor (SUPER PACK) 120g", category: "Rice & Noodles", price: 6.50, popular: false, description: "120g Super Pack Onion Chicken Indomie for a satisfying solo meal.", image: "indomie-onion-super-pack.jpg", inStock: true },
  { id: 19, name: "Indomie, Onion Chicken Flavor (HUNGRY MAN SIZE) 180g", category: "Rice & Noodles", price: 9.70, popular: true, description: "180g Hungry Man Onion Chicken Indomie—campus favorite for late-night study fuel.", image: "indomie-onion-hungry-man.jpg", inStock: true },
  { id: 20, name: "Indomie, Onion Chicken Flavor (Belle Full) 280g", category: "Rice & Noodles", price: 15.00, popular: true, description: "Jumbo 280g Belle Full Onion Chicken pack made for heavy appetites.", image: "indomie-onion-belle-full.jpg", inStock: true },
  { id: 21, name: "JADO Spaghetti (Carton) 20x400g", category: "Rice & Noodles", price: 100.00, popular: false, description: "Bulk carton of 20×400g Jado spaghetti packs at a student-friendly wholesale price.", image: "jado-spaghetti-20x400g.jpg", inStock: true },
  { id: 22, name: "JADO Spaghetti (Carton) 40x200g", category: "Rice & Noodles", price: 110.00, popular: false, description: "Carton of 40 individual 200g Jado spaghetti packs—easy single-meal portions.", image: "jado-spaghetti-40x200g.jpg", inStock: true },
  { id: 23, name: "K - 75 Rice, GOLD 4.2KG", category: "Rice & Noodles", price: 62.00, popular: true, description: "4.2kg bag of fragrant, long-grain K-75 Gold perfumed rice for jollof or plain rice.", image: "k75-rice-gold-4-2kg.jpg", inStock: true },
  { id: 24, name: "K - 75 Rice, SILVER 4KG", category: "Rice & Noodles", price: 62.00, popular: false, description: "4kg bag of clean, fluffy K-75 Silver long-grain rice that cooks evenly every time.", image: "k75-rice-silver-4kg.jpg", inStock: true },
  { id: 25, name: "OBA Spaghetti 400g", category: "Rice & Noodles", price: 6.80, popular: false, description: "400g Oba premium durum wheat spaghetti that holds sauces without breaking.", image: "oba-spaghetti-400g.jpg", inStock: true },
  { id: 26, name: "OBA Spaghetti (Carton) 20x400g", category: "Rice & Noodles", price: 126.00, popular: false, description: "Full 20-pack carton of 400g Oba Spaghetti for roommates or semester storage.", image: "oba-spaghetti-carton.jpg", inStock: true }
];
// 5. CANNED FOODS & TOMATO MIX
const CANNED_AND_TOMATO = [
  { id: 27, name: "DELAY MACKEREL 155g", category: "Canned & Tomato", price: 7.90, popular: false, description: "155g tin of tender Delay mackerel in rich tomato sauce for stews, rice, or yam.", image: "delay-mackerel-155g.jpg", inStock: true },
  { id: 28, name: "DUBAI Sardines", category: "Canned & Tomato", price: 6.90, popular: true, description: "Tasty canned sardines—essential quick protein for bread, gari, or spaghetti.", image: "dubai-sardines.jpg", inStock: true },
  { id: 29, name: "EXETER CORNED BEEF 340g", category: "Canned & Tomato", price: 55.00, popular: false, description: "Classic 340g tin of premium Exeter corned beef for rich stews and sandwiches.", image: "exeter-corned-beef-340g.jpg", inStock: true },
  { id: 30, name: "FESTIVA CORNED BEEF 340g", category: "Canned & Tomato", price: 33.00, popular: false, description: "340g tin of savory Festiva corned beef at an affordable everyday price.", image: "festiva-corned-beef-340g.jpg", inStock: true },
  { id: 31, name: "lele CORNED BEEF 198g", category: "Canned & Tomato", price: 27.50, popular: false, description: "Compact 198g tin of Lele corned beef—ideal size for a single batch of stew.", image: "lele-corned-beef-198g.jpg", inStock: true },
  { id: 32, name: "lele CORNED BEEF 340g", category: "Canned & Tomato", price: 40.00, popular: false, description: "Full 340g tin of Lele corned beef packed with rich meaty flavor.", image: "lele-corned-beef-340g.jpg", inStock: true },
  { id: 33, name: "MATA SLICE MUSHROOMS 400g", category: "Canned & Tomato", price: 16.00, popular: false, description: "400g tin of pre-sliced Mata mushrooms ready for fried rice, noodles, and stir-fries.", image: "mata-sliced-mushrooms-400g.jpg", inStock: true },
  { id: 34, name: "MATA WHOLE MUSHROOMS 400g", category: "Canned & Tomato", price: 22.00, popular: false, description: "400g tin of tender whole Mata mushrooms for soups, stews, and sauces.", image: "mata-whole-mushrooms-400g.jpg", inStock: true },
  { id: 35, name: "OBAAPA CORNED BEEF 198g", category: "Canned & Tomato", price: 21.50, popular: false, description: "Budget-friendly 198g tin of Obaapa corned beef for quick hostel cooking.", image: "obaapa-corned-beef-198g.jpg", inStock: true },
  { id: 36, name: "OBAAPA CORNED BEEF 340g", category: "Canned & Tomato", price: 36.00, popular: false, description: "340g tin of Obaapa corned beef—great value for hearty stews and jollof.", image: "obaapa-corned-beef-340g.jpg", inStock: true },
  { id: 37, name: "Platinum CORNED BEEF 340g", category: "Canned & Tomato", price: 36.00, popular: false, description: "340g tin of seasoned Platinum corned beef ready to cook straight from the tin.", image: "platinum-corned-beef-340g.jpg", inStock: true },
  { id: 38, name: "TASTY TOM, ENRICHED TOMATO MIX (MEDIUM SIZE)", category: "Canned & Tomato", price: 12.50, popular: true, description: "Thick, rich Tasty Tom enriched tomato mix for vibrant stews and party jollof.", image: "tasty-tom-medium.jpg", inStock: true }
];

// 6. COOKING OILS & BISCUITS
const OILS_AND_SNACKS = [
  { id: 39, name: "frytol (SMALL SACHET) 100ml", category: "Oils & Snacks", price: 3.00, popular: false, description: "100ml Frytol vegetable cooking oil sachet—handy for frying eggs or single meals.", image: "frytol-100ml.jpg", inStock: true },
  { id: 40, name: "frytol (MEDIUM SACHET) 450ml", category: "Oils & Snacks", price: 12.00, popular: false, description: "450ml medium refill pouch of pure, cholesterol-free Frytol vegetable oil.", image: "frytol-450ml.jpg", inStock: true },
  { id: 41, name: "frytol (BIG SACHET) 900ml", category: "Oils & Snacks", price: 25.00, popular: true, description: "900ml big refill pouch of Frytol cooking oil for everyday frying and stews.", image: "frytol-900ml.jpg", inStock: true },
  { id: 42, name: "orkide Sunflower Oil 900ml", category: "Oils & Snacks", price: 33.00, popular: false, description: "900ml bottle of light, heart-friendly Orkide refined sunflower cooking oil.", image: "orkide-oil-900ml.jpg", inStock: true },
  { id: 43, name: "orkide Sunflower oil 2L", category: "Oils & Snacks", price: 70.00, popular: false, description: "2-liter gallon of Orkide sunflower oil—long-lasting value for heavy cooking.", image: "orkide-oil-2l.jpg", inStock: true },
  { id: 44, name: "piccadilly COREEN BISCUIT", category: "Oils & Snacks", price: 23.50, popular: false, description: "Crunchy, sweet Piccadilly Coreen biscuits—great snack pack for hostel study breaks.", image: "piccadilly-coreen-biscuit.jpg", inStock: true }
];

// 7. AUTO-COMBINER
const MENU_ITEMS = [
  ...DAIRY_AND_BEVERAGES,
  ...RICE_AND_NOODLES,
  ...CANNED_AND_TOMATO,
  ...OILS_AND_SNACKS
];
