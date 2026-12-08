// All words and data for the home page live here, so copy can change without touching layout.
// The brand name is a working name until the trademark and domain checks are done.

export const brand = {
  name: "Lagan",
  descriptor: "Weddings in the Himalaya",
  meaning: "Lagan is the auspicious hour chosen for a wedding.",
};

export type SceneKind = "panorama" | "basecamp" | "village" | "stupa" | "courtyard" | "valley" | "ridge";
export type SceneTone = "dawn" | "rose" | "gold" | "dusk" | "night" | "day";

export type Credit = {
  author: string;
  license: string;
  licenseUrl: string;
  /** The photograph's page on Wikimedia Commons. */
  source: string;
};

export type Photo = {
  /** Path under /public/photos once a licensed photo is in place. Null shows our own artwork. */
  src: string | null;
  alt: string;
  /** What the photograph shows, in a few words. Used in the credits list. */
  brief: string;
  /** Our own artwork, shown only while src is null. */
  scene: SceneKind;
  tone?: SceneTone;
  flip?: boolean;
  crop?: [number, number];
  /** Which part of the photograph to keep in view when the frame crops it, as a CSS object-position. */
  focus?: string;
  credit?: Credit;
};

const commons = "https://commons.wikimedia.org/wiki/File:";
const bySa = (version: "2.5" | "3.0" | "4.0") => ({
  license: `CC BY-SA ${version}`,
  licenseUrl: `https://creativecommons.org/licenses/by-sa/${version}/`,
});

// Every photograph is from Wikimedia Commons under a Creative Commons licence that allows commercial use
// with credit. The same list, with file names, is kept in public/photos/CREDITS.md.
export const photos = {
  hero: {
    src: "/photos/annapurna-base-camp-night.jpg",
    alt: "Annapurna Base Camp at night: lodge lights below Machhapuchhre under a sky full of stars",
    brief: "Annapurna Base Camp at night",
    scene: "panorama",
    focus: "55% 40%",
    credit: { author: "Mithunkunwar9", ...bySa("4.0"), source: commons + "ABC_night.jpg" },
  },
  basecamp: {
    src: "/photos/annapurna-base-camp-snow.jpg",
    alt: "Annapurna Base Camp under snow, with the south face of Annapurna behind the lodges",
    brief: "Annapurna Base Camp under snow",
    scene: "basecamp",
    flip: true,
    focus: "60% 40%",
    credit: { author: "Samdesherpa", ...bySa("4.0"), source: commons + "Annapurna_Base_Camp_with_snow.jpg" },
  },
  village: {
    src: "/photos/ghandruk-stone-roofs.jpg",
    alt: "The slate roofs and stone houses of Ghandruk on a hillside",
    brief: "Stone houses of Ghandruk",
    scene: "village",
    focus: "40% 70%",
    credit: { author: "Gerd Eichmann", ...bySa("4.0"), source: commons + "Ghandruk-234-Ortsbild-2013-gje.jpg" },
  },
  religious: {
    src: "/photos/lumbini-maya-devi-temple.jpg",
    alt: "The Maya Devi Temple in Lumbini, the birthplace of the Buddha",
    brief: "Maya Devi Temple, Lumbini",
    scene: "stupa",
    focus: "30% 60%",
    credit: { author: "Ricky Partel", ...bySa("4.0"), source: commons + "1_Lumbini,_Maya_Devi_Temple.jpg" },
  },
  heritage: {
    src: "/photos/patan-durbar-square.jpg",
    alt: "Stone and brick temples with tiered roofs in Patan Durbar Square",
    brief: "Patan Durbar Square",
    scene: "courtyard",
    flip: true,
    focus: "70% 55%",
    credit: { author: "Goutam1962", ...bySa("4.0"), source: commons + "Durbar_Square_Patan_Kathmandu_21.jpg" },
  },
  pkgElopement: {
    src: "/photos/annapurna-alpenglow.jpg",
    alt: "First light turning the clouds orange over the peaks at Annapurna Base Camp",
    brief: "First light at Annapurna Base Camp",
    scene: "basecamp",
    tone: "rose",
    crop: [140, 860],
    focus: "35% 50%",
    credit: { author: "Bijaya2043", ...bySa("3.0"), source: commons + "Annapurna_Base_Camp_(1).JPG" },
  },
  pkgVillage: {
    src: "/photos/ghandruk-morning.jpg",
    alt: "Morning in Ghandruk: a stone lodge with Annapurna South behind",
    brief: "Morning in Ghandruk",
    scene: "village",
    tone: "dusk",
    flip: true,
    crop: [780, 820],
    credit: { author: "Utsab Raj Giri", ...bySa("4.0"), source: commons + "Morning_Ghandruk.jpg" },
  },
  pkgEverest: {
    src: "/photos/everest-from-kala-patthar.jpg",
    alt: "Mount Everest seen from Kala Patthar",
    brief: "Everest from Kala Patthar",
    scene: "ridge",
    crop: [380, 860],
    focus: "50% 20%",
    credit: { author: "Pavel Novak", ...bySa("2.5"), source: commons + "Everest_kalapatthar.jpg" },
  },
  whyVillage: {
    src: "/photos/barpak-from-above.jpg",
    alt: "Barpak village in Gorkha seen from above, with slate roofs among terraced fields",
    brief: "Barpak village, Gorkha",
    scene: "panorama",
    tone: "gold",
    flip: true,
    credit: { author: "Krish Dulal", ...bySa("3.0"), source: commons + "Barpak_02.jpg" },
  },
  whyEverest: {
    src: "/photos/everest-from-gokyo-ri.jpg",
    alt: "Mount Everest seen from Gokyo Ri",
    brief: "Everest from Gokyo Ri",
    scene: "ridge",
    tone: "rose",
    flip: true,
    focus: "50% 30%",
    credit: { author: "Rdevany", ...bySa("3.0"), source: commons + "Mt._Everest_from_Gokyo_Ri_November_5,_2012.jpg" },
  },
  closing: {
    src: "/photos/khaptad-stream.jpg",
    alt: "A stream crossing the green meadows of Khaptad National Park, with clouds reflected in the water",
    brief: "Khaptad National Park",
    scene: "valley",
    credit: { author: "Anil Bhatta", ...bySa("4.0"), source: commons + "Khaptad,_Khaptad_National_Park,_Nepal.jpg" },
  },
  langtang: {
    src: "/photos/langtang-kyanjin-gompa.jpg",
    alt: "Kyanjin Gompa village on the valley floor below the snow peaks of Langtang, seen from Kyanjin Ri",
    brief: "Kyanjin Gompa, Langtang",
    scene: "valley",
    focus: "45% 35%",
    credit: { author: "Bcd4e6", ...bySa("4.0"), source: commons + "Kyanjin_Gompa_from_Kyanjin_Ri,_Langtang.jpg" },
  },
  dhorpatan: {
    src: "/photos/dhorpatan-green-morning.jpg",
    alt: "A stream crossing the green meadows of Dhorpatan at sunrise, with mist under the forest",
    brief: "Morning in the Dhorpatan valley",
    scene: "valley",
    focus: "50% 60%",
    credit: { author: "Chillionaire rohit", license: "CC0 1.0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: commons + "Green_morning_from_Dhorpatan.jpg" },
  },
  dhorpatanPeaks: {
    src: "/photos/dhorpatan-peaks-sunset.jpg",
    alt: "Snow peaks lit by the evening sun above the clouds, seen from Dhorpatan",
    brief: "Snow peaks from Dhorpatan",
    scene: "valley",
    focus: "50% 35%",
    credit: { author: "Nirojsedhai", ...bySa("4.0"), source: commons + "Annapurna_Mountain_Range_from_Dhorpatan_hunting_reserve.jpg" },
  },
  tharu: {
    src: "/photos/sauraha-river-canoe.jpg",
    alt: "A boatman poling a dugout canoe across the river at Sauraha, Chitwan",
    brief: "Dugout canoe at Sauraha, Chitwan",
    scene: "valley",
    focus: "60% 55%",
    credit: { author: "Rajivkilanashrestha", ...bySa("4.0"), source: commons + "Sauraha_boating.jpg" },
  },
  tharuMist: {
    src: "/photos/sauraha-misty-morning.jpg",
    alt: "A canoe in thick morning mist on the river at Sauraha",
    brief: "Misty morning at Sauraha",
    scene: "valley",
    focus: "60% 60%",
    credit: { author: "Myself Roman", ...bySa("4.0"), source: commons + "Misty_Morning_at_sauraha.jpg" },
  },
  tharuDawn: {
    src: "/photos/sauraha-dawn.jpg",
    alt: "The sun low over the river at Sauraha, its light reflected on the water",
    brief: "Dawn at Sauraha",
    scene: "valley",
    focus: "50% 50%",
    credit: { author: "Monika sharma 11", ...bySa("4.0"), source: commons + "Dawn_(Sauraha).jpg" },
  },
  pashupatinath: {
    src: "/photos/pashupatinath-evening-aarti.jpg",
    alt: "The evening lamp ceremony on the bank of the Bagmati at Pashupatinath, with crowds on the steps under the lights",
    brief: "Evening aarti at Pashupatinath",
    scene: "stupa",
    focus: "55% 50%",
    credit: { author: "Dipa Pandey", ...bySa("4.0"), source: commons + "Evening_Arati_at_Pashupatinath_Temple_(10).jpg" },
  },
  monastery: {
    src: "/photos/namobuddha-monastery.jpg",
    alt: "The golden roofs of Thrangu Tashi Yangtse Monastery at Namobuddha against a clear sky",
    brief: "Thrangu Tashi Yangtse Monastery, Namobuddha",
    scene: "stupa",
    focus: "50% 40%",
    credit: { author: "Bijay Chaurasia", ...bySa("4.0"), source: commons + "Thrangu_Tashi_Yangtse_Monastery-IMG_3008-Pano.jpg" },
  },
  monasteryKopan: {
    src: "/photos/kopan-monastery.jpg",
    alt: "The main hall of Kopan Monastery above a round brick courtyard and lawns",
    brief: "Kopan Monastery, Kathmandu",
    scene: "stupa",
    focus: "50% 45%",
    credit: { author: "Rajeev Bista", ...bySa("3.0"), source: commons + "Kopan_Gumba.JPG" },
  },
  kathmanduDurbar: {
    src: "/photos/kathmandu-nasal-chowk.jpg",
    alt: "Nasal Chowk, the main courtyard of the old royal palace at Kathmandu Durbar Square, with its tiered towers",
    brief: "Nasal Chowk, Kathmandu Durbar Square",
    scene: "courtyard",
    focus: "35% 45%",
    credit: { author: "Mahalaxmi silwal", ...bySa("3.0"), source: commons + "Nasalchwok_by_Mahalaxmi_silwal_16.JPG" },
  },
  kathmanduTaleju: {
    src: "/photos/kathmandu-taleju-temple.jpg",
    alt: "The tiered roofs of Taleju Temple at Kathmandu Durbar Square",
    brief: "Taleju Temple, Kathmandu Durbar Square",
    scene: "courtyard",
    focus: "50% 40%",
    credit: { author: "Aayusha Dangol", ...bySa("4.0"), source: commons + "Taleju_Bhawani_Temple_Kathmandu_Durbar_Square.jpg" },
  },
  bhaktapur: {
    src: "/photos/bhaktapur-durbar-square.jpg",
    alt: "Bhaktapur Durbar Square in late afternoon light, with its temples and the long brick palace",
    brief: "Bhaktapur Durbar Square",
    scene: "courtyard",
    focus: "35% 45%",
    credit: { author: "Nirajan pant", ...bySa("4.0"), source: commons + "A_glimpse_of_Bhaktapur_Durbar_Square.jpg" },
  },
  bhaktapurPalace: {
    src: "/photos/bhaktapur-palace.jpg",
    alt: "The palace front and temples of Bhaktapur Durbar Square under evening clouds",
    brief: "Palace front, Bhaktapur Durbar Square",
    scene: "courtyard",
    focus: "50% 50%",
    credit: { author: "Bijaya2043", ...bySa("4.0"), source: commons + "Bhaktapur_Dubar_Square-_MG_4026.jpg" },
  },
  dhulikhel: {
    src: "/photos/dhulikhel-himalaya-view.jpg",
    alt: "The Himalayan range along the horizon beyond green hills, seen from a balcony in Dhulikhel",
    brief: "The Himalaya from Dhulikhel",
    scene: "valley",
    focus: "40% 100%",
    credit: { author: "Saddam19", ...bySa("4.0"), source: commons + "Panoramic_view_of_the_Great_Himalayan_Range_1_from_Dhulikhel,_Nepal_in_2025.jpg" },
  },
  dhulikhelDawn: {
    src: "/photos/dhulikhel-dawn.jpg",
    alt: "Dawn colours over layered hills at Dhulikhel",
    brief: "Dawn at Dhulikhel",
    scene: "valley",
    focus: "50% 50%",
    credit: { author: "Prayashh1", ...bySa("4.0"), source: commons + "Dawn_at_Dhulikhel.jpg" },
  },
  nagarkot: {
    src: "/photos/nagarkot-himalaya-ridge.jpg",
    alt: "A grassy ridge with pines at Nagarkot, with the Langtang and Jugal Himal ranges behind",
    brief: "Langtang and Jugal Himal from Nagarkot",
    scene: "valley",
    focus: "50% 45%",
    credit: { author: "Carlosdfox", ...bySa("4.0"), source: commons + "Langtang_and_jugal_range_of_himalayas_seen_from_Nagarkot.jpg" },
  },
} satisfies Record<string, Photo>;

export const nav = [
  { label: "Places", href: "/#places" },
  { label: "Packages", href: "/packages" },
  { label: "How it works", href: "/#how" },
  { label: "Why Nepal", href: "/#why-nepal" },
  { label: "Questions", href: "/#questions" },
];

export const hero = {
  eyebrow: "Destination weddings in Nepal",
  titleLead: "Marry in the",
  titleAccent: "Himalaya.",
  sub: "One price, one team, every guest looked after. From a sunrise vow at base camp to three days in a mountain village.",
  primary: { label: "Browse packages", href: "/packages" },
  secondary: { label: "See the five ways", href: "#places" },
};

export const search = {
  anywhere: "Anywhere in Nepal",
  type: ["Any wedding", "Elopement for two", "Village wedding", "Blessing or vow ceremony", "Courtyard wedding", "Hilltop resort wedding"],
  month: ["Any month", "March", "April", "May", "September", "October", "November"],
  guests: ["Just us", "Up to 10", "10 to 40", "40 to 80", "80 or more"],
};

// Places named on the moving band under the first screen.
export const placeBand = [
  "Annapurna Base Camp",
  "Ghandruk",
  "Barpak",
  "Namche",
  "Lumbini",
  "Patan",
  "Dhorpatan",
  "Bhaktapur",
  "Chitwan",
  "Pashupatinath",
  "Nagarkot",
  "Dhulikhel",
  "Langtang",
];

export const manifesto = {
  eyebrow: "Nepal, without the guesswork",
  lead: "You choose the place.",
  rest: "We find the lama, charter the helicopter and house every guest. You know the cost on day one.",
};

export const pledges = [
  { title: "One fixed price", body: "Every item listed before you pay. Nothing added later." },
  { title: "One team on the ground", body: "A named coordinator from your first call to your last day." },
  { title: "Every guest looked after", body: "Arrivals, rooms and transfers handled for all of them." },
  { title: "Fair to the hosts", body: "Each package states what the village receives." },
];

export const packagesNote =
  "Prices are indicative for the 2027 season. Your quote lists every item and fixes the total before you pay.";

export const steps = [
  { title: "Choose your place and package", body: "Pick a setting and a package that fits your guest count. Every price shows what it covers." },
  { title: "Meet your coordinator", body: "A video call with someone who has stood where you will stand, in your own time zone." },
  { title: "Choose your ceremony and team", body: "Hindu, Buddhist, Gurung or symbolic. Pick your photographer, music and menu from people we know." },
  { title: "Arrive and celebrate", body: "We meet you and your guests at the airport. From there, the days are ours to run." },
];

export const audience = {
  title: "For couples who want Nepal without the guesswork.",
  body: "You should not have to find a lama, charter a helicopter or house forty guests in a village from the other side of the world. You choose the place. We do the rest, and you know the cost on day one.",
};

export const whyNepal = {
  title: "Two weddings that showed what Nepal can be",
  intro: "We did not organise either of them. They are why we started.",
  items: [
    {
      date: "December 2026",
      title: "A village wedding the whole country watched",
      body: "Nepal's Home Minister married on a ridge above Barpak in Gorkha, and the village lodged more than 250 guests in its own homes. It showed that a remote village can host a wedding no hotel can match.",
      source: { label: "Kathmandu Post", href: "https://kathmandupost.com/national/2026/12/02/home-minister-s-wedding-puts-remote-gorkha-village-in-the-spotlight" },
      photo: "whyVillage" as const,
    },
    {
      date: "May 2005",
      title: "Vows on top of the world",
      body: "Pem Dorjee Sherpa and Moni Mulepati married on the summit of Everest, the first couple to do so. Nobody needs to climb that high, but the mountain has been a place for promises ever since.",
      source: { label: "Wikipedia", href: "https://en.wikipedia.org/wiki/Pem_Dorjee_Sherpa" },
      photo: "whyEverest" as const,
    },
  ],
};

export const compare = {
  title: "Planning it yourself, or planning with us",
  ours: "With " + brand.name,
  theirs: "On your own, from abroad",
  rows: [
    {
      topic: "Choosing the place",
      theirs: "Read blogs and tour sites, guess what a village or a base camp is really like, or fly out to look.",
      ours: "Scouted places on film, each with its capacity, season, altitude and price.",
    },
    {
      topic: "Permissions",
      theirs: "Work out which park office, temple trust, village committee or helicopter operator must agree.",
      ours: "Permits, community agreements and site permissions obtained by us and listed in your package.",
    },
    {
      topic: "The ceremony",
      theirs: "Find a priest, lama or village elder and agree the rituals across a language gap.",
      ours: "A Hindu, Buddhist, Gurung or symbolic ceremony, explained to your guests.",
    },
    {
      topic: "The team",
      theirs: "Hire a photographer, decorator, cooks and musicians one by one, with few reviews to go on.",
      ours: "One vetted team per place at a published price, with a backup for each role.",
    },
    {
      topic: "Your guests",
      theirs: "Book flights, jeeps and rooms for everyone and answer every question yourself.",
      ours: "Each guest gets a page with travel details. We handle arrivals, rooms and transfers.",
    },
    {
      topic: "Weather and altitude",
      theirs: "Learn about mountain flights and what happens when one is cancelled.",
      ours: "Buffer days, a covered backup space, and oxygen where the height calls for it.",
    },
    {
      topic: "Contracts and payments",
      theirs: "Send deposits abroad to several vendors, each with its own terms.",
      ours: "One contract and one price, paid in stages.",
    },
    {
      topic: "The wedding days",
      theirs: "Run the timetable yourself in a place you have never seen.",
      ours: "A named coordinator on site from your arrival to your departure.",
    },
  ],
};

export const faqs = [
  {
    q: "How does it work?",
    a: "You choose a place and a package, meet your coordinator on a video call, and choose your ceremony and team. We send an itemised quote with a fixed total. Once you reserve, we arrange everything, and we are with you on the ground from arrival to departure.",
  },
  {
    q: "What does the price include?",
    a: "Each package lists every item: the place and its permissions, the ceremony, the team, food, guests' rooms, transport in Nepal, coordination and the contribution to the host community. International flights, visas and travel insurance are not included.",
  },
  {
    q: "Will our marriage be legally recognised at home?",
    a: "By default the ceremony is symbolic: a real ceremony led by a priest, a lama or village elders, without civil registration. Many couples complete the paperwork at home. If you want to register the marriage in Nepal, your coordinator will explain the steps on your first call.",
  },
  {
    q: "Is the altitude safe for us and our guests?",
    a: "Guests who stay overnight are kept at about 3,000 metres or lower. Base camp ceremonies are short landings for the couple and a few people, with oxygen on board. Your coordinator goes through the health notes with you before you book.",
  },
  {
    q: "What happens if weather closes a road or cancels a flight?",
    a: "Every schedule has buffer days. If a helicopter cannot fly, the ceremony moves to the next clear morning within your trip, and every place has a named backup. The terms are in your quote before you pay.",
  },
  {
    q: "When is the best time of year?",
    a: "March to May and October to November suit most places, with clear skies and open roads. Mustang lies in a rain shadow and stays largely dry in summer. The tea hills of Ilam are at their best from October to January.",
  },
  {
    q: "Do you look after our guests?",
    a: "Yes. Guests get their own page with the schedule and travel details. We meet them at the airport and arrange rooms and transfers, and we can add an Everest flight, a safari or a short trek around the wedding.",
  },
  {
    q: "Can the two of us elope with no guests?",
    a: "Yes. The base camp ceremonies and the vow ceremonies at monasteries and heritage courtyards are made for two people, with a photographer and the person who leads the ceremony.",
  },
];

export const closing = {
  title: "Your wedding in the Himalaya starts with one call.",
  body: "Tell us the month and the number of guests. A coordinator will come back with places that fit.",
};

export const footer = {
  blurb: brand.meaning + " We arrange weddings across Nepal for couples from around the world, and for Nepalis at home and abroad.",
  offices: "Kathmandu, with contacts in the United States and Australia",
};
