// Every package the site sells, with the words and facts for its own page.
// Prices are indicative for the 2027 season. Anything that depends on a permit or on scouting says so.

import type { photos } from "./site";

export type PhotoKey = keyof typeof photos;

export type CategoryId = "himalaya" | "village" | "religious" | "courtyard" | "scenic";

export type Category = {
  id: CategoryId;
  /** Short name used on filters and labels. */
  label: string;
  /** The selling story, in a few words. */
  title: string;
  line: string;
  story: string;
  places: string[];
  party: string;
  photo: PhotoKey;
  /** Side of the screen the words sit on, chosen so they do not cover the subject of the photograph. */
  side: "left" | "right";
};

export const categories: Category[] = [
  {
    id: "himalaya",
    label: "Himalaya",
    title: "The highest promise",
    line: "Vows alone among the peaks at sunrise, back with your guests by breakfast.",
    story:
      "You leave before dawn. Minutes later the helicopter sets you down inside a ring of peaks, just as the first light reaches the summits. There is no aisle and no audience. There is a lama, a photographer, and the person you came here with.",
    places: ["Annapurna Base Camp", "Everest view, Syangboche", "Langtang, Kyanjin Gompa"],
    party: "For 2 to 10 people",
    photo: "basecamp",
    side: "left",
  },
  {
    id: "village",
    label: "Villages",
    title: "A village marries you",
    line: "The whole wedding party lives in a village for a few days.",
    story:
      "The road ends, and the last part you walk. Stone houses and slate roofs in the hills, painted mud walls on the plains. Your guests sleep in family homes, not hotel rooms. On the wedding morning the drums start in the courtyard and the whole village comes.",
    places: ["Ghandruk", "Barpak", "Dhorpatan", "Tharu villages of Chitwan"],
    party: "For 10 to 100 guests",
    photo: "village",
    side: "right",
  },
  {
    id: "religious",
    label: "Religious places",
    title: "Blessed where faith began",
    line: "Quiet vows and a blessing at a place of pilgrimage.",
    story:
      "Some places have been listening to prayers for more than two thousand years. A monk chants a blessing a short walk from where the Buddha was born. A priest lights the evening lamps beside the Bagmati. A few people you love, and a promise made quietly.",
    places: ["Lumbini", "Pashupatinath", "Kopan and Namobuddha monasteries"],
    party: "For the couple and a few guests",
    photo: "religious",
    side: "right",
  },
  {
    id: "courtyard",
    label: "Royal courtyards",
    title: "Vows in a royal courtyard",
    line: "A few minutes inside living history, then a Newar feast.",
    story:
      "Late in the afternoon, when the brick turns gold, you step into a courtyard of carved wood and stone that has stood for centuries. Musicians play. You say your vows under windows that craftsmen carved by hand, then walk out through the square as a married couple.",
    places: ["Patan Durbar Square", "Kathmandu Durbar Square", "Bhaktapur Durbar Square"],
    party: "For 2 to 40 guests",
    photo: "heritage",
    side: "left",
  },
  {
    id: "scenic",
    label: "Scenic hills",
    title: "A balcony over the Himalaya",
    line: "A hilltop resort near Kathmandu, with the whole range beyond the terrace.",
    story:
      "An hour from the airport the road climbs out of the valley to a ridge. At dawn a long line of snow peaks turns pink beyond the terrace, and your guests watch it with tea in hand. The ceremony, the dinner and the rooms are in one place, so grandparents and children share every hour.",
    places: ["Dhulikhel", "Nagarkot"],
    party: "For 2 to 120 guests",
    photo: "nagarkot",
    side: "left",
  },
];

export type Day = {
  day: string;
  title: string;
  body: string;
  /** The hours of the wedding day, when the day has a timetable. */
  moments?: { time: string; text: string }[];
};

export type Package = {
  slug: string;
  category: CategoryId;
  name: string;
  place: string;
  region: string;
  tagline: string;
  price: string;
  priceNote: string;
  guests: string;
  days: string;
  months: string;
  altitude: string;
  /** Shown on the card. */
  badge?: string;
  featured?: boolean;
  photo: PhotoKey;
  gallery: PhotoKey[];
  story: string;
  highlights: string[];
  itinerary: Day[];
  included: { group: string; items: string[] }[];
  ceremonies: string[];
  extras: string[];
  gettingThere: string;
  stay: string;
  goodToKnow: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
};

// The same for every package.
export const notIncluded = [
  "International flights to and from Nepal",
  "Nepal visa and travel insurance",
  "Personal spending, tips and drinks not listed",
  "Extra nights before or after the dates in your quote",
];

export const bookingTerms = [
  { title: "A fixed quote", body: "Your quote lists every item and one total. It holds for 14 days." },
  { title: "Paid in three stages", body: "30% to reserve your date, 40% before the wedding and 30% on arrival, on the dates written in your quote." },
  { title: "Room to change", body: "You can change details up to 30 days before, and move the date once without a fee up to 90 days before." },
  { title: "Indicative prices", body: "Prices on this page are for the 2027 season and are confirmed in your quote before you pay anything." },
];

const symbolic = {
  q: "Will our marriage be legally recognised at home?",
  a: "By default the ceremony is symbolic: a real ceremony led by a priest, a lama or village elders, without civil registration. Many couples complete the paperwork at home. If you want to register the marriage in Nepal, your coordinator explains the steps on your first call.",
};

const heliWeather = {
  title: "Weather and flights",
  body: "Mountain helicopters fly only in clear weather, usually soon after sunrise. The schedule holds a spare morning. If neither morning can be flown, the ceremony moves to the backup place named in your quote, with the same team. The terms for an unflown helicopter are written in the quote before you pay.",
};

const permissionFirst = (who: string) => ({
  title: "Permission comes first",
  body: `This is a living sacred or heritage site, and a private ceremony needs the consent of ${who}. We ask before we take your booking, and we tell you plainly if the answer is no. Your quote names the exact spot and the backup.`,
});

const coordination = {
  group: "Coordination",
  items: ["A named coordinator from your first call", "A coordinator on site from arrival to departure", "A page for your guests with the schedule and travel details"],
};

export const packages: Package[] = [
  // Himalaya
  {
    slug: "annapurna-sunrise-elopement",
    category: "himalaya",
    name: "Annapurna sunrise elopement",
    place: "Annapurna Base Camp and Ghandruk",
    region: "Annapurna, Gandaki Province",
    tagline: "Vows inside a ring of peaks at first light, then dinner in a Gurung village.",
    price: "USD 4,500",
    priceNote: "from, for two",
    guests: "2 to 10 guests",
    days: "4 days",
    months: "Mar to May, Oct to Nov",
    altitude: "4,130 m at the ceremony",
    featured: true,
    photo: "pkgElopement",
    gallery: ["basecamp", "hero", "pkgVillage"],
    story:
      "You take off from Pokhara in the dark and land at Annapurna Base Camp as the summits catch the sun. For forty minutes the amphitheatre of peaks is yours: a blessing, your vows, and photographs nobody at home will believe. By breakfast you are in Ghandruk, a stone village facing Annapurna South, with the day still ahead of you.",
    highlights: [
      "Helicopter from Pokhara to base camp at dawn",
      "A lama's or priest's blessing among the peaks",
      "Photographer and filmmaker with you from take-off",
      "Breakfast and a night in a stone lodge in Ghandruk",
      "A spare morning held for the weather",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrive in Pokhara",
        body: "We meet you at Pokhara airport, or drive you from Kathmandu. You settle into a lakeside hotel, meet your coordinator and the person who will lead the ceremony, try on your attire and sleep early.",
      },
      {
        day: "Day 2",
        title: "The ceremony at base camp",
        body: "The wedding day starts before dawn and is over, in the best sense, by breakfast. The afternoon and evening belong to the village.",
        moments: [
          { time: "05:15", text: "Hair and make-up done, pick-up from the hotel" },
          { time: "06:00", text: "Take-off from Pokhara" },
          { time: "06:25", text: "Landing at Annapurna Base Camp, 4,130 m" },
          { time: "06:30", text: "Blessing, vows and portraits, about 40 minutes on the ground" },
          { time: "07:15", text: "Flight down to Ghandruk for breakfast facing Annapurna South" },
          { time: "16:00", text: "A walk through the stone lanes and a Gurung welcome" },
          { time: "19:00", text: "Wedding dinner by the fire, with village musicians" },
        ],
      },
      {
        day: "Day 3",
        title: "Ghandruk to Pokhara",
        body: "This is the spare morning. If cloud kept the helicopter down on day two, we fly today. Otherwise you have a slow breakfast with the mountains, then drive to Pokhara for a free evening by the lake.",
      },
      {
        day: "Day 4",
        title: "Departure",
        body: "A transfer to Pokhara airport, or onward to Kathmandu, a trek or a few days in Chitwan if you add them.",
      },
    ],
    included: [
      { group: "Place and permissions", items: ["Helicopter charter Pokhara, base camp and Ghandruk for the couple, the celebrant and the photographer", "Annapurna Conservation Area permits and landing fees"] },
      { group: "Ceremony", items: ["A lama, a Hindu priest or a symbolic ceremony", "Garlands, flowers and ceremony items", "Nepali or Gurung attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Filmmaker, with a short film", "Hair and make-up before dawn"] },
      { group: "Food and rooms", items: ["Two nights in a lakeside hotel in Pokhara", "One night in a stone lodge in Ghandruk", "Breakfasts and the wedding dinner"] },
      { group: "Transport and safety", items: ["Airport transfers and the drive from Ghandruk", "Oxygen on board and a guide trained in altitude first aid"] },
      coordination,
    ],
    ceremonies: ["Buddhist blessing", "Hindu ceremony", "Symbolic vows"],
    extras: ["A second helicopter for up to five guests", "A drone film, where the permit allows", "Two more nights in Ghandruk", "A lakeside dinner for guests in Pokhara"],
    gettingThere: "Fly to Kathmandu, then take the 25-minute flight to Pokhara. We meet you at Pokhara airport.",
    stay: "A lakeside hotel in Pokhara and a family-run stone lodge in Ghandruk.",
    goodToKnow: [
      { title: "Altitude", body: "Base camp is at 4,130 m. You are on the ground for about 40 minutes, which keeps the risk low, but it does not suit everyone. We go through health questions before you book and carry oxygen on the flight." },
      heliWeather,
      { title: "What to wear", body: "It is below freezing at dawn in spring and autumn. We bring down jackets and blankets for between photographs, and warm boots under a dress are normal here." },
    ],
    faqs: [
      { q: "Can our guests come to base camp?", a: "Yes, with a second helicopter, which carries up to five people. Most couples fly up with the celebrant and photographer and meet their guests in Ghandruk for breakfast." },
      { q: "What if we feel unwell at altitude?", a: "The pilot and guide watch for it, oxygen is on board, and the flight down takes a few minutes. The ceremony is planned to be short for this reason." },
      symbolic,
    ],
  },
  {
    slug: "everest-view-ceremony",
    category: "himalaya",
    name: "Everest view ceremony",
    place: "Syangboche, above Namche",
    region: "Khumbu, Koshi Province",
    tagline: "A Sherpa blessing at 3,880 metres, with Everest behind you.",
    price: "USD 6,900",
    priceNote: "from, for two",
    guests: "2 to 8 guests",
    days: "4 days",
    months: "Mar to May, Oct to Nov",
    altitude: "3,880 m at the ceremony",
    featured: true,
    badge: "Priced after scouting",
    photo: "pkgEverest",
    gallery: ["whyEverest"],
    story:
      "The helicopter follows the Dudh Koshi valley into the Khumbu and lands on a ridge above Namche. From the terrace, Everest stands at the head of the valley with Lhotse and Ama Dablam beside it. A Sherpa lama places white scarves around your shoulders, you say your vows, and breakfast is served in front of the highest mountain on earth.",
    highlights: [
      "Helicopter from Kathmandu into the Khumbu",
      "A Sherpa Buddhist blessing with khata scarves",
      "Vows at 3,880 m, facing Everest and Ama Dablam",
      "Breakfast on the terrace before the flight down",
      "Wedding dinner in a heritage courtyard in Kathmandu",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kathmandu", body: "Airport pick-up and a heritage hotel. In the evening you meet your coordinator, go through the morning's timings and try on the warm layers we lend you." },
      {
        day: "Day 2",
        title: "The ceremony above Namche",
        body: "You are back in Kathmandu by late morning, so nobody sleeps at altitude.",
        moments: [
          { time: "05:30", text: "Pick-up from the hotel" },
          { time: "06:15", text: "Take-off from Kathmandu" },
          { time: "07:10", text: "Landing at Syangboche, 3,880 m" },
          { time: "07:20", text: "Blessing, vows and portraits facing Everest" },
          { time: "08:00", text: "Breakfast on the terrace" },
          { time: "09:00", text: "Flight back to Kathmandu" },
          { time: "19:00", text: "Wedding dinner in a courtyard restaurant in the old city" },
        ],
      },
      { day: "Day 3", title: "The spare morning", body: "Held for the weather. If you flew on day two, the day is free: we suggest Boudhanath at dusk, when the lamps are lit." },
      { day: "Day 4", title: "Departure", body: "Transfer to the airport, or onward to your honeymoon." },
    ],
    included: [
      { group: "Place and permissions", items: ["Helicopter charter Kathmandu to Syangboche and back for the couple, the celebrant and the photographer", "Sagarmatha National Park and local entry fees"] },
      { group: "Ceremony", items: ["A Sherpa lama's blessing, or symbolic vows", "Khata scarves, juniper incense and flowers", "Sherpa attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Filmmaker, with a short film", "Hair and make-up before dawn"] },
      { group: "Food and rooms", items: ["Three nights in a heritage hotel in Kathmandu", "Breakfast facing Everest", "The wedding dinner"] },
      { group: "Transport and safety", items: ["Airport and helipad transfers", "Oxygen on board and a guide trained in altitude first aid"] },
      coordination,
    ],
    ceremonies: ["Sherpa Buddhist blessing", "Symbolic vows"],
    extras: ["A second helicopter for up to five guests", "A landing at Kala Patthar viewpoint, weather and weight allowing", "A scenic Everest flight for guests who stay in Kathmandu"],
    gettingThere: "Fly to Kathmandu. Everything starts and ends there.",
    stay: "A heritage hotel in Kathmandu. Nobody sleeps at altitude.",
    goodToKnow: [
      { title: "Altitude", body: "You go from 1,400 m to 3,880 m in under an hour and stay about two hours. That is safe for most healthy people, but not for all. We ask health questions before you book, carry oxygen and fly down at the first sign of trouble." },
      heliWeather,
      { title: "Still being scouted", body: "We are scouting this ceremony in the 2026 to 2027 winter. The price and the exact terrace are confirmed in your quote." },
    ],
    faqs: [
      { q: "Will we really see Everest?", a: "On a clear morning, yes: Everest, Lhotse and Ama Dablam from the terrace. Cloud can hide it, which is why the schedule holds a spare morning. October, November, March and April give the best odds." },
      { q: "Can we stay the night up there?", a: "We do not plan it. Sleeping at 3,880 m straight from Kathmandu makes altitude sickness likely. If you want nights in the Khumbu, we add a walk in from Lukla over several days." },
      symbolic,
    ],
  },
  {
    slug: "langtang-valley-blessing",
    category: "himalaya",
    name: "Langtang valley blessing",
    place: "Kyanjin Gompa",
    region: "Langtang National Park, Bagmati Province",
    tagline: "The closest high valley to Kathmandu, and one of the quietest.",
    price: "USD 5,400",
    priceNote: "from, for two",
    guests: "2 to 8 guests",
    days: "4 days",
    months: "Mar to May, Oct to Nov",
    altitude: "3,870 m at the ceremony",
    photo: "langtang",
    gallery: [],
    story:
      "Half an hour north of Kathmandu by helicopter, a glacial valley opens between Langtang Lirung and a wall of ice peaks. At its head is Kyanjin Gompa, a small monastery among yak pastures and prayer flags. A lama blesses you beside it, and the only sounds are the river and the flags.",
    highlights: [
      "A 30-minute helicopter flight from Kathmandu",
      "A lama's blessing beside an old mountain monastery",
      "Yak pastures, prayer flags and glacier views",
      "Tea and fresh yak cheese before the flight down",
      "Far fewer visitors than Everest or Annapurna",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kathmandu", body: "Airport pick-up, a heritage hotel, and an evening meeting with your coordinator." },
      {
        day: "Day 2",
        title: "The ceremony at Kyanjin Gompa",
        body: "A short flight, an hour and a half in the valley, and back in the city by mid-morning.",
        moments: [
          { time: "05:45", text: "Pick-up from the hotel" },
          { time: "06:30", text: "Take-off from Kathmandu" },
          { time: "07:00", text: "Landing at Kyanjin Gompa, 3,870 m" },
          { time: "07:10", text: "Blessing by the lama, vows and portraits" },
          { time: "08:00", text: "Tea, bread and yak cheese in a teahouse" },
          { time: "08:45", text: "Flight back to Kathmandu" },
          { time: "19:00", text: "Wedding dinner in Kathmandu" },
        ],
      },
      { day: "Day 3", title: "The spare morning", body: "Held for the weather. Otherwise a free day in the Kathmandu valley, with a guide if you would like one." },
      { day: "Day 4", title: "Departure", body: "Transfer to the airport." },
    ],
    included: [
      { group: "Place and permissions", items: ["Helicopter charter Kathmandu to Kyanjin Gompa and back", "Langtang National Park entry fees"] },
      { group: "Ceremony", items: ["A lama's blessing, or symbolic vows", "Khata scarves, incense and flowers", "A donation to the monastery"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Filmmaker, with a short film", "Hair and make-up before dawn"] },
      { group: "Food and rooms", items: ["Three nights in a heritage hotel in Kathmandu", "Teahouse breakfast in the valley", "The wedding dinner"] },
      { group: "Transport and safety", items: ["Airport and helipad transfers", "Oxygen on board and a guide trained in altitude first aid"] },
      coordination,
    ],
    ceremonies: ["Buddhist blessing", "Symbolic vows"],
    extras: ["A second helicopter for up to five guests", "A stop at the holy lakes of Gosaikunda, weather allowing", "A day at Namobuddha monastery"],
    gettingThere: "Fly to Kathmandu. Everything starts and ends there.",
    stay: "A heritage hotel in Kathmandu. Nobody sleeps at altitude.",
    goodToKnow: [
      { title: "Altitude", body: "Kyanjin Gompa is at 3,870 m and you stay about an hour and a half. We ask health questions before you book and carry oxygen on the flight." },
      heliWeather,
      { title: "A working monastery", body: "The blessing is held outside, beside the monastery, with the lama's consent. We keep the group small and the visit short." },
    ],
    faqs: [
      { q: "Why Langtang over Everest or Annapurna?", a: "It is the shortest flight from Kathmandu, it costs less, and you are likely to have the valley almost to yourselves." },
      symbolic,
    ],
  },

  // Villages
  {
    slug: "ghandruk-gurung-village-wedding",
    category: "village",
    name: "Gurung village wedding",
    place: "Ghandruk",
    region: "Kaski, Gandaki Province",
    tagline: "Three days in a stone village, with Annapurna South above the rooftops.",
    price: "USD 8,000",
    priceNote: "from, for 20 guests",
    guests: "20 to 80 guests",
    days: "4 days",
    months: "Mar to May, Oct to Nov",
    altitude: "2,010 m",
    featured: true,
    badge: "Most asked for",
    photo: "pkgVillage",
    gallery: ["village", "basecamp"],
    story:
      "Ghandruk is a Gurung village of slate roofs and stone lanes, three hours from Pokhara, facing Annapurna South and Machhapuchhre. Your guests stay in family lodges. On the wedding morning the village band leads you through the lanes to a courtyard dressed in marigolds, and the whole village eats and dances with you that night.",
    highlights: [
      "Rooms for every guest in family lodges",
      "A procession through the lanes behind the village band",
      "A ceremony led by the community, explained to your guests",
      "A wedding feast cooked in the village",
      "Sunrise on Annapurna South from your window",
    ],
    itinerary: [
      { day: "Day 1", title: "Everyone arrives in Pokhara", body: "We meet each guest at Pokhara airport. A lakeside hotel for the night and a welcome dinner by Phewa Lake." },
      { day: "Day 2", title: "Up to the village", body: "Jeeps carry everyone to Ghandruk, about three hours. The village welcomes you with garlands and tika. In the afternoon there is a walk to the old quarter and the Gurung museum, and in the evening songs and dances around the fire." },
      {
        day: "Day 3",
        title: "The wedding day",
        body: "The day follows village time: slow in the morning, loud by evening.",
        moments: [
          { time: "06:00", text: "Sunrise on Annapurna South and Machhapuchhre, tea on the terrace" },
          { time: "10:00", text: "Dressing in Gurung attire, with help from the women of the village" },
          { time: "14:00", text: "Procession through the stone lanes behind the village band" },
          { time: "15:00", text: "The ceremony in the courtyard" },
          { time: "17:30", text: "Portraits at the viewpoint in the last light" },
          { time: "18:30", text: "The feast, then dancing with the village" },
        ],
      },
      { day: "Day 4", title: "Back to Pokhara", body: "Breakfast, farewells, and jeeps to Pokhara for flights. Many couples stay on for a few days by the lake." },
    ],
    included: [
      { group: "Place and permissions", items: ["The courtyard and the viewpoint, agreed with the village committee", "Annapurna Conservation Area permits for every guest"] },
      { group: "Ceremony", items: ["A Gurung, Hindu, Buddhist or symbolic ceremony", "Marigold decor, garlands and ceremony items", "Gurung attire for the couple"] },
      { group: "Team", items: ["Photographer and filmmaker", "The village band and dancers", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["One night in Pokhara and two nights in Ghandruk lodges for every guest", "All meals in the village, with the wedding feast", "Welcome dinner in Pokhara"] },
      { group: "Transport", items: ["Airport transfers in Pokhara", "Jeeps to and from Ghandruk for everyone, with luggage"] },
      { group: "The village's share", items: ["A stated contribution to the village fund, shown in your quote"] },
      coordination,
    ],
    ceremonies: ["Gurung ceremony", "Hindu ceremony", "Buddhist blessing", "Symbolic vows"],
    extras: ["A sunrise helicopter to Annapurna Base Camp for the couple", "A second wedding day for a different tradition", "A guided walk to Landruk or Tadapani for guests", "Extra nights by the lake in Pokhara"],
    gettingThere: "Fly to Kathmandu, then 25 minutes to Pokhara. From Pokhara it is about three hours by jeep. The last stretch is a mountain road, and the lanes inside the village are stone steps.",
    stay: "Family-run stone lodges, with private rooms and hot water. Simple, clean and warm. We place older guests closest to the courtyard.",
    goodToKnow: [
      { title: "Steps and walking", body: "Ghandruk is built on a hillside, and its lanes are stone staircases. Guests who cannot manage steps can be carried in a chair by porters, which is a normal and dignified way to travel here. Tell us in advance." },
      { title: "Weather", body: "Spring and autumn mornings are clear and cool. A covered courtyard is held as the backup, so rain changes the place, not the day." },
      { title: "A real village", body: "This is people's home. The ceremony, the music and the food are theirs, and the package pays them directly for it. Your quote shows how much." },
    ],
    faqs: [
      { q: "How many guests can the village host?", a: "Comfortably up to about 80 in lodges close to one another. Above that, some guests would stay a longer walk away, and we would tell you who." },
      { q: "Is the food safe for foreign guests?", a: "Yes. The feast is cooked fresh by lodge kitchens we work with, with drinking water treated or bottled, and vegetarian, vegan and child-friendly dishes on request." },
      symbolic,
    ],
  },
  {
    slug: "barpak-ridge-wedding",
    category: "village",
    name: "Barpak ridge wedding",
    place: "Barpak",
    region: "Gorkha, Gandaki Province",
    tagline: "A remote Gurung and Ghale village under the Manaslu range.",
    price: "USD 9,500",
    priceNote: "from, for 20 guests",
    guests: "20 to 60 guests",
    days: "5 days",
    months: "Mar to May, Oct to Nov",
    altitude: "1,900 m in the village",
    badge: "Opens after scouting",
    photo: "whyVillage",
    gallery: [],
    story:
      "Barpak sits high on a ridge in Gorkha, a tight cluster of slate roofs with the Manaslu range behind it. Its people rebuilt it themselves after the 2015 earthquake. In December 2026 the village hosted a wedding the whole country watched. Yours will be smaller, but the welcome is the same: every house opens its doors.",
    highlights: [
      "A village that lodges every guest in its own homes",
      "A ceremony on the ridge above the rooftops",
      "Gurung and Ghale songs, dances and food",
      "A stop at the old palace of Gorkha on the way",
      "A place very few visitors ever see",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kathmandu", body: "Airport pick-ups, a hotel in the city and a welcome dinner." },
      { day: "Day 2", title: "The road to Gorkha and Barpak", body: "A long day by jeep, about eight hours with stops, including lunch below the old Gorkha palace. You reach Barpak before dark, to garlands and tea." },
      { day: "Day 3", title: "A day in the village", body: "A slow day after the road: a walk through the lanes, weaving and millet beer in a family courtyard, and a rehearsal on the ridge in the afternoon light." },
      {
        day: "Day 4",
        title: "The wedding day",
        body: "The ceremony is held on the ridge if the sky is clear, and in the village square if it is not.",
        moments: [
          { time: "06:30", text: "Sunrise on the Manaslu range" },
          { time: "10:30", text: "Dressing, with help from your host family" },
          { time: "13:30", text: "Procession up to the ridge with the village band" },
          { time: "14:30", text: "The ceremony" },
          { time: "17:00", text: "Portraits above the rooftops" },
          { time: "18:30", text: "The feast and dancing in the square" },
        ],
      },
      { day: "Day 5", title: "Return to Kathmandu", body: "An early breakfast and the drive back, arriving in the evening." },
    ],
    included: [
      { group: "Place and permissions", items: ["The ridge and the village square, agreed with the village committee", "Local entry and conservation fees"] },
      { group: "Ceremony", items: ["A Gurung, Hindu or symbolic ceremony", "Flowers, garlands and ceremony items", "Gurung attire for the couple"] },
      { group: "Team", items: ["Photographer and filmmaker", "The village band and dancers", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Two nights in Kathmandu and three nights in village homestays for every guest", "All meals on the road and in the village"] },
      { group: "Transport", items: ["Airport transfers", "Four-wheel-drive jeeps Kathmandu to Barpak and back"] },
      { group: "The village's share", items: ["A stated contribution to the village fund, shown in your quote"] },
      coordination,
    ],
    ceremonies: ["Gurung ceremony", "Hindu ceremony", "Symbolic vows"],
    extras: ["A helicopter transfer for the couple or for older guests", "A night in Gorkha to break the journey", "A guided walk to Laprak"],
    gettingThere: "Fly to Kathmandu. Barpak is about eight hours by jeep, the last three on a rough mountain road. A helicopter takes about 35 minutes.",
    stay: "Homestays: a private room in a family house, shared bathrooms in most, and meals with your hosts.",
    goodToKnow: [
      { title: "It is remote", body: "The road is long and rough, rooms are simple and the nearest hospital is hours away. That is also why it is unforgettable. It suits fit guests and is hard on the very old or very young." },
      { title: "Still being scouted", body: "We are scouting Barpak in the 2026 to 2027 winter. The dates, the guest limit and the price are confirmed in your quote." },
      { title: "Weather", body: "The ridge is exposed. If wind or cloud comes in, the ceremony moves to the square in the middle of the village." },
    ],
    faqs: [
      { q: "Can older relatives come?", a: "Yes, with planning. A helicopter transfer avoids the road, and we place them in the houses nearest the square. Please talk to us before they book flights." },
      symbolic,
    ],
  },
  {
    slug: "dhorpatan-highland-wedding",
    category: "village",
    name: "Dhorpatan highland wedding",
    place: "Dhorpatan valley",
    region: "Baglung, Gandaki Province",
    tagline: "A wide green valley of horses and herders, far from any road you know.",
    price: "USD 9,800",
    priceNote: "from, for 10 guests",
    guests: "2 to 24 guests",
    days: "6 days",
    months: "Apr to May, Sep to Nov",
    altitude: "2,850 m",
    badge: "By request",
    photo: "dhorpatan",
    gallery: ["dhorpatanPeaks"],
    story:
      "Dhorpatan is a broad highland meadow ringed by forest and snow peaks, grazed by horses and sheep. Hardly any travellers reach it. You marry in the open grass at midday, with herders and villagers as your witnesses, and spend the night in camp under more stars than you have ever seen.",
    highlights: [
      "A ceremony in an open highland meadow",
      "Horses for the couple's arrival",
      "A full camp with cooks, hot water and proper beds",
      "Days with almost no other visitors",
      "Snow peaks of Dhaulagiri on the horizon",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Pokhara", body: "We meet you in Pokhara. A lakeside hotel and a briefing on the road ahead." },
      { day: "Day 2", title: "Pokhara to Burtibang", body: "A day's drive west through Baglung and along the Kali Gandaki and its side valleys. Night in a simple hotel in Burtibang." },
      { day: "Day 3", title: "Into the valley", body: "Jeeps climb to Dhorpatan by midday. The camp is ready beside the village. An afternoon ride or walk across the meadow, and dinner in the mess tent." },
      {
        day: "Day 4",
        title: "The wedding day",
        body: "The reserve does not allow movement after dark, so the day is built around the light.",
        moments: [
          { time: "07:00", text: "Sunrise over the meadow, tea at the tents" },
          { time: "10:30", text: "The couple ride out across the grass" },
          { time: "11:30", text: "The ceremony in the open meadow" },
          { time: "13:00", text: "Lunch feast with the village" },
          { time: "15:30", text: "Portraits with the horses in the afternoon light" },
          { time: "18:00", text: "Dinner by the fire in camp, before dark" },
        ],
      },
      { day: "Day 5", title: "Back down to Baglung", body: "A morning in the valley, then the drive down to Baglung for the night." },
      { day: "Day 6", title: "Return to Pokhara", body: "A short drive to Pokhara, with a free afternoon by the lake." },
    ],
    included: [
      { group: "Place and permissions", items: ["Dhorpatan Hunting Reserve entry and camping permits", "The use of the meadow, agreed with the reserve office and the village"] },
      { group: "Ceremony", items: ["A Hindu, Buddhist or symbolic ceremony", "Flowers and ceremony items carried in", "Horses for the couple"] },
      { group: "Team", items: ["Photographer and filmmaker", "Camp crew: cooks, helpers and a camp manager", "Local musicians"] },
      { group: "Food and rooms", items: ["Two nights in Pokhara, one in Burtibang, one in Baglung", "Two nights in camp with beds, bedding and hot water", "All meals outside Pokhara"] },
      { group: "Transport and safety", items: ["Four-wheel-drive jeeps for the whole route", "A guide trained in first aid and a satellite phone"] },
      { group: "The village's share", items: ["A stated contribution to the village and to the herders whose pasture we use"] },
      coordination,
    ],
    ceremonies: ["Hindu ceremony", "Buddhist blessing", "Symbolic vows"],
    extras: ["A helicopter in or out for the couple", "A day's riding to the high pastures", "Extra nights in camp"],
    gettingThere: "Fly to Kathmandu, then to Pokhara. From Pokhara it is about ten hours of driving over two days, the last part on a rough mountain track.",
    stay: "A private camp: walk-in tents with beds, a mess tent, hot water and toilets. Simple hotels on the road.",
    goodToKnow: [
      { title: "The rules of the reserve", body: "Dhorpatan is a protected reserve. Camping is allowed only in set places, and nobody may move about after dark. The ceremony and the feast are held in daylight for that reason." },
      { title: "By request only", body: "We have not yet run a wedding here. We take an enquiry, scout your dates with the reserve office, and only then quote. The price shown is our estimate." },
      { title: "Altitude and remoteness", body: "The valley is at 2,850 m, which most people handle well after the slow drive up. There is no hospital nearby, so this suits fit, adventurous guests." },
    ],
    faqs: [
      { q: "Is it comfortable?", a: "For a place this remote, yes: real beds, warm bedding, hot water and a cook. It is still camping at 2,850 m, and nights are cold." },
      symbolic,
    ],
  },
  {
    slug: "tharu-village-wedding",
    category: "village",
    name: "Tharu village wedding",
    place: "Chitwan",
    region: "Chitwan, Bagmati Province",
    tagline: "Painted mud houses, stick dances and the jungle at the edge of the fields.",
    price: "USD 7,500",
    priceNote: "from, for 20 guests",
    guests: "20 to 100 guests",
    days: "4 days",
    months: "Oct to Mar",
    altitude: "200 m",
    photo: "tharu",
    gallery: ["tharuMist", "tharuDawn"],
    story:
      "On the plains below the hills, the Tharu people have lived beside the jungle for centuries. Their villages are mud-walled houses painted by hand, set among rice and mustard fields at the edge of Chitwan National Park. You marry in a village courtyard to the beat of the stick dance, and the next morning rhinos graze by the river.",
    highlights: [
      "A ceremony in a Tharu village courtyard",
      "The stick dance and the peacock dance at dusk",
      "A Tharu feast of rice, river fish and steamed dhikri",
      "A jeep safari in Chitwan National Park for every guest",
      "Warm, dry weather when the mountains are cold",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Chitwan", body: "A 25-minute flight from Kathmandu to Bharatpur, or a drive of five to six hours. A jungle lodge for the night, and a sunset walk by the Rapti river." },
      { day: "Day 2", title: "The jungle and the village", body: "A morning jeep safari in the national park. In the afternoon the village welcomes you: a walk between the painted houses by ox cart or on foot, and an evening of Tharu dances." },
      {
        day: "Day 3",
        title: "The wedding day",
        body: "The ceremony is in the late afternoon, when the light is soft and the day has cooled.",
        moments: [
          { time: "07:00", text: "A canoe on the river in the morning mist, for those who want it" },
          { time: "12:00", text: "Lunch at the lodge, then dressing" },
          { time: "15:30", text: "Procession into the village behind the drummers" },
          { time: "16:15", text: "The ceremony in the courtyard" },
          { time: "17:30", text: "Portraits in the mustard fields at sunset" },
          { time: "18:30", text: "The feast and the stick dance by firelight" },
        ],
      },
      { day: "Day 4", title: "Departure", body: "Breakfast and transfers to Bharatpur airport, or on to Lumbini or Pokhara." },
    ],
    included: [
      { group: "Place and permissions", items: ["The village courtyard, agreed with the community", "Chitwan National Park entry for the safari"] },
      { group: "Ceremony", items: ["A Tharu, Hindu or symbolic ceremony", "Flower and banana-leaf decor", "Tharu attire and silver jewellery on loan for the couple"] },
      { group: "Team", items: ["Photographer and filmmaker", "Tharu dancers and drummers", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Three nights in a jungle lodge or community homestay for every guest", "All meals, with the Tharu wedding feast"] },
      { group: "Transport", items: ["Transfers from Bharatpur airport", "Safari jeeps with naturalist guides"] },
      { group: "The village's share", items: ["A stated contribution to the village's community fund"] },
      coordination,
    ],
    ceremonies: ["Tharu ceremony", "Hindu ceremony", "Symbolic vows"],
    extras: ["Flights from Kathmandu for the whole party", "Two days in Lumbini afterwards", "A second evening of dances and a riverside dinner"],
    gettingThere: "Fly to Kathmandu, then 25 minutes to Bharatpur, and 40 minutes by road. By road from Kathmandu or Pokhara it is five to six hours.",
    stay: "A jungle lodge with a garden and air-conditioned rooms, or a community homestay in Tharu houses for guests who want it.",
    goodToKnow: [
      { title: "Season", body: "October to March is dry and mild. From April it is very hot, and the monsoon runs from June to September, so we do not hold weddings here then." },
      { title: "Animals", body: "We do not sell elephant rides. The safari is by jeep with a trained naturalist, and the canoe trip is on a calm stretch of river." },
      { title: "Easy for every age", body: "There is no altitude, no long walk and no stairs. This is the easiest of our villages for grandparents and small children." },
    ],
    faqs: [
      { q: "What is a Tharu ceremony like?", a: "It is led by village elders, with blessings, shared food and a great deal of music. Your coordinator explains each part to your guests as it happens. We settle the details with the village after you enquire." },
      symbolic,
    ],
  },

  // Religious places
  {
    slug: "lumbini-vows-and-blessing",
    category: "religious",
    name: "Lumbini vows and blessing",
    place: "Lumbini",
    region: "Rupandehi, Lumbini Province",
    tagline: "A monk's blessing a short walk from where the Buddha was born.",
    price: "USD 2,900",
    priceNote: "from, for two",
    guests: "2 to 8 guests",
    days: "3 days",
    months: "Oct to Mar",
    altitude: "100 m",
    featured: true,
    badge: "Permission first",
    photo: "religious",
    gallery: [],
    story:
      "Lumbini is a place of gardens, canals and monasteries built by Buddhist nations from around the world. At its heart is the spot where the Buddha was born. You walk there together at dawn, when the lamps are lit and the paths are empty. Later a monk chants a blessing for the two of you in a monastery garden, and you say your vows quietly.",
    highlights: [
      "A dawn walk to the Maya Devi Temple and the Ashoka pillar",
      "A monk's blessing in the monastic zone",
      "Butter lamps lit in your names",
      "A boat along the central canal at dusk",
      "A small, quiet ceremony with no crowd",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Lumbini", body: "A 35-minute flight from Kathmandu to Bhairahawa and half an hour by road. A garden hotel near the sacred area, and an evening walk to the World Peace Pagoda." },
      {
        day: "Day 2",
        title: "The blessing",
        body: "A day of quiet moments, with long pauses between them.",
        moments: [
          { time: "06:00", text: "Dawn walk to the Maya Devi Temple, the pond and the Ashoka pillar" },
          { time: "08:00", text: "Breakfast in the hotel garden" },
          { time: "10:00", text: "Blessing by the monks, and your vows, in a monastery garden" },
          { time: "11:00", text: "Lighting butter lamps together" },
          { time: "16:30", text: "A boat along the central canal, and portraits among the monasteries" },
          { time: "19:00", text: "A vegetarian wedding dinner in the garden" },
        ],
      },
      { day: "Day 3", title: "Departure", body: "Transfer to Bhairahawa airport, or on to Chitwan, three hours by road." },
    ],
    included: [
      { group: "Place and permissions", items: ["Entry to the sacred garden for everyone", "The monastery's consent for the blessing, and a donation to it"] },
      { group: "Ceremony", items: ["A blessing chanted by Buddhist monks", "Butter lamps, khata scarves and flowers", "White ceremony attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "A guide who knows the site and its customs"] },
      { group: "Food and rooms", items: ["Two nights in a garden hotel", "Breakfasts and the wedding dinner"] },
      { group: "Transport", items: ["Transfers from Bhairahawa airport", "An electric rickshaw inside the monastic zone"] },
      coordination,
    ],
    ceremonies: ["Buddhist blessing", "Symbolic vows"],
    extras: ["Flights from Kathmandu", "A filmmaker", "A day at the ruins of Tilaurakot, where the Buddha grew up", "Two days in Chitwan afterwards"],
    gettingThere: "Fly to Kathmandu, then 35 minutes to Gautam Buddha airport at Bhairahawa. Lumbini is half an hour by road.",
    stay: "A quiet garden hotel a few minutes from the sacred area.",
    goodToKnow: [
      permissionFirst("the monastery and the Lumbini Development Trust"),
      { title: "What it is, and is not", body: "Monks give a blessing. They do not conduct a marriage. The ceremony is held in a monastery garden, not inside the Maya Devi Temple, and it is quiet: no amplified music, no alcohol and modest dress." },
      { title: "Season", body: "October to March is mild. From April the plains are very hot, so we do not hold ceremonies here in summer." },
    ],
    faqs: [
      { q: "Do we have to be Buddhist?", a: "No. Monks bless couples of any faith or none. We ask only that you and your guests follow the customs of the place." },
      { q: "Can we bring more than eight guests?", a: "The blessing is for a small group. A larger party can join you for the dinner in the hotel garden afterwards." },
      symbolic,
    ],
  },
  {
    slug: "pashupatinath-blessing",
    category: "religious",
    name: "Pashupatinath blessing",
    place: "Pashupatinath, Kathmandu",
    region: "Kathmandu, Bagmati Province",
    tagline: "A Vedic rite and the evening lamps beside the Bagmati.",
    price: "USD 2,400",
    priceNote: "from, for two",
    guests: "2 to 12 guests",
    days: "2 days",
    months: "Oct to May",
    altitude: "1,300 m",
    badge: "Permission first",
    photo: "pashupatinath",
    gallery: [],
    story:
      "Pashupatinath is the holiest Shiva temple in Nepal, a city of shrines along the Bagmati river. A pandit leads you through the sacred fire and the seven steps in a temple courtyard in the Pashupati area. At dusk you sit on the river steps for the evening aarti, when priests raise great lamps to the sound of bells.",
    highlights: [
      "A Vedic ceremony with a learned pandit",
      "The sacred fire and the seven steps",
      "The evening aarti on the Bagmati",
      "Rudraksha garlands and a blessing for the family",
      "Minutes from Kathmandu's hotels and airport",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "The ceremony and the aarti",
        body: "The hour of the rite is set by the pandit from your birth details, so these times are a guide.",
        moments: [
          { time: "09:00", text: "Dressing at the hotel, with help for saris and turbans" },
          { time: "11:00", text: "The ceremony in a temple courtyard: sacred fire, garlands and the seven steps" },
          { time: "13:00", text: "A vegetarian feast" },
          { time: "17:00", text: "Portraits among the shrines on the east bank" },
          { time: "18:00", text: "The evening aarti from the river steps" },
        ],
      },
      { day: "Day 2", title: "A morning blessing", body: "An early visit for a family blessing, then a free day in Kathmandu or your onward journey." },
    ],
    included: [
      { group: "Place and permissions", items: ["Entry fees for the Pashupati area", "The use of a temple courtyard, with the consent of its trust"] },
      { group: "Ceremony", items: ["A pandit and his assistant", "All ritual items, the sacred fire and garlands", "A reading of the auspicious hour"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Help with dressing, and hair and make-up"] },
      { group: "Food and rooms", items: ["One night in a heritage hotel in Kathmandu", "The vegetarian wedding feast"] },
      { group: "Transport", items: ["Airport transfers and a car for the day"] },
      coordination,
    ],
    ceremonies: ["Hindu Vedic ceremony", "A priest's blessing"],
    extras: ["Mehendi and sangeet evenings at your hotel", "A filmmaker", "A reception dinner for up to 100 guests", "A flight to Muktinath for a second blessing"],
    gettingThere: "Fly to Kathmandu. Pashupatinath is ten minutes from the airport.",
    stay: "A heritage hotel in Kathmandu.",
    goodToKnow: [
      permissionFirst("the Pashupati Area Development Trust and the temple concerned"),
      { title: "Who may enter", body: "The main temple is open to Hindus only. The ceremony is held in a temple courtyard in the wider Pashupati area, and couples of any background are welcome on the east bank and at the aarti." },
      { title: "A place of mourning too", body: "Cremations take place on the river here every day. We keep the wedding party away from the cremation ghats, and we ask guests not to photograph them." },
    ],
    faqs: [
      { q: "We are not Hindu. Can we still have this ceremony?", a: "You can receive a priest's blessing and attend the aarti. A full Vedic wedding rite is for Hindu couples or those marrying into a Hindu family. Tell us your situation and we will say honestly what is possible." },
      symbolic,
    ],
  },
  {
    slug: "monastery-blessing",
    category: "religious",
    name: "Monastery blessing",
    place: "Kopan or Namobuddha",
    region: "Kathmandu valley, Bagmati Province",
    tagline: "A lama's blessing on a hilltop, and lamps at the great stupa at dusk.",
    price: "USD 2,600",
    priceNote: "from, for two",
    guests: "2 to 10 guests",
    days: "3 days",
    months: "Oct to May",
    altitude: "1,400 to 1,750 m",
    badge: "Permission first",
    photo: "monastery",
    gallery: ["monasteryKopan"],
    story:
      "On the hills around Kathmandu, Tibetan Buddhist monasteries look out over the valley. In a shrine room or a garden, a lama chants for the two of you and ties white scarves around your shoulders. At dusk you walk the circle of Boudhanath stupa with the pilgrims and light a row of butter lamps.",
    highlights: [
      "A blessing by a lama at a hilltop monastery",
      "White khata scarves and the sound of long horns",
      "Butter lamps at Boudhanath stupa at dusk",
      "A rooftop wedding dinner facing the stupa",
      "A choice of two monasteries",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Kathmandu", body: "Airport pick-up and a guesthouse near Boudhanath. An evening walk around the stupa to get your bearings." },
      {
        day: "Day 2",
        title: "The blessing",
        body: "Kopan is on a hill at the edge of the city. Namobuddha is an hour and a half away, among terraced hills. You choose, and the monastery confirms.",
        moments: [
          { time: "08:30", text: "Drive to the monastery" },
          { time: "10:00", text: "The lama's blessing, and your vows" },
          { time: "11:00", text: "Tea with the monks, and portraits in the gardens" },
          { time: "17:00", text: "Walking the circle at Boudhanath and lighting butter lamps" },
          { time: "19:00", text: "Wedding dinner on a rooftop facing the stupa" },
        ],
      },
      { day: "Day 3", title: "Departure", body: "A free morning, then transfer to the airport." },
    ],
    included: [
      { group: "Place and permissions", items: ["The monastery's consent, and a donation to it", "Entry to Boudhanath for everyone"] },
      { group: "Ceremony", items: ["A lama's blessing", "Khata scarves, incense and 108 butter lamps", "Tibetan or Nepali attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "A guide who knows the monastery's customs"] },
      { group: "Food and rooms", items: ["Two nights in a guesthouse near Boudhanath", "Breakfasts and the rooftop wedding dinner"] },
      { group: "Transport", items: ["Airport transfers and a car for the day"] },
      coordination,
    ],
    ceremonies: ["Buddhist blessing", "Symbolic vows"],
    extras: ["A filmmaker", "A night at the monastery guesthouse at Namobuddha", "A helicopter blessing in Langtang the next morning"],
    gettingThere: "Fly to Kathmandu. Boudhanath is twenty minutes from the airport.",
    stay: "A guesthouse in the lanes around Boudhanath stupa.",
    goodToKnow: [
      permissionFirst("the monastery"),
      { title: "What it is, and is not", body: "A lama gives a blessing. Buddhist monks do not conduct marriages. Monasteries close to visitors during retreats and teachings, so the date depends on their calendar." },
      { title: "Customs", body: "Modest dress, shoes off in the shrine room, no alcohol, and photographs only where the monastery allows. Your guide explains as you go." },
    ],
    faqs: [
      { q: "Which monastery should we choose?", a: "Kopan is close, with a wide view over the city. Namobuddha is further, quieter and set among hills and prayer flags. Both depend on the monastery saying yes for your date." },
      symbolic,
    ],
  },

  // Royal courtyards
  {
    slug: "patan-courtyard-vows",
    category: "courtyard",
    name: "Patan courtyard vows",
    place: "Patan Durbar Square",
    region: "Lalitpur, Bagmati Province",
    tagline: "An evening in a palace courtyard, lit by lamps, with a Newar feast.",
    price: "USD 3,800",
    priceNote: "from, for two",
    guests: "2 to 40 guests",
    days: "3 days",
    months: "Oct to May",
    altitude: "1,300 m",
    featured: true,
    photo: "heritage",
    gallery: [],
    story:
      "Patan was a royal city, and its palace square is the finest in the valley: tiered temples, a stone shikhara and brick courtyards with windows carved like lace. When the museum closes and the square empties, you step into a palace courtyard lit by oil lamps. Newar musicians play, you say your vows, and a feast is served on leaf plates.",
    highlights: [
      "An evening ceremony in a palace courtyard",
      "Newar musicians with drums and flutes",
      "A Newar feast served the traditional way",
      "Portraits in the square at golden hour",
      "A night in a restored Newar house",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Patan", body: "Airport pick-up and a restored Newar house in the old city. An evening walk through the square and the lanes of metalworkers." },
      {
        day: "Day 2",
        title: "The ceremony",
        body: "The day builds towards the evening, when the courtyard is yours.",
        moments: [
          { time: "10:00", text: "A guided walk through hidden courtyards and the Golden Temple" },
          { time: "14:00", text: "Dressing at the house" },
          { time: "16:30", text: "Portraits in the square as the brick turns gold" },
          { time: "18:00", text: "Guests arrive in the courtyard to music" },
          { time: "18:30", text: "The ceremony by lamplight" },
          { time: "19:30", text: "The Newar feast" },
        ],
      },
      { day: "Day 3", title: "Departure", body: "Breakfast on the roof terrace, then transfer to the airport." },
    ],
    included: [
      { group: "Place and permissions", items: ["Hire of the courtyard for the evening", "Entry to the square and museum for every guest"] },
      { group: "Ceremony", items: ["A Hindu, Buddhist, Newar or symbolic ceremony", "Oil lamps, marigolds and ceremony items", "Newar attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer and filmmaker", "Newar musicians", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Two nights in a restored Newar house for the couple", "The feast for up to ten guests, with more by the head"] },
      { group: "Transport", items: ["Airport transfers", "A guide for the morning walk"] },
      coordination,
    ],
    ceremonies: ["Newar blessing", "Hindu ceremony", "Buddhist blessing", "Symbolic vows"],
    extras: ["Rooms in the old city for your guests", "A masked dance performance", "A morning ceremony at Pashupatinath or a monastery", "A reception for up to 100 at a heritage hotel"],
    gettingThere: "Fly to Kathmandu. Patan is twenty-five minutes from the airport.",
    stay: "A restored Newar townhouse with carved windows and a roof terrace, a few minutes' walk from the square.",
    goodToKnow: [
      { title: "The courtyard", body: "The museum courtyard can be hired for evening functions once the museum has closed. We book it in your name, and your quote states the hours and the rules of the house." },
      { title: "A World Heritage site", body: "No nails, no open fires beyond oil lamps, no amplified music after the hour the museum sets. We design within those rules, and it looks better for it." },
      { title: "Weather", body: "The courtyard is open to the sky. From October to May rain is rare. A covered gallery beside it is the backup." },
    ],
    faqs: [
      { q: "What is a Newar feast?", a: "A long meal served on leaf plates to guests seated in rows: beaten rice, lentil pancakes, spiced vegetables and meats, yoghurt and rice spirit. Vegetarian and mild versions are no trouble." },
      { q: "Can we invite more than 40 guests?", a: "The courtyard is comfortable up to about 40 for a seated feast. For more, we hold the ceremony here and the reception at a heritage hotel nearby." },
      symbolic,
    ],
  },
  {
    slug: "kathmandu-durbar-square-vows",
    category: "courtyard",
    name: "Kathmandu Durbar Square vows",
    place: "Kathmandu Durbar Square",
    region: "Kathmandu, Bagmati Province",
    tagline: "Vows on the temple steps of the old royal city, then a ride through its lanes.",
    price: "USD 3,200",
    priceNote: "from, for two",
    guests: "2 to 8 guests",
    days: "2 days",
    months: "Oct to May",
    altitude: "1,300 m",
    badge: "Permission first",
    photo: "kathmanduDurbar",
    gallery: ["kathmanduTaleju"],
    story:
      "This is where Nepal's kings were crowned, a square of pagoda temples beside the old Hanuman Dhoka palace. Early in the morning, before the city is fully awake, you stand together on the temple steps while a priest gives his blessing and pigeons lift over the rooftops. Then cycle rickshaws carry you through the old bazaar to breakfast.",
    highlights: [
      "Vows at first light, before the crowds",
      "A priest's blessing with tika and garlands",
      "A cycle rickshaw ride through the old bazaar",
      "Portraits among the pagoda temples",
      "Wedding dinner in a palace courtyard restaurant",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "The ceremony",
        body: "We go early, when the light is soft and the square belongs to pigeons and flower sellers.",
        moments: [
          { time: "05:45", text: "Dressing at the hotel" },
          { time: "06:45", text: "Vows and a priest's blessing on the temple steps" },
          { time: "07:30", text: "Portraits in the square and the palace courtyards" },
          { time: "08:30", text: "Cycle rickshaws through the bazaar to breakfast" },
          { time: "19:00", text: "Wedding dinner in a palace courtyard restaurant" },
        ],
      },
      { day: "Day 2", title: "Departure", body: "A free morning, then transfer to the airport." },
    ],
    included: [
      { group: "Place and permissions", items: ["Entry to the square for everyone", "The permission needed for a short ceremony and photography"] },
      { group: "Ceremony", items: ["A Hindu priest's blessing, or symbolic vows", "Garlands, tika and flowers", "Nepali attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Hair and make-up before dawn", "A guide who knows the square"] },
      { group: "Food and rooms", items: ["One night in a heritage hotel", "Breakfast in the old city and the wedding dinner"] },
      { group: "Transport", items: ["Airport transfers", "Decorated cycle rickshaws"] },
      coordination,
    ],
    ceremonies: ["Hindu blessing", "Symbolic vows"],
    extras: ["A filmmaker", "A dinner for more guests", "A second night and a day in Bhaktapur"],
    gettingThere: "Fly to Kathmandu. The square is half an hour from the airport.",
    stay: "A heritage hotel in Kathmandu.",
    goodToKnow: [
      permissionFirst("the Hanuman Dhoka museum office and the city"),
      { title: "Small and short", body: "This is a public square and a place of worship. The ceremony lasts about twenty minutes, for up to eight people, with no furniture, arch or music. That restraint is what makes it possible." },
      { title: "Still being rebuilt", body: "Some buildings were damaged in the 2015 earthquake and a few are still under repair. We choose a spot where no scaffolding is in view on your date." },
    ],
    faqs: [
      { q: "Will there be other people around?", a: "Some, even at dawn: worshippers, flower sellers and a few early visitors. Most couples find it adds to the photographs. If you want a place to yourselves, choose Patan, where the courtyard is hired for you." },
      symbolic,
    ],
  },
  {
    slug: "bhaktapur-durbar-square-vows",
    category: "courtyard",
    name: "Bhaktapur Durbar Square vows",
    place: "Bhaktapur",
    region: "Bhaktapur, Bagmati Province",
    tagline: "A medieval city of brick and carved wood, and the tallest temple in Nepal.",
    price: "USD 3,400",
    priceNote: "from, for two",
    guests: "2 to 12 guests",
    days: "3 days",
    months: "Oct to May",
    altitude: "1,400 m",
    badge: "Permission first",
    photo: "bhaktapur",
    gallery: ["bhaktapurPalace"],
    story:
      "Bhaktapur is the best preserved of the valley's three royal cities, closed to most traffic and still lived in by potters, weavers and woodcarvers. You say your vows at golden hour near the Palace of Fifty-five Windows, walk to the five-roofed Nyatapola temple for photographs, and finish with a feast and the city's famous yoghurt.",
    highlights: [
      "Vows in the palace square at golden hour",
      "Portraits on the steps of the Nyatapola temple",
      "Potters' Square and the woodcarvers' lanes",
      "A Newar feast, with Bhaktapur's king curd",
      "Two nights inside the old city walls",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive in Bhaktapur", body: "Airport pick-up, forty minutes by road. A guesthouse inside the old city, and an evening walk when the day visitors have gone." },
      {
        day: "Day 2",
        title: "The ceremony",
        body: "The square is quietest early and late, so the day is shaped around both.",
        moments: [
          { time: "07:00", text: "The morning market and Potters' Square" },
          { time: "13:00", text: "Dressing at the guesthouse" },
          { time: "16:00", text: "Vows and a blessing in the palace square" },
          { time: "16:45", text: "Portraits at the Nyatapola temple and in the lanes" },
          { time: "18:30", text: "The Newar feast in a courtyard, with musicians" },
        ],
      },
      { day: "Day 3", title: "Departure", body: "Breakfast on the rooftop, then transfer to the airport or up to Nagarkot for the sunrise." },
    ],
    included: [
      { group: "Place and permissions", items: ["City entry fees for everyone", "The permission needed for a short ceremony and photography"] },
      { group: "Ceremony", items: ["A Hindu, Newar or symbolic ceremony", "Garlands, lamps and flowers", "Newar attire on loan, if you wish"] },
      { group: "Team", items: ["Photographer, with edited photographs", "Newar musicians at the feast", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Two nights in a guesthouse in the old city", "The feast for up to twelve"] },
      { group: "Transport", items: ["Airport transfers", "A guide for the morning walk"] },
      coordination,
    ],
    ceremonies: ["Newar blessing", "Hindu ceremony", "Symbolic vows"],
    extras: ["A filmmaker", "A pottery morning for your guests", "A sunrise at Nagarkot the next day", "A larger dinner at a garden restaurant"],
    gettingThere: "Fly to Kathmandu. Bhaktapur is forty minutes from the airport.",
    stay: "A family guesthouse in a traditional brick house inside the old city.",
    goodToKnow: [
      permissionFirst("Bhaktapur Municipality"),
      { title: "Small and short", body: "The ceremony in the square lasts about twenty minutes, for up to twelve people, with no furniture or amplified music. The feast afterwards is in a private courtyard, where you can stay as long as you like." },
      { title: "On foot", body: "The old city is closed to most vehicles. Expect ten minutes' walk on brick paving between the guesthouse, the square and the feast." },
    ],
    faqs: [
      { q: "How is Bhaktapur different from Patan?", a: "Patan gives you a private palace courtyard in the evening. Bhaktapur gives you a whole medieval city to wander, with a shorter ceremony in a public square. Bhaktapur is quieter at night." },
      symbolic,
    ],
  },

  // Scenic hills
  {
    slug: "dhulikhel-mountain-view-wedding",
    category: "scenic",
    name: "Dhulikhel mountain view wedding",
    place: "Dhulikhel",
    region: "Kavre, Bagmati Province",
    tagline: "A full wedding at a hilltop resort, with the Himalaya along the horizon.",
    price: "USD 9,000",
    priceNote: "from, for 30 guests",
    guests: "20 to 120 guests",
    days: "3 days",
    months: "Oct to Apr",
    altitude: "1,550 m",
    featured: true,
    photo: "dhulikhel",
    gallery: ["dhulikhelDawn"],
    story:
      "Dhulikhel is an old Newar town on a ridge an hour and a half from Kathmandu airport. Its resorts face north to a long line of snow peaks. Everything happens in one place: the welcome dinner, the ceremony on the lawn, the party and the rooms. It is the easiest way to bring a large family to Nepal and still wake up to the mountains.",
    highlights: [
      "The whole resort for your party",
      "A ceremony on the lawn facing the Himalaya",
      "Room for mehendi, sangeet and a reception",
      "An hour and a half from the airport, with no flights",
      "Easy for grandparents and children",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival and welcome", body: "Airport pick-ups through the day. Tea on the terrace, then a welcome dinner with music. For Indian weddings, this is the evening for mehendi." },
      {
        day: "Day 2",
        title: "The wedding day",
        body: "The mountains are clearest at sunrise, so the day begins with them.",
        moments: [
          { time: "06:15", text: "Sunrise on the peaks from the terrace, with tea" },
          { time: "09:00", text: "Breakfast, then a walk in the old town for those who want it" },
          { time: "13:00", text: "Dressing" },
          { time: "15:30", text: "The ceremony on the lawn" },
          { time: "17:00", text: "Portraits in the last light" },
          { time: "19:00", text: "Dinner, speeches and dancing" },
        ],
      },
      { day: "Day 3", title: "Farewell", body: "A late breakfast, then transfers to the airport. Many guests add the monastery at Namobuddha, half an hour away." },
    ],
    included: [
      { group: "Place and permissions", items: ["The lawn, the terrace and a hall as the rain backup", "Sound and lighting for the evening"] },
      { group: "Ceremony", items: ["A Hindu, Buddhist, Christian or symbolic ceremony", "The mandap or arch, flowers and seating", "The priest or celebrant"] },
      { group: "Team", items: ["Photographer and filmmaker", "Decorator and florist", "Musicians for the ceremony and a DJ for the evening", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Two nights for 30 guests in shared double rooms", "All meals, with the welcome dinner and the wedding dinner"] },
      { group: "Transport", items: ["Airport transfers for every guest"] },
      coordination,
    ],
    ceremonies: ["Hindu ceremony", "Buddhist blessing", "Christian ceremony", "Symbolic vows"],
    extras: ["Mehendi and sangeet evenings", "A baraat procession with a band", "A morning at Namobuddha monastery", "An Everest scenic flight for guests", "Bar service"],
    gettingThere: "Fly to Kathmandu. Dhulikhel is 30 km east, about an hour and a half by road.",
    stay: "A hilltop resort with mountain-facing rooms. We hold the whole property where the guest count allows.",
    goodToKnow: [
      { title: "The view", body: "The peaks are clearest from October to December and again in late February and March, mostly in the first hours of the day. In April haze often hides them by mid-morning. We cannot promise the mountains, only the best odds." },
      { title: "Weather", body: "A hall beside the lawn is held as the backup, so rain changes the place, not the day." },
      { title: "The resort", body: "We work with a short list of resorts and name yours in the quote, with its rooms, rules on music hours and bar prices." },
    ],
    faqs: [
      { q: "Can you host a full Indian wedding here?", a: "Yes. There is room for mehendi, sangeet, the baraat, the ceremony and a reception across two or three days, with a pandit, vegetarian or Jain kitchens and a band. Indian citizens do not need a visa for Nepal." },
      { q: "What does it cost per extra guest?", a: "Your quote gives one price per added guest, covering their room share, meals and transfers. It varies with the resort and the season." },
      symbolic,
    ],
  },
  {
    slug: "nagarkot-sunrise-wedding",
    category: "scenic",
    name: "Nagarkot sunrise wedding",
    place: "Nagarkot",
    region: "Bhaktapur, Bagmati Province",
    tagline: "Vows at sunrise on a ridge above the clouds, an hour and a half from the airport.",
    price: "USD 6,200",
    priceNote: "from, for 20 guests",
    guests: "2 to 60 guests",
    days: "3 days",
    months: "Oct to Apr",
    altitude: "2,175 m",
    photo: "nagarkot",
    gallery: [],
    story:
      "Nagarkot is the ridge where Kathmandu comes to watch the sun rise. On a clear morning the valleys below fill with cloud and a long line of the Himalaya stands above it, with the Langtang peaks closest. You say your vows on a terrace as the first light crosses the snow, and the day is still young when you sit down to breakfast as a married couple.",
    highlights: [
      "A sunrise ceremony facing the Himalaya",
      "Valleys filled with cloud below the terrace",
      "A long wedding breakfast in the sun",
      "An evening by the fire, with music",
      "Bhaktapur's old city half an hour away",
    ],
    itinerary: [
      { day: "Day 1", title: "Up to the ridge", body: "Airport pick-ups and the drive to Nagarkot, about an hour and a half. Sunset from the terrace and a welcome dinner by the fire." },
      {
        day: "Day 2",
        title: "The wedding day",
        body: "The ceremony is at sunrise. If the morning is cloudy, it moves to the late afternoon, when the light is warm.",
        moments: [
          { time: "05:15", text: "Hair and make-up, tea brought to the rooms" },
          { time: "06:15", text: "Guests gather on the terrace with blankets" },
          { time: "06:30", text: "The ceremony as the sun rises" },
          { time: "07:30", text: "Portraits above the clouds" },
          { time: "08:30", text: "The wedding breakfast" },
          { time: "18:30", text: "Dinner, music and a bonfire" },
        ],
      },
      { day: "Day 3", title: "Farewell", body: "One more sunrise for those who want it, then transfers to the airport, with a stop in Bhaktapur if you add it." },
    ],
    included: [
      { group: "Place and permissions", items: ["The resort terrace for the ceremony and a hall as the backup", "Blankets, heaters and seating for the early start"] },
      { group: "Ceremony", items: ["A Hindu, Buddhist or symbolic ceremony", "The arch or mandap and flowers", "The priest or celebrant"] },
      { group: "Team", items: ["Photographer and filmmaker", "Decorator and florist", "Musicians for the evening", "Hair and make-up for the couple"] },
      { group: "Food and rooms", items: ["Two nights for 20 guests in shared double rooms", "All meals, with the wedding breakfast and dinner"] },
      { group: "Transport", items: ["Airport transfers for every guest"] },
      coordination,
    ],
    ceremonies: ["Hindu ceremony", "Buddhist blessing", "Symbolic vows"],
    extras: ["An elopement version for two", "An afternoon in Bhaktapur with a Newar feast", "A helicopter to Langtang for the couple", "Bar service"],
    gettingThere: "Fly to Kathmandu. Nagarkot is 32 km east, about an hour and a half by road, the last part winding uphill.",
    stay: "A ridge-top resort with mountain-facing rooms and open fires.",
    goodToKnow: [
      { title: "The view", body: "October to December and late February to March give the clearest mornings. Cloud and haze are always possible, so the schedule lets us switch between sunrise and late afternoon on the day." },
      { title: "It is cold at dawn", body: "Close to freezing in winter. We supply blankets, heaters and hot drinks, and the ceremony is kept to half an hour." },
      { title: "For two, too", body: "This package also works as an elopement for the couple alone, at a much lower price. Ask for the two-person quote." },
    ],
    faqs: [
      { q: "Dhulikhel or Nagarkot?", a: "Nagarkot is higher, closer to the peaks and made for sunrise, but its resorts are smaller. Dhulikhel is lower and warmer, with larger resorts that suit big parties and several days of events." },
      symbolic,
    ],
  },
];

export const packageBySlug = (slug: string) => packages.find((pkg) => pkg.slug === slug);
export const packagesIn = (category: CategoryId) => packages.filter((pkg) => pkg.category === category);
export const categoryById = (id: CategoryId) => categories.find((category) => category.id === id)!;
export const featuredPackages = packages.filter((pkg) => pkg.featured);
