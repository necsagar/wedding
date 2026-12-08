// All words and data for the home page live here, so copy can change without touching layout.
// The brand name is a working name until the trademark and domain checks are done.

export const brand = {
  name: "Lagan",
  descriptor: "Weddings in the Himalaya",
  meaning: "Lagan is the auspicious hour chosen for a wedding.",
};

export type SceneKind = "panorama" | "basecamp" | "village" | "stupa" | "courtyard" | "valley" | "ridge";
export type SceneTone = "dawn" | "rose" | "gold" | "dusk" | "night" | "day";

export type Photo = {
  /** Path under /public/photos once a licensed photo is in place. Null shows our own artwork. */
  src: string | null;
  alt: string;
  /** What the final photograph must show. Shown on the artwork until the photo arrives. */
  brief: string;
  scene: SceneKind;
  /** Light and direction for the artwork, so two slots never look the same. */
  tone?: SceneTone;
  flip?: boolean;
  /** Part of the artwork to show in a tall slot: left edge and width, out of 1600. */
  crop?: [number, number];
  credit?: string;
};

export const photos = {
  hero: {
    src: null,
    alt: "First light on the Annapurna range above the stone roofs of Ghandruk",
    brief: "Ghandruk at first light, Annapurna South behind",
    scene: "panorama",
  },
  basecamp: {
    src: null,
    alt: "Annapurna Base Camp at sunrise, ringed by snow peaks",
    brief: "Annapurna Base Camp at sunrise",
    scene: "basecamp",
    flip: true,
  },
  village: {
    src: null,
    alt: "Stone houses of a Gurung village with Manaslu on the horizon",
    brief: "Barpak or Ghandruk, stone houses and peaks",
    scene: "village",
  },
  religious: {
    src: null,
    alt: "Butter lamps and prayer flags at a stupa at dusk",
    brief: "Lumbini or Boudhanath, butter lamps at dusk",
    scene: "stupa",
  },
  heritage: {
    src: null,
    alt: "Carved windows and pagoda roofs in Patan Durbar Square at golden hour",
    brief: "Patan Durbar Square at golden hour",
    scene: "courtyard",
    flip: true,
  },
  pkgElopement: {
    src: null,
    alt: "A helicopter landing among snow peaks at dawn",
    brief: "Helicopter at Annapurna Base Camp",
    scene: "basecamp",
    tone: "rose",
    crop: [140, 860],
  },
  pkgVillage: {
    src: null,
    alt: "A village courtyard prepared for a wedding feast",
    brief: "Village courtyard set for a wedding",
    scene: "village",
    tone: "dusk",
    flip: true,
    crop: [780, 820],
  },
  pkgEverest: {
    src: null,
    alt: "Everest and Ama Dablam seen from the ridge above Namche",
    brief: "Everest from Hotel Everest View",
    scene: "ridge",
    crop: [380, 860],
  },
  whyVillage: {
    src: null,
    alt: "The ridge between Barpak and Laprak with Buddha Himal behind",
    brief: "Pusudanda ridge, Gorkha",
    scene: "panorama",
    tone: "gold",
    flip: true,
  },
  whyEverest: {
    src: null,
    alt: "The summit ridge of Everest above the clouds",
    brief: "Everest summit ridge",
    scene: "ridge",
    tone: "rose",
    flip: true,
  },
  closing: {
    src: null,
    alt: "A high meadow under snow peaks in the last light",
    brief: "Khaptad meadows at dusk",
    scene: "valley",
  },
} satisfies Record<string, Photo>;

export const nav = [
  { label: "Places", href: "#places" },
  { label: "Packages", href: "#packages" },
  { label: "How it works", href: "#how" },
  { label: "Why Nepal", href: "#why-nepal" },
  { label: "Questions", href: "#questions" },
];

export const hero = {
  eyebrow: "Destination weddings in Nepal",
  titleLead: "Marry in the",
  titleAccent: "Himalaya.",
  sub: "One price, one team, every guest looked after. From a sunrise vow at base camp to three days in a mountain village.",
  primary: { label: "Browse packages", href: "#packages" },
  secondary: { label: "See the four ways", href: "#places" },
};

export const search = {
  where: ["Anywhere in Nepal", "At base camps", "Bed of mountains", "Religious destinations", "Cultural heritage sites"],
  type: ["Any wedding", "Elopement for two", "Village wedding", "Heritage or lakeside wedding", "Indian wedding", "Vow ceremony"],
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
  "Lower Mustang",
  "Bhaktapur",
  "Khaptad",
  "Ilam",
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

export type Story = {
  id: string;
  kicker: string;
  title: string;
  line: string;
  story: string;
  places: string[];
  party: string;
  photo: keyof typeof photos;
};

export const stories: Story[] = [
  {
    id: "base-camps",
    kicker: "At base camps",
    title: "The highest promise",
    line: "Vows alone among the peaks at sunrise, back with your guests by breakfast.",
    story:
      "You leave Pokhara before dawn. Twenty minutes later the helicopter sets you down inside a ring of peaks, just as the first light reaches the summits. There is no aisle and no audience. There is a lama, a photographer, and the person you came here with.",
    places: ["Annapurna Base Camp", "Everest view, Namche", "Langtang, Kyanjin Gompa", "Tilicho Lake"],
    party: "For 2 to 10 people",
    photo: "basecamp",
  },
  {
    id: "bed-of-mountains",
    kicker: "Bed of mountains",
    title: "A village marries you",
    line: "The whole wedding party lives in a mountain village for two or three days.",
    story:
      "The road ends, and the last part you walk. Stone houses, slate roofs, and a line of snow peaks above them. Your guests sleep in family homes, not hotel rooms. On the wedding morning the mountain is in every window and the drums start in the courtyard.",
    places: ["Ghandruk", "Barpak and Laprak", "Lower Mustang", "Ghalegaun", "Ilam tea hills"],
    party: "For 20 to 80 guests",
    photo: "village",
  },
  {
    id: "religious",
    kicker: "Religious destinations",
    title: "Blessed where faith began",
    line: "Quiet vows and a blessing at a place of pilgrimage.",
    story:
      "Some places have been listening to prayers for more than two thousand years. A monk chants a blessing a short walk from where the Buddha was born. A lama lights butter lamps for the two of you while the city wakes below the stupa. A few people you love, and a promise made quietly.",
    places: ["Lumbini", "Janakpur", "Kathmandu's monasteries", "Muktinath"],
    party: "For the couple and a few guests",
    photo: "religious",
  },
  {
    id: "heritage",
    kicker: "Cultural heritage sites",
    title: "Vows in a royal courtyard",
    line: "A few minutes inside living history, then a Newar feast.",
    story:
      "Late in the afternoon, when the brick turns gold, you step into a courtyard of carved wood and stone that has stood for centuries. Musicians play. You say your vows under windows that craftsmen carved by hand, then walk out through the square as a married couple.",
    places: ["Patan", "Bhaktapur", "Kathmandu Durbar Square", "Bandipur"],
    party: "For the couple and a few guests",
    photo: "heritage",
  },
];

export type Package = {
  no: string;
  name: string;
  place: string;
  guests: string;
  months: string;
  price: string;
  priceNote: string;
  popular?: boolean;
  includes: string[];
  photo: keyof typeof photos;
};

export const packages: Package[] = [
  {
    no: "01",
    name: "Annapurna sunrise elopement",
    place: "Annapurna Base Camp and Ghandruk",
    guests: "2 to 10 guests",
    months: "Mar to May, Oct to Nov",
    price: "USD 4,500",
    priceNote: "from, for two",
    includes: ["Helicopter to base camp at dawn", "Lama or priest, flowers, attire", "Photographer and film", "Dinner in Ghandruk"],
    photo: "pkgElopement",
  },
  {
    no: "02",
    name: "Gurung village wedding",
    place: "Ghandruk or Barpak",
    guests: "20 to 80 guests",
    months: "Apr to May, Oct to Nov",
    price: "USD 8,000",
    priceNote: "from, for 20 guests",
    popular: true,
    includes: ["Homestay rooms for every guest", "Community-led ceremony and dances", "Wedding feast, decor, photo and film", "Transport from Pokhara or Kathmandu"],
    photo: "pkgVillage",
  },
  {
    no: "03",
    name: "Everest view ceremony",
    place: "Hotel Everest View and Namche",
    guests: "2 to 10 guests",
    months: "Mar to May, Oct to Nov",
    price: "On request",
    priceNote: "priced after scouting",
    includes: ["Helicopter from Kathmandu", "Sherpa Buddhist blessing", "Vows at 3,880 m facing Everest", "A night in Namche"],
    photo: "pkgEverest",
  },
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
