/**
 * Zentrale Datenquelle für Speisekarte, Getränkekarte und Mittagsmenü.
 * Preise/Texte hier anpassen – die Seiten rendern sich automatisch daraus
 * (siehe js/render-menu.js). Tags: "vegan" | "vegetarian" | "gf" | "fish" | "meat"
 */

const RESTAURANT_INFO = {
  name: "Masala Art",
  claim: "Authentisches indisches Restaurant – Catering | Event | Kochkurs",
  owner: "Vikram Singh",
  street: "Nordbergstraße 10",
  zipCity: "74076 Heilbronn",
  phone: "+49 7131 4050 568",
  phoneHref: "+4971314050568",
  mobile: "+49 151 751 007 05",
  mobileHref: "+4915175100705",
  email: "info@masala-art.de",
  vatId: "DE326910427",
  social: {
    facebook: "https://www.facebook.com/", // TODO: echten Facebook-Link eintragen
    instagram: "https://www.instagram.com/", // TODO: echten Instagram-Link eintragen
    tiktok: "https://www.tiktok.com/" // TODO: echten TikTok-Link eintragen
  }
};

const OPENING_HOURS = [
  { day: "Montag – Freitag", time: "11:30 – 14:00 Uhr (Mittagstisch)" },
  { day: "Montag – Freitag", time: "17:30 – 22:00 Uhr (Abendessen)" },
  { day: "Samstag", time: "17:30 – 22:00 Uhr (nur Abendessen)" },
  { day: "Sonntag", time: "geschlossen" }
];

/* ================= SPEISEKARTE ================= */
const FOOD_MENU = [
  {
    id: "vorspeisen",
    title: "Vorspeisen",
    description: "Alle Vorspeisen sind glutenfrei und werden mit Joghurt-Minze-Koriander-Dip sowie Aprikosen-Tamarinden-Dip serviert.",
    items: [
      { name: "Papad", desc: "Knusprige Linsenfladen", price: "3,80", tags: ["gf", "vegan"] },
      { name: "Pakora Kartoffel", desc: "Frittierte Kartoffel in würzigem Kichererbsenteig", price: "8,80", tags: ["gf", "vegan"] },
      { name: "Pakora Paneer", desc: "Frittierter indischer Hüttenkäse in würzigem Kichererbsenteig", price: "8,80", tags: ["gf", "vegetarian"] },
      { name: "Pakora Zwiebel", desc: "Frittierte Zwiebeln in würzigem Kichererbsenteig", price: "8,80", tags: ["gf", "vegan"] },
      { name: "Paneer Tikka Hariyali", desc: "Marinierter indischer Hüttenkäse im Tandoor gebraten", price: "8,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Tikka Malai", desc: "Marinierter indischer Hüttenkäse im Tandoor gebraten", price: "8,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Tikka Tandoori", desc: "Marinierter indischer Hüttenkäse im Tandoor gebraten", price: "8,80", tags: ["gf", "vegetarian"] },
      { name: "Murgh Tikka Hariyali", desc: "Mariniertes Hähnchen im Tandoor gebraten", price: "9,80", tags: ["gf", "meat"] },
      { name: "Murgh Tikka Malai", desc: "Mariniertes Hähnchen im Tandoor gebraten", price: "9,80", tags: ["gf", "meat"] },
      { name: "Murgh Tikka Tandoori", desc: "Mariniertes Hähnchen im Tandoor gebraten", price: "9,80", tags: ["gf", "meat"] }
    ]
  },
  {
    id: "suppen",
    title: "Suppen",
    description: "Glutenfrei, serviert mit Linsenfladen.",
    items: [
      { name: "Daal Shorba", desc: "Linsensuppe mit Gewürzen aromatisiert", price: "4,80", tags: ["gf", "vegan"] },
      { name: "Tamatar Dhaniya Shorba", desc: "Cremige Tomatensuppe mit Koriander aromatisiert", price: "4,80", tags: ["gf", "vegetarian"] },
      { name: "Murgh Yakhni", desc: "Cremige Hähnchensuppe mit rustikaler Gewürzmischung", price: "4,80", tags: ["gf", "meat"] }
    ]
  },
  {
    id: "vegan",
    title: "Hauptspeisen – Vegan",
    description: "Glutenfrei, Reis nicht enthalten.",
    items: [
      { name: "Aloo", desc: "Gebratene Babykartoffeln in Masala-Soße", price: "12,80", tags: ["gf", "vegan"] },
      { name: "Chana", desc: "Kichererbsen mit Babykartoffeln in Masala-Soße", price: "12,80", tags: ["gf", "vegan"] },
      { name: "Dal Tadka", desc: "Curried Linsen aromatisiert mit Kreuzkümmel", price: "12,80", tags: ["gf", "vegan"] },
      { name: "Rajma", desc: "Kidneybohnen in Tomatensoße", price: "12,80", tags: ["gf", "vegan"] },
      { name: "Bhindi", desc: "Gebratene Okra mit verschiedenen Gewürzen", price: "13,80", tags: ["gf", "vegan"] },
      { name: "Sabz Jalfrezi", desc: "Gebratenes Gemüse in würziger Soße", price: "13,80", tags: ["gf", "vegan"] }
    ]
  },
  {
    id: "vegetarisch",
    title: "Hauptspeisen – Lacto-Vegetarisch",
    description: "Glutenfrei, Reis nicht enthalten.",
    items: [
      { name: "Khumb-Makai", desc: "Pilz und Mais in milder curried Korma-Soße", price: "13,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Kadahi", desc: "Indischer Hüttenkäse in Kadahi-Soße", price: "14,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Lababdar", desc: "Indischer Hüttenkäse in Lababdar-Soße", price: "14,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Masala", desc: "Indischer Hüttenkäse in Masala-Soße", price: "14,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Nilgiri Korma", desc: "Indischer Hüttenkäse in Nilgiri-Korma-Soße", price: "14,80", tags: ["gf", "vegetarian"] },
      { name: "Paneer Palak", desc: "Indischer Hüttenkäse in Spinat-Soße", price: "14,80", tags: ["gf", "vegetarian"] }
    ]
  },
  {
    id: "fisch-fleisch",
    title: "Hauptspeisen – Fisch und Fleisch",
    description: "Glutenfrei, Reis nicht enthalten.",
    items: [
      { name: "Machi Goan", desc: "Viktoriabarschfilet in Goan-Soße", price: "15,80", tags: ["gf", "fish"] },
      { name: "Machi Madras", desc: "Viktoriabarschfilet in Madras-Soße", price: "15,80", tags: ["gf", "fish"] },
      { name: "Machi Masala", desc: "Viktoriabarschfilet in Masala-Soße", price: "15,80", tags: ["gf", "fish"] },
      { name: "Murgh Chettinad", desc: "Hähnchenoberkeule in Chettinad-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Goan", desc: "Hähnchenoberkeule in Goan-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Kadahi", desc: "Hähnchenoberkeule in Kadahi-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Korma", desc: "Hähnchenoberkeule in Korma-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Lababdar", desc: "Hähnchenoberkeule in Lababdar-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Madras", desc: "Hähnchenoberkeule in Madras-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Masala", desc: "Hähnchenoberkeule in Masala-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Makhani / Butter Chicken", desc: "Hähnchenoberkeule in Makhani-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Nilgiri Korma", desc: "Hähnchenoberkeule in Nilgiri-Korma-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Murgh Palak", desc: "Hähnchenoberkeule in Palak-Soße", price: "14,80", tags: ["gf", "meat"] },
      { name: "Gosht Kadahi", desc: "Lammkeule in Kadahi-Soße", price: "16,80", tags: ["gf", "meat"] },
      { name: "Gosht Masala", desc: "Lammkeule in Masala-Soße", price: "16,80", tags: ["gf", "meat"] },
      { name: "Gosht Nilgiri Korma", desc: "Lammkeule in Nilgiri-Korma-Soße", price: "16,80", tags: ["gf", "meat"] },
      { name: "Gosht Palak", desc: "Lammkeule in Palak-Soße", price: "16,80", tags: ["gf", "meat"] },
      { name: "Gosht Roganjosh", desc: "Lammkeule in Roganjosh-Soße", price: "16,80", tags: ["gf", "meat"] }
    ]
  },
  {
    id: "brote",
    title: "Brote",
    description: "Indisches Fladenbrot, im Tandoor oder in der Pfanne gebacken.",
    items: [
      { name: "Parantha Bockshornklee", desc: "", price: "4,20", tags: ["vegetarian"] },
      { name: "Parantha Natur", desc: "", price: "4,20", tags: ["vegan"] },
      { name: "Gefülltes Parantha – Indischer Hüttenkäse", desc: "", price: "5,20", tags: ["vegetarian"] },
      { name: "Gefülltes Parantha – Kartoffel", desc: "", price: "5,20", tags: ["vegan"] },
      { name: "Tandoori Roti Butter", desc: "", price: "3,20", tags: ["vegetarian"] },
      { name: "Tandoori Roti Natur", desc: "", price: "3,20", tags: ["vegan"] },
      { name: "Naan Butter", desc: "", price: "3,20", tags: ["vegetarian"] },
      { name: "Naan Knoblauch", desc: "", price: "3,20", tags: ["vegan"] },
      { name: "Naan Natur", desc: "", price: "3,20", tags: ["vegan"] }
    ]
  },
  {
    id: "reis",
    title: "Reis",
    description: "Basmatireis als Beilage oder Hauptgericht.",
    items: [
      { name: "Chaawal", desc: "Gedämpfter Basmati-Reis", price: "2,80", tags: ["gf", "vegan"] },
      { name: "Khushka", desc: "Aromatisierter Basmati-Reis mit Kreuzkümmel und Kurkuma", price: "4,80", tags: ["gf", "vegan"] },
      { name: "Hyderabadi Biryani Gemüse", desc: "mit Joghurtsoße", price: "15,80", tags: ["gf", "vegetarian"] },
      { name: "Hyderabadi Biryani Hähnchen", desc: "mit Joghurtsoße", price: "15,80", tags: ["gf", "meat"] },
      { name: "Hyderabadi Biryani Lamm", desc: "mit Joghurtsoße", price: "15,80", tags: ["gf", "meat"] }
    ]
  },
  {
    id: "beilagen",
    title: "Beilagen",
    description: "",
    items: [
      { name: "Kachumber", desc: "Indischer Salat (Mais, Kirschtomaten, Gurke, rote Zwiebeln) mit Zitronenhonig-Dressing", price: "5,80", tags: ["gf", "vegan"] },
      { name: "Raita Gurke", desc: "Joghurt mit Gewürzmischung und Gurke", price: "4,20", tags: ["gf", "vegetarian"] },
      { name: "Raita Natur", desc: "Joghurt mit Gewürzmischung", price: "4,20", tags: ["gf", "vegetarian"] }
    ]
  },
  {
    id: "nachtisch",
    title: "Nachtisch",
    description: "",
    items: [
      { name: "Gulab Jamun", desc: "Frittierte „Khoya“-Bällchen in Zuckersirup", price: "4,80", tags: ["vegetarian"] },
      { name: "Ras Malai", desc: "Käsekuchen mit Kondensmilch", price: "4,80", tags: ["vegetarian"] }
    ]
  }
];

/* ================= GETRÄNKEKARTE ================= */
const DRINKS_MENU = [
  {
    id: "alkoholfrei",
    title: "Alkoholfrei",
    description: "",
    items: [
      { name: "Coca-Cola Regular", desc: "0,33 l", price: "3,80" },
      { name: "Coca-Cola Mezzomix", desc: "0,33 l", price: "3,80" },
      { name: "Coca-Cola Sprite", desc: "0,33 l", price: "3,80" },
      { name: "Coca-Cola Zero", desc: "0,33 l", price: "3,80" },
      { name: "Teinacher Genuss Limonade Johannisbeere", desc: "0,33 l", price: "3,80" },
      { name: "Teinacher Genuss Limonade Rhabarber", desc: "0,33 l", price: "3,80" },
      { name: "Teinacher Genuss Limonade Zitrone", desc: "0,33 l", price: "3,80" },
      { name: "Lassi Mango", desc: "0,33 l – frisches Joghurtgetränk mit Mango", price: "3,80" },
      { name: "Lassi Masala", desc: "0,33 l – frisches Joghurtgetränk mit hausgemachter Gewürzmischung", price: "3,80" },
      { name: "Lassi Salzig", desc: "0,33 l", price: "3,80" },
      { name: "Lassi Süß", desc: "0,33 l", price: "3,80" },
      { name: "Dinkelacker 0,0%", desc: "0,33 l, alkoholfrei", price: "3,80" },
      { name: "Sanwald Sport", desc: "0,5 l", price: "4,80" },
      { name: "Indische Mocktails – AamRas", desc: "0,33 l – Ananas-Mango-Saft mit Gewürzmischung", price: "6,20" },
      { name: "Indische Mocktails – Lemon Soda", desc: "0,33 l – hausgemachte Limonade mit Gewürzmischung", price: "6,20" },
      { name: "Vaihinger Fruchtsaft", desc: "0,3 l – Ananas / Apfel / Mango / Orange", price: "4,20" },
      { name: "Fruchtsaft Schorle", desc: "0,4 l – Ananas / Apfel / Mango / Orange", price: "4,20" },
      { name: "Teinacher Mineralwasser", desc: "0,25 l – Classic / Medium / Naturell", price: "2,80" },
      { name: "Teinacher Mineralwasser", desc: "0,75 l – Classic / Medium / Naturell", price: "6,20" }
    ]
  },
  {
    id: "alkoholisch",
    title: "Alkoholische Getränke",
    description: "",
    items: [
      { name: "Dinkelacker CD Pils", desc: "0,5 l", price: "4,80" },
      { name: "Dinkelacker Natur Radler", desc: "0,5 l", price: "4,80" },
      { name: "Kingfisher", desc: "0,33 l – indisches Premium-Lagerbier", price: "4,80" },
      { name: "Sanwald Weizen", desc: "0,5 l", price: "4,80" },
      { name: "Heilbronner Weine", desc: "0,25 l – Rosé / Rot / Weiß", price: "6,20" },
      { name: "Sula Indische Weine", desc: "0,25 l – Rosé / Rot / Weiß", price: "6,20" },
      { name: "Weinschorle", desc: "0,25 l – Rosé / Rot / Weiß", price: "5,80" },
      { name: "Cocktails", desc: "Cosmopolitan / Old Fashioned / Whiskey Sour", price: "6,80" },
      { name: "Old Monk", desc: "4 cl – indischer dunkler Rum", price: "4,20" }
    ]
  },
  {
    id: "heissgetraenke",
    title: "Heiße Getränke",
    description: "",
    items: [
      { name: "Masala Chai", desc: "Schwarzer Tee mit Milch gekocht", price: "4,80" },
      { name: "Indischer Kaffee", desc: "Instantkaffee mit Milch gekocht", price: "4,80" },
      { name: "Mandelmilch", desc: "Aromatisierte Milch mit Mandeln und Safran", price: "4,80" },
      { name: "Espresso", desc: "", price: "2,80" },
      { name: "Espresso Doppelt", desc: "", price: "3,80" }
    ]
  }
];

/* ================= MITTAGSMENÜ ================= */
const LUNCH_MENU = [
  { day: "Montag", name: "Gemüse Curry", desc: "mit Beilage nach Wahl (Brot oder Reis)", price: "9,80", tags: ["vegetarian", "gf"] },
  { day: "Dienstag", name: "Vegan Curry", desc: "mit Beilage nach Wahl (Brot oder Reis)", price: "9,80", tags: ["vegan", "gf"] },
  { day: "Mittwoch", name: "Hähnchen Curry", desc: "mit Beilage nach Wahl (Brot oder Reis)", price: "9,80", tags: ["gf"] },
  { day: "Donnerstag", name: "Curried Linsen", desc: "mit Beilage nach Wahl (Brot oder Reis)", price: "9,80", tags: ["vegan", "gf"] },
  { day: "Freitag", name: "Aromatischer Basmati-Reis", desc: "mit Gemüse oder Hähnchen, serviert mit Joghurtsoße", price: "9,80", tags: ["gf"] }
];

/* ================= ERLEBNISSE / EVENTS ================= */
const EXPERIENCES = [
  { name: "Mango Lassi Stand", desc: "Mango Lassi als frisches Joghurtgetränk – ideal für Feiern und Sommer-Events.", price: "3,20 € / Gast" },
  { name: "Masala Puffs", desc: "Gefüllte Blätterteigtaschen mit würziger Füllung – der perfekte Snack für Ihr Event.", price: "1,80 € / Gast" },
  { name: "Monatliches Buffet", desc: "Das monatliche Buffet passt, wenn Genuss und Flexibilität zusammenkommen sollen. Dauer: 3 Std., mehrere Termine im Monat.", price: "29,80 € / Gast", cta: true }
];
