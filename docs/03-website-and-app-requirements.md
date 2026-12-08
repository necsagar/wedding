# Website and app requirements: Nepal destination weddings

Dec 7, 2026 · @foofighter

## Summary

This document fixes what the website and the app must contain, page by page and screen by screen, so that building can start the day you say so. Nothing is built until then.

The website and app follow Wedy's structure one for one: the same kinds of pages, the same order of sections on the home page, the same booking flow and the same app features, each filled with Nepal content. Section 2 maps every Wedy page and feature to ours.

One limit applies. We take Wedy's structure, features and flows, and we write our own words, shoot our own films and photos, and draw our own logo, colours and layouts. Copying their text, images or exact look would infringe their copyright and brand, and we launch in the United States, which is their home market. A legal notice in launch month would cost more than original design does. Everything a visitor can do on Wedy, they can do on ours.

| Part | What this document fixes |
| --- | --- |
| Website | 24 page types, each with its sections in order, its content and its rules |
| Booking | One flow from enquiry to review, with nine states |
| App | One app for iOS and Android with three modes: couple, guest and partner |
| Operations | A coordinator console, a partner portal and a planner portal |
| Payments | Prices in USD, INR and NPR, staged payments, and the gateways to arrange |
| Design | Our own colours, type, components and photography rules |
| Technology | Next.js website, React Native app, one PostgreSQL database |

Requirements carry an ID such as HOME-03 so that each can be built, tested and signed off by number. "Must" marks what release 1 cannot launch without. "Later" marks what waits for release 2 or 3.

Three things outside the software decide the start date: the name and domain, a route to accept foreign cards, and films of the first three places. They are listed in the last section with everything else needed from you.

## Wedy mapped to ours

Every page and feature found on Wedy's website and app listing has an equivalent below. I opened Wedy's home, real weddings, about, Shark Tank, cancellation policy and blog pages and its App Store listing on 7 December 2026. Its search pages are closed to automated readers, so the search and detail pages are specified from its navigation and app description, and you should look them over yourself before sign-off.

### Website

| Wedy has | What it does | Ours |
| --- | --- | --- |
| Menu: Home, Elopement Packages, Wedding Venues, Vendors, Real Weddings, About, As Seen on Shark Tank, For Vendors, Blog, Log In | Sends visitors to the three things they can browse, then to proof | Menu: Home, Packages, Places, Wedding Teams, Real Weddings, About, Why Nepal, For Partners, Journal, Log In |
| Hero with headline, two buttons, a search bar (where, wedding type), a rating badge and a press strip | States the promise and starts a search | The same, over film of a real wedding. Search by place category, wedding type, month and guests |
| Venue partners section | Shows curated venues | Places in our four categories, each opened by its story |
| Vendors section | Shows hand-picked vendors | Wedding teams: village hosts, priests and lamas, photographers, cooks, musicians |
| Three package cards with a number, a name, a price and a "Popular" tag | Makes the price visible on the first page | Three package cards with prices in the visitor's currency |
| How it works, four steps | Explains the purchase | Four steps: choose your place and package, meet your coordinator, choose your ceremony and team, arrive and celebrate |
| Audience pitch with a button | Names who it is for | The same, written for couples abroad |
| Real weddings samples | Proof | The same, from our showcase weddings |
| Testimonials with counters for hours saved and money paid to vendors | Proof in numbers | Testimonials, with a counter of money paid to villages and local teams. Real figures only |
| Comparison table, traditional planning against Wedy | Shows the work removed | Our eleven-row table, planning it yourself against planning with us |
| Press cards | Borrowed trust | Press about us, once it exists. Hidden until then |
| Closing banner with a button | Last push | The same |
| FAQ, eight questions | Removes doubts | FAQ, twelve questions, with Nepal's own: legal marriage, altitude, seasons, weather |
| Footer with legal links, social links, app badges, email, phone and city | Contact and trust | The same, with our offices in Nepal, the United States and Australia |
| Search with tabs for packages, venues and vendors | Browse and filter | Packages, Places and Wedding Teams as three indexes with shared filters |
| Real weddings index with filters for size, setting and venue type; each entry has the budget, venue, vendor breakdown and gallery | Proof with real numbers | The same filters adapted, and each story shows place, guest count, total cost and the team by name |
| About page: founder story, founder bios, five reasons to choose, app download, one testimonial | Trust in the people | The same structure with your story |
| Shark Tank page: a long article on the company's best-known moment | Credibility | "Why Nepal": the country's own best-known wedding moments, told as an article |
| Cancellation policy with payment timing, refund tiers, one free date change and vendor penalties | Sets the terms | Our own policy with the same parts, plus weather and flight terms |
| Terms and privacy pages | Compliance | The same, written for Nepal, the United States and Australia |
| Blog of place guides and cost guides | Search traffic | Journal of place guides, cost guides and season guides |
| Separate vendor site with paid software plans | Recruits and serves vendors | For Partners pages and a free partner portal. Paid plans wait for release 3 |

### App

| Wedy's app lets a couple | Ours |
| --- | --- |
| Browse packages and see cost breakdowns | The same |
| Find vendors by location, price, date and category | Browse wedding teams by place, role and date |
| Chat with vendors and work with a planner | Chat with the coordinator, who speaks for the team. Direct vendor chat is later |
| Build a package and add photography, flowers, makeup, catering or a coordinator | Customise a package: guests, ceremony, team choices, add-ons, with a live total |
| See vendor availability and the final vendor list | The same |
| Review the wedding timeline | The same, day by day, readable without signal |
| Book a free consultation and book vendors | Book a video call, pay the deposit, follow the payment schedule |
| See real couples' packages with costs | The same |

| Wedy's app lets a vendor | Ours |
| --- | --- |
| Create a free profile | The same, for vendors, venues and village committees |
| Manage clients in a dashboard and message them | See bookings and message the coordinator |
| Sync a calendar and set prices by date | Mark available dates. Calendar sync and date pricing are later |
| Create invoices, contracts and payment schedules | See payouts due and paid. We issue the contract and collect the money |

Ours adds three things Wedy does not need: a guest mode, because guests fly to another country; offline reading, because villages have weak signal; and permits and community agreements shown on each place.

## Staying clear of Wedy's rights

Using the same kinds of pages, sections and features as Wedy is safe, and reproducing how its site looks is not, even without its photos or text. These rules keep us on the safe side. They are general principles and not legal advice, so a lawyer who handles intellectual property in the United States reviews the designs before launch.

| What | Protected by | Can we use it |
| --- | --- | --- |
| The business idea: fixed-price packages, a planner, one contract | Nothing; ideas are free | Yes |
| Page types and features: search, package pages, real weddings, booking flow, app functions | Nothing; function is free | Yes |
| Common patterns: a hero, cards, numbered steps, a comparison table, an FAQ | Nothing; they are standard across the web | Yes |
| Their text, including headings, step names, table wording, FAQ answers and figures such as "145+ hours" | Copyright | No. Ours is written fresh |
| Their photos, films, icons and illustrations | Copyright | No |
| Their code and style sheets | Copyright | No. Ours is written from nothing |
| Their name, logo and slogans | Trademark | No, and not in adverts or search keywords either |
| The overall look of their site: the particular combination of colours, type, spacing and imagery that makes it recognisable | Trade dress and unfair competition law in the United States; passing off and consumer law in Australia | No. A visitor must never mistake our site for theirs |

- **IP-01 (must).** No file, line of code, style sheet, image, icon or sentence is taken from Wedy's website or app. Nobody on the project downloads or scrapes their site.
- **IP-02 (must).** Our colours, typefaces, logo, icons, photography and spacing come from our own design system, and a side-by-side comparison with Wedy's home page is part of the design approval. If the two could be confused at a glance, ours changes.
- **IP-03 (must).** Every heading, label, step name, table row and FAQ answer is written by us for Nepal. No Wedy figure or claim is reused.
- **IP-04 (must).** Wedy is not named anywhere on our site, in our adverts or in our search keywords, and nothing suggests a connection to it or to Shark Tank.
- **IP-05 (must).** We keep dated records of our own work: these documents, the design files and the repository history. They show the work was created independently if it is ever questioned.
- **IP-06 (must).** Our own name and logo are searched and registered as trademarks in Nepal, the United States and Australia before launch.
- **IP-07 (must).** Every photo, film, font, icon set and piece of music we use has a licence or a signed release on file.

Where we improve on Wedy and so look least like it: film in place of still photos, places grouped by story, the people of each place named, permissions and community payments shown on every package, a guest mode, and prices in three currencies.

## Users and roles

Eight kinds of people use the system, and each sees only what its role allows.

| Role | Who | Signs in | Can do |
| --- | --- | --- | --- |
| Visitor | Anyone browsing | No | Browse everything public, see prices, send an enquiry, book a call |
| Couple | The two people marrying, each with their own login on one wedding | Email link, Google or Apple | Customise and book, pay, manage guests, chat with the coordinator, read the timeline, review |
| Family helper | A parent or friend the couple invites | Email link | See the wedding and guests; edit guests if the couple allows. Cannot pay or cancel |
| Guest | An invited guest | A private link, no password | RSVP, enter travel details, read the itinerary and travel advice |
| Coordinator | Our staff, in Nepal, the United States or Australia | Email and a second factor | Run the weddings assigned to them: quotes, team, timeline, guests, messages |
| Partner | A venue, vendor or village committee | Phone number with a one-time code, or email | Keep a profile and available dates, accept bookings, see payouts |
| Planner or agent | An Indian planner or a travel agent | Email and password, after approval | See net rates, make enquiries and bookings for their clients |
| Admin | Our operations, finance and content staff | Email and a second factor | Everything: content, prices, bookings, payouts, refunds, users, reports |

- **ROLE-01 (must).** Every screen and every data request checks the role on the server. Hiding a button is not access control.
- **ROLE-02 (must).** A couple's data is visible only to that couple, their helpers, their coordinator and admins. Partners see only the bookings they are part of, and never guests' passports or the couple's payments.
- **ROLE-03 (must).** Partners can sign in by phone, because many village hosts do not use email.
- **ROLE-04 (must).** Every staff action on a booking, a price, a payout or a refund is written to an audit log with who, what and when.

## Website

The website has 24 page types. The home page follows Wedy's order of sections exactly, and every other page follows the pattern of its Wedy equivalent with our content.

### Site map

| No. | Page | Address | Release |
| --- | --- | --- | --- |
| 1 | Home | / | 1 |
| 2 | Packages index | /packages | 1 |
| 3 | Package page | /packages/\[package\] | 1 |
| 4 | Places index | /places | 1 |
| 5 | Category page, one for each of the four categories | /places/\[category\] | 1 |
| 6 | Place page | /places/\[category\]/\[place\] | 1 |
| 7 | Wedding teams index | /teams | 1 |
| 8 | Team profile | /teams/\[name\] | 1 |
| 9 | Real weddings index | /real-weddings | 1 |
| 10 | Real wedding story | /real-weddings/\[story\] | 1 |
| 11 | Elope in Nepal | /elope-in-nepal | 1 |
| 12 | Indian weddings in Nepal | /indian-weddings-in-nepal | 1 |
| 13 | For Nepali couples, in Nepali | /ne | 1 |
| 14 | How it works | /how-it-works | 1 |
| 15 | Plan: guides to law, seasons, altitude, visas and money | /plan and /plan/\[guide\] | 1 |
| 16 | About | /about | 1 |
| 17 | Why Nepal | /why-nepal | 1 |
| 18 | Journal | /journal and /journal/\[article\] | 1 |
| 19 | For partners, with sign-up | /partners | 1 |
| 20 | For planners and agents | /planners | 1; portal in 2 |
| 21 | Contact and book a call | /contact | 1 |
| 22 | Legal: terms, privacy, cancellation and weather policy, community commitment | /terms, /privacy, /cancellation-policy, /community | 1 |
| 23 | Sign in and the couple's account | /login and /account | 1 |
| 24 | The couple's wedding page for guests | /w/\[code\] | 1 |

### On every page

- **GLOB-01 (must).** Header with logo, the ten menu items, a currency switch, a language switch, Log In and a "Book a call" button. It stays visible on scroll. On a phone the menu opens as a full-screen drawer.
- **GLOB-02 (must).** Prices show in USD by default, INR for visitors in India and NPR for visitors in Nepal. The visitor can change the currency and the choice is remembered. Each package holds its own price in each currency, set by us. Prices are not converted live, so a quoted price never moves with the exchange rate.
- **GLOB-03 (must).** English at launch. The pages for Nepali couples are in Nepali. Hindi is later. Each language has its own address prefix.
- **GLOB-04 (must).** Footer with the menu again, legal links, social links, app store badges once the app is live, email, phone and WhatsApp, and the addresses of the Nepal office and the contacts in the United States and Australia.
- **GLOB-05 (must).** A WhatsApp button and a "Book a call" button float on every page. Call slots show in the visitor's own time zone.
- **GLOB-06 (must).** No price appears without its itemised list one tap away. Every "from" price states the guest count it is based on.
- **GLOB-07 (must).** Ratings, review counts, wedding counts and money counters are read from the database. Nobody types them into a page, so they cannot be inflated.
- **GLOB-08 (must).** Every photo and film is ours or licensed, carries a text description, and shows only people who agreed in writing.
- **GLOB-09 (must).** Each page has its own title, description and share image, and marks up packages, places, reviews and questions for search engines.
- **GLOB-10 (must).** A consent banner appears where the visitor's law requires one, and tracking waits for consent there.

### Page 1: Home

The sections appear in this order, which is Wedy's order.

| ID | Section | What it shows | Draft words and rules |
| --- | --- | --- | --- |
| HOME-01 | Hero | A silent film loop of a real wedding, 10 to 15 seconds, with a still image while it loads | Headline: "Marry in the Himalaya." Line under it: "One price, one team, every guest looked after." Buttons: "See real weddings" and "Browse packages" |
| HOME-02 | Search bar | Four fields: where, wedding type, month, guests | Where lists the four categories and their places. Wedding type lists elopement, village wedding, heritage or lakeside wedding, Indian wedding, vow ceremony. Search opens the packages index, filtered |
| HOME-03 | Trust strip | Rating badge and press logos | The badge appears once ten verified reviews exist. Press logos appear only for real coverage. Until then the strip states our registration and payment protection |
| HOME-04 | Places | Four tiles, one per category, each with its one-line story | "At base camps", "Bed of mountains", "Religious destinations", "Cultural heritage sites". Link: "See all places" |
| HOME-05 | Wedding teams | Four to six people with name, role and place | Real people only: a village host, a lama, a photographer, a cook. Link: "Meet the teams" |
| HOME-06 | Packages | Three cards, each with a number, name, place, guest range, "from" price and a button; one card tagged "Popular" | 01 Annapurna sunrise elopement. 02 Gurung village wedding, tagged Popular. 03 Everest view ceremony. Link: "See all packages" |
| HOME-07 | How it works | Four numbered steps | 1 Choose your place and package. 2 Meet your coordinator. 3 Choose your ceremony and team. 4 Arrive and celebrate |
| HOME-08 | Who it is for | A short paragraph and a button | "For couples who want Nepal without the guesswork." Button: "Browse packages" |
| HOME-09 | Real weddings | Three story cards with place, guest count and total cost | Link: "See all weddings" |
| HOME-10 | Testimonials and counters | Quote cards with the couple's first names, country and place; two counters | Counters: weddings hosted, and money paid to villages and local teams. Hidden until three testimonials exist |
| HOME-11 | Comparison table | The eleven rows from the launch plan, planning it yourself against planning with us | On a phone each row becomes a card with the two answers stacked |
| HOME-12 | Press | Cards with outlet, date and headline | Hidden until real coverage exists |
| HOME-13 | Closing banner | One line and two buttons | "Your wedding in the Himalaya starts with one call." Buttons: "Book a free video call" and "Browse packages" |
| HOME-14 | FAQ | Twelve questions that open and close | The questions are listed at the end of this section |

The three home page packages take their prices from quotes gathered at scouting. The launch plan's working ranges are USD 3,500 to 6,500 for an elopement and USD 8,000 to 20,000 for a village wedding; the Everest price is not yet set.

### Pages 2 and 3: Packages

- **PKG-01 (must).** The index has a filter bar for category, place, wedding type, month, guests and budget, and can sort by recommended, price or guest count. Each card shows a photo, the name, the place and category, the guest range, the months, the "from" price and a badge such as "Booking for 2027".
- **PKG-02 (must).** A package page shows, in this order: film and gallery; name, place, guest range, months and "from" price; the buttons "Reserve with a deposit" and "Book a call"; a three-sentence story; what is included; what is not included; the price builder; a sample schedule day by day; getting there with a map; altitude and health; permissions; what the community receives; payment, cancellation and weather terms in short; reviews; questions; related packages.
- **PKG-03 (must).** "What is included" is an itemised list with quantities, grouped as place and permissions, ceremony, team, food and drink, guests' rooms, transport, coordination, and community contribution. "Not included" names international flights, visas, travel insurance and personal spending.
- **PKG-04 (must).** The price builder lets the couple set the guest count, pick the ceremony tradition, choose among three or four options for each team role, and add extras. The total updates at once and is shown as place plus base package plus add-ons.
- **PKG-05 (must).** The total is calculated on the server. The amount on the page, in the contract and at checkout is always the same number.
- **PKG-06 (must).** A package cannot be published without itemised inclusions, a price in all three currencies, months, minimum and maximum guests, cancellation terms, at least eight of our own photos, and a permission record for every place it uses.
- **PKG-07 (must).** A package with any point above 2,500 m shows the altitude notice and asks the couple to confirm they have read it before paying.
- **PKG-08 (must).** On a phone, the price and the deposit button stay fixed at the bottom of the screen.

### Pages 4 to 6: Places

- **PLC-01 (must).** The index shows the four categories as bands, each with its story line and its places as cards, and a map of Nepal with a pin for each place.
- **PLC-02 (must).** A category page opens with the category's story from the shortlist, then who it is for, the places in order, the packages in that category, and "pairs well with", which links a vow place to a celebration place.
- **PLC-03 (must).** A place page shows, in this order: film and gallery; name, district and category; a facts panel; what is behind the couple; ceremony traditions; the host community by name, in their own words; packages here; getting there with a map; weather by month; rules of the place on dress, alcohol and photography; permissions; pairs well with; real weddings here; questions.
- **PLC-04 (must).** The facts panel holds height, route and travel time from Kathmandu, best months, beds, party size and booking status.
- **PLC-05 (must).** Booking status is one of three: "Booking now", "Booking for" a named year, or "Join the waiting list". A place on the waiting list takes names and emails only.
- **PLC-06 (must).** A religious or heritage place cannot be opened for booking until its written permission is recorded in the console.

### Pages 7 and 8: Wedding teams

- **TEAM-01 (must).** The index filters by role, place and language spoken. Roles are host community, priest, lama, photographer, filmmaker, decorator, cook, musicians, hair and makeup, and transport. Cards show photo, name, role, places served and rating.
- **TEAM-02 (must).** A profile shows past work, a short introduction, places served, the packages the person is part of, reviews, and a "checked by us" panel that says what was checked.
- **TEAM-03 (must).** Team members are booked inside a package, not on their own, and profiles show no phone number or email. This differs from Wedy, which also lets couples book single vendors. It can change in release 3.

### Pages 9 and 10: Real weddings

- **REAL-01 (must).** The index filters by wedding type, category, guest count and season.
- **REAL-02 (must).** A story shows film and gallery, the couple's first names and country, the place, the month and year, the guest count, the package, the total cost with its breakdown, the team by name, the couple's words, and a button "Plan one like this" that opens the same package in the price builder.
- **REAL-03 (must).** A story is published only with the couple's written consent, and its cost only with their consent to that too. A wedding we paid for or discounted says so on the page.

### Pages 11 to 13: Pages for each kind of couple

| ID | Page | Sections |
| --- | --- | --- |
| ELOPE-01 | Elope in Nepal | Film; base camp and vow ceremony packages; legal against symbolic in three lines; what to wear at altitude; two real stories; questions |
| INDIA-01 | Indian weddings in Nepal | No visa needed, with a link to the official rule; flight times from Delhi, Mumbai, Kolkata and Bengaluru; pandit and rituals; vegetarian and Jain catering; hotel blocks; Janakpur, Pashupatinath and Muktinath; prices in INR; a line for planners |
| NE-01 | For Nepali couples, in Nepali | Own-village weddings; the court marriage day; city packages in NPR; auspicious dates; payment by eSewa, Khalti and bank transfer |

### Pages 14 to 22: Supporting pages

| ID | Page | Sections and rules |
| --- | --- | --- |
| HOW-01 | How it works | The four steps in full; the payment schedule; what the coordinator does before, during and after; the comparison table |
| PLAN-01 | Plan | Guides: is it legal, when to come, altitude and health, visas and arrival, money, what guests should expect; a budget calculator |
| PLAN-02 | Plan | The legal guide names the lawyer who reviewed it and the date. The health guide names the doctor and the date. Neither can be published without them |
| ABOUT-01 | About | Your story; the founders; five reasons to choose us; community commitments; offices; app badges; one testimonial |
| WHY-01 | Why Nepal | An article: the village wedding in Gorkha in December 2026, the wedding on the summit of Everest in 2005, and the four categories. It links to the news coverage and says plainly that we did not organise those weddings |
| JOUR-01 | Journal | Categories: place guides, cost guides, seasons, ceremonies, real weddings, news. Each article has an author, a date and a block linking to the matching package. Newsletter sign-up |
| PART-01 | For partners | Who can join; how bookings and payouts work; the village fund; a sign-up form asking role, place, phone and photos. In English and Nepali |
| AGENT-01 | For planners and agents | Net rates explained; familiarisation visits; an application form |
| CONT-01 | Contact | A calendar to book a video call; a form asking names, country, month, guests, places of interest and budget band; WhatsApp; offices and hours |
| CONT-02 | Contact | Every enquiry creates a lead in the console, sends an automatic reply within a minute, and is answered by a person within one working day |
| LEGAL-01 | Legal | Terms; privacy; cancellation and weather policy; community commitment. Each shows its version date |

Page 23, the account, is specified under booking. Page 24, the couple's wedding page, is specified under guests.

### The twelve questions in the FAQ

1. How does it work?
2. What does the price include, and are there any other fees?
3. Will our marriage be legally recognised at home?
4. Can we change what is in a package?
5. How do you check the places and the people?
6. What happens if weather closes a road or cancels a flight?
7. What is your cancellation policy?
8. How do we pay, and how is our money protected?
9. Is the altitude safe for us and for our guests?
10. When is the best time of year?
11. Do you look after our guests' travel?
12. Can the two of us elope with no guests?

Answers are written after the legal, medical and payment questions in the last section are settled, because six of the twelve depend on them.

## Booking and the couple's account

A booking moves through nine states, and the system, not a person's memory, decides what can happen in each.

_Diagram (booking states · 9 states from enquiry to completion): shown in the [live document](https://claude.ai/artifact/VWcf9GRg4w6SjPx32d3qrs)._

A date is held for the couple only from Reserved onward. Cancellation is possible from Reserved, Planning or Paid in full.

| State | What it means | What moves it on |
| --- | --- | --- |
| 1 Enquiry | A form, a WhatsApp message or a saved package from a visitor | The visitor books a call, or a coordinator books one for them |
| 2 Call booked | A video call has a time and a coordinator | The call takes place |
| 3 Quote sent | An itemised quote with a fixed total, valid for 14 days | The couple accepts, signs and pays the deposit |
| 4 Reserved | Deposit cleared, contract signed, date held | Every partner in the team accepts the booking |
| 5 Planning | Team confirmed; guests, schedule and travel are being arranged | The last scheduled payment clears |
| 6 Paid in full | Nothing is owed | The couple arrives in Nepal |
| 7 In progress | The wedding days | The couple departs |
| 8 Completed | Delivered; partners are paid; a review is requested | End |
| 9 Cancelled | Ended early by the couple, by us or by a place | End, after any refund |

### Rules

- **BOOK-01 (must).** A visitor can enquire and book a call without an account. The account is created when they accept a quote, by a link sent to their email.
- **BOOK-02 (must).** Call slots are offered by coordinators in Nepal, the United States and Australia, and shown in the visitor's time zone.
- **BOOK-03 (must).** A quote is built by the coordinator from a package and the couple's choices. It lists every item, states the total in one currency, and expires after 14 days. An expired quote returns the booking to Enquiry.
- **BOOK-04 (must).** To reserve, the couple accepts the quote, signs the contract on screen and pays the deposit. The signed contract is stored as a file with the time and the signer's details. The date is confirmed only when the deposit has cleared.
- **BOOK-05 (must).** Each partner in the team accepts the booking in the portal within five days, or the coordinator records their acceptance after a phone call. If a partner declines, the coordinator offers an equal replacement. If the place itself declines, the couple gets everything back, including the deposit.
- **BOOK-06 (must).** The account shows the payment schedule. Reminders go out 14, 7 and 1 days before each payment. Every payment produces a receipt by email and in the account.
- **BOOK-07 (must).** The couple can change the guest count and add-ons until 30 days before arrival. The total recalculates, the change is logged, and the next payment adjusts.
- **BOOK-08 (must).** One date change is free until 90 days before arrival if the place and team are available. This follows Wedy's one free reschedule.
- **BOOK-09 (must).** Before the final payment, the couple confirms the health notice for any package above 2,500 m and confirms that they hold travel insurance.
- **BOOK-10 (must).** Seven days after departure the couple is asked for a review. Reviews come only from completed bookings, and we do not edit what a couple says.
- **BOOK-11 (must).** A coordinator can move a booking between states only along the arrows above. Any other move needs an admin and a written reason.

### The account, page 23

| ID | Screen | What it shows |
| --- | --- | --- |
| ACC-01 | Home | Days to go, the next thing to do, the coordinator's name, photo and contact |
| ACC-02 | Our wedding | The package, every included item, the team by name, the day-by-day schedule |
| ACC-03 | Guests | The guest list, RSVP status, arrival details, rooms; the link to the wedding page |
| ACC-04 | Payments | The schedule, what is paid and due, receipts, the pay button |
| ACC-05 | Documents | Contract, receipts, permissions for the place, travel and health guides |
| ACC-06 | Messages | The conversation with the coordinator, with photos and files |
| ACC-07 | Settings | Names, contact details, the partner's login, family helpers, notification choices |

The 14-day quote, the five-day partner acceptance, the 30-day change limit and the 90-day date change are my working numbers. Confirm or change them.

## Guests and the mobile app

Guests are served on the web from release 1, through the couple's wedding page. The app comes in release 2 as one download for iOS and Android with three modes: couple, guest and partner.

### The couple's wedding page, page 24

- **GUEST-01 (must).** Each booking gets a private page at its own address, opened by a link or code the couple shares. Search engines do not index it.
- **GUEST-02 (must).** The page shows the couple's names and photo, the place, the dates, the schedule the couple chooses to share, how to get there, what to pack, the altitude and health notice, visa information, and the coordinator's contact.
- **GUEST-03 (must).** A guest answers the invitation with name, yes or no, number in the party, meal needs and any mobility or health needs. No account or password is needed.
- **GUEST-04 (must).** A guest who says yes enters arrival and departure flights. The coordinator sees a single arrivals list for airport pickups.
- **GUEST-05 (must).** The couple and the coordinator see who has answered, who has not, and totals for rooms, meals and transfers.
- **GUEST-06 (later).** Guests pay for their own rooms and side trips on the page.
- **GUEST-07 (must).** Passport details are collected only where a permit or a flight needs them, shown only to the coordinator, and deleted 60 days after departure.

### App, couple mode

| ID | Screen | What it does |
| --- | --- | --- |
| APP-01 | Welcome and sign in | Email link, Google or Apple. A visitor can browse without signing in |
| APP-02 | Explore | Packages, places in four categories, wedding teams and real weddings, with the same filters as the website |
| APP-03 | Package | The package page with the price builder and live total |
| APP-04 | Saved | Packages and places the couple has saved, and a side-by-side comparison of up to three |
| APP-05 | Our wedding | Days to go, the next thing to do, the package, the items, the team |
| APP-06 | Schedule | The day-by-day timeline, with live status on the wedding days: "guests have left the hotel", "helicopter confirmed" |
| APP-07 | Guests | The list, answers, arrivals and rooms; send or resend invitations |
| APP-08 | Payments | Schedule, pay, receipts |
| APP-09 | Messages | Chat with the coordinator, with photos, files and voice notes |
| APP-10 | Plan | Checklist, budget view, the guides |
| APP-11 | Book a call | The same calendar as the website |
| APP-12 | Settings | Profile, partner's login, helpers, notifications, language, currency |

### App, guest mode

| ID | Screen | What it does |
| --- | --- | --- |
| APP-20 | Join | Opens from the invitation link or by typing the wedding code. No password |
| APP-21 | The wedding | Place, dates, schedule, dress guidance, weather |
| APP-22 | My trip | Own flights, pickup time and driver, room, transfers |
| APP-23 | Good to know | Altitude and health, packing, money, local customs, emergency numbers |
| APP-24 | Side trips | Everest flight, safari, paragliding and treks to request. Payment in the app is later |
| APP-25 | Help | Call or message the coordinator |

### App, partner mode

| ID | Screen | What it does |
| --- | --- | --- |
| APP-30 | Sign in | Phone number and a one-time code |
| APP-31 | Bookings | New requests to accept or decline; confirmed bookings with date, place, guest count and what is expected of them |
| APP-32 | Calendar | Mark dates as available or taken |
| APP-33 | Payouts | What is due, what is paid, and when |
| APP-34 | Profile | Photos, description, places served |
| APP-35 | Messages | Chat with the coordinator |

### Rules for the app

- **APP-40 (must).** The schedule, the guest's trip, the guides, emergency numbers and the coordinator's phone number are stored on the phone and open with no signal. They refresh when signal returns.
- **APP-41 (must).** Notifications are sent for a new message, a payment due, a change to the schedule, a pickup time and a new booking request. Each kind can be switched off.
- **APP-42 (must).** Partner mode is in English and Nepali from its first release.
- **APP-43 (must).** The app and the website share one account and one set of data. Anything done in one shows in the other at once.
- **APP-44 (must).** The app runs on iOS and Android versions released in the last four years, and is usable on a small, low-cost Android phone, which is what many partners carry.
- **APP-45 (must).** A user can delete their account from inside the app, as both app stores require.
- **APP-46 (later).** Direct chat between a couple and a vendor, calendar sync for partners, and prices by date.

## Operations tools

The promise of one team and one price is kept by three tools the public never sees: a console for our staff, a portal for partners, and a portal for planners and agents.

### Console for coordinators and admins

| ID | Module | What staff can do | Release |
| --- | --- | --- | --- |
| OPS-01 | Leads | See every enquiry with its source and country, assign it, log calls and notes, set a follow-up date | 1 |
| OPS-02 | Quotes | Build a quote from a package, adjust items, set the total and send it | 1 |
| OPS-03 | Bookings | See every booking by state, date and place; open one to see its items, team, guests, payments, documents and messages | 1 |
| OPS-04 | Calendar | See which place and which team member is held or booked on which date, so nothing is sold twice | 1 |
| OPS-05 | Guests | Arrival lists, room lists and meal counts per wedding, ready to print or export | 1 |
| OPS-06 | Run sheet | A checklist per wedding from 90 days before to departure, with who does what by when; ticked off on a phone | 1 |
| OPS-07 | Places | Each place's facts, booking status, seasons, capacity, community agreement and permissions, each with a file and an expiry date | 1 |
| OPS-08 | Partners | Approve sign-ups, record what was checked, see ratings and past bookings, suspend a partner | 1 |
| OPS-09 | Packages and prices | Create and edit packages, items, team options, add-ons and prices in three currencies; publish and unpublish | 1 |
| OPS-10 | Content | Edit pages, stories, guides, journal articles, questions and translations without a developer | 1 |
| OPS-11 | Payments | See payments received and due, issue refunds, record bank transfers by hand | 1 |
| OPS-12 | Payouts | See what each partner and village fund is owed per wedding, mark it paid, attach proof | 1 |
| OPS-13 | Reviews and stories | Approve reviews for publication, build real wedding stories, record consent | 1 |
| OPS-14 | Complaints | Log a complaint, assign it, record the outcome | 1 |
| OPS-15 | Reports | Enquiries, bookings, revenue, margin and payouts by month, place, category and country | 2 |
| OPS-16 | Users and audit | Manage staff roles; read the audit log | 1 |

- **OPS-20 (must).** The console warns 60 days before any permission or community agreement expires, and blocks new bookings at that place once it has expired.
- **OPS-21 (must).** A place or a team member cannot be booked twice for the same date. The check happens in the database, not on the screen.
- **OPS-22 (must).** A payout to a partner is released only after the service date, and a refund above a set amount needs a second admin to approve it.
- **OPS-23 (must).** The run sheet for a package above 2,500 m includes oxygen, the nearest clinic and the evacuation route, and cannot be marked ready without them.

### Partner portal

The portal is the partner mode of the app, also available on the web from release 1 so that partners can use it before the app exists. It covers sign-up, profile, available dates, booking requests, payouts and messages, as listed under partner mode.

- **PORT-01 (must).** A village committee is one partner account with several named members, so the booking does not depend on one person's phone.
- **PORT-02 (must).** Each payout shows the wedding, the amount, the date paid and the method. The village fund payment is shown separately from payments to individuals.
- **PORT-03 (must).** A coordinator can act for a partner who cannot use the portal, and the record says the coordinator did so.

### Portal for planners and agents, release 2

- **AGENT-10.** An approved planner sees packages with net rates, makes enquiries and bookings for named clients, and sees the state and payments of each.
- **AGENT-11.** The couple of a planner's booking gets the same account, wedding page and guest tools.
- **AGENT-12.** Net rates are visible only to approved planners and to our staff.

## Payments, pricing and policy

Taking a foreign card is the one requirement that software alone cannot meet. A company registered in Nepal cannot simply switch on Stripe, so the route has to be arranged with a bank before the website can take a deposit.

### Currencies

| Customer | Currency | Pays by |
| --- | --- | --- |
| Couples from the United States, Australia and elsewhere | USD | Visa or Mastercard; bank transfer for large balances |
| Indian couples and planners | INR | Card or bank transfer. Whether INR can be charged online by a Nepali merchant is to confirm with the bank |
| Nepali couples | NPR | eSewa, Khalti, Fonepay, ConnectIPS, bank transfer |

Showing prices in Australian dollars is an open decision. My recommendation is to charge in USD and show an approximate AUD figure beside it for visitors in Australia.

### Routes for foreign cards

| Route | What sources say | Still unknown |
| --- | --- | --- |
| A. A Nepali bank's card gateway | Nabil Bank's gateway takes Visa, Mastercard and UnionPay with 3-D Secure ([ICT Frame, April 2026](https://ictframe.com/?p=112959)). NMB Bank's gateway, with Nepal Clearing House, takes Visa and Mastercard issued in Nepal or abroad ([Himalayan Times, December 2025](https://thehimalayantimes.com/business/nmb-bank-launches-new-card-payment-gateway)) | Currencies charged and settled, fees, the limit per transaction, refunds, and what the bank requires of a travel seller |
| B. A company in the United States or Australia with a standard processor | Possible because you plan an office or contact in both countries. Stripe does not list Nepal for standard card acceptance and is reachable there only through Khalti payment links ([Gadgetbyte, May 2026](https://gadgetbytenepal.com/nepal-may-finally-legalize-international-payment-gateways/)) | Company set-up, tax, and the lawful way to move customers' money to Nepal to pay vendors. Needs an accountant in each country |
| C. Bank transfer to the Nepal account | Always available | Slow, carries bank charges, and is matched to bookings by hand |

Nepal's government announced a policy in May 2026 to recognise international payment gateways, and the same article says it had not been put into effect. I recommend starting with routes A and C and taking advice on B. The software is built so the gateway can be swapped without touching the rest.

### Requirements

- **PAY-01 (must).** Card details are entered on the bank's or processor's own page. They never pass through or rest on our servers.
- **PAY-02 (must).** Each gateway sits behind one common interface with four actions: start a payment, confirm it, refund it, and look it up. Adding or replacing a gateway changes nothing else.
- **PAY-03 (must).** A payment is marked as paid only after our server has confirmed it with the gateway. A confirmation that arrives twice is counted once.
- **PAY-04 (must).** A booking has one currency, fixed in the quote, for every payment and refund.
- **PAY-05 (must).** The default schedule is 30% to reserve, 40% at 90 days before arrival and 30% at 30 days before. A booking made inside 90 days pays 70% to reserve, and inside 30 days pays in full.
- **PAY-06 (must).** Every payment produces a numbered receipt that carries the company's registration and tax details.
- **PAY-07 (must).** A refund goes back to the method that paid. A refund above a set amount needs a second admin.
- **PAY-08 (must).** A bank transfer is recorded by an admin with the bank reference and a copy of the advice.
- **PAY-09 (must).** A failed or late payment alerts the couple and the coordinator. Nothing is cancelled automatically.
- **PAY-10 (must).** Each booking has a ledger: received, refunded, paid to each partner, paid to the village fund, and our margin. Customers' money for weddings not yet delivered is reported separately from our income.
- **PAY-11 (must).** The village fund fee is its own line on the quote, the receipt and the payout record.
- **PAY-12 (must).** No surcharge is added at checkout. Card fees are inside the price.
- **PAY-13 (must).** In release 1 partners are paid by bank or wallet outside the system and the payout is recorded in the console with proof. Automatic payouts are later.

### Cancellation and weather policy, as a draft

Wedy's policy has four parts: when money is held and released, refund tiers by days before the date, one free date change, and penalties for vendors who cancel. Ours keeps the four parts with longer windows, because helicopters and hotels are paid for months ahead, and adds a fifth part for weather.

| When the couple cancels | Refund |
| --- | --- |
| Within 14 days of reserving, if arrival is more than 120 days away | Everything, including the deposit |
| More than 120 days before arrival | Everything paid except the deposit |
| 120 to 61 days before | 75% of what was paid beyond the deposit |
| 60 to 31 days before | 50% of what was paid beyond the deposit |
| 30 days or fewer | None |

| Other cases | What happens |
| --- | --- |
| We cancel | Full refund |
| The place withdraws | An equal place if the couple accepts it, or a full refund |
| A team member withdraws | A replacement of equal standard at no cost, or a refund of that item |
| A helicopter cannot fly on the day | The ceremony moves to the next flyable morning within the trip |
| It still cannot fly | The ceremony is held at the backup place named in the quote, and the unused flight is refunded less what the operator keeps |
| A road or airport closure stops the couple reaching Nepal | One free date change within 18 months |

Every number in these two tables is my draft. A lawyer must review the policy, and consumer law in the United States and Australia may set terms we cannot contract out of. I have not checked those laws.

## Design system

The design is ours: film first, calm, with colours taken from Nepal itself. The page structure follows Wedy; no colour, font, logo, illustration, photo or sentence is taken from it.

### Principles

- **Film and photographs carry the page.** Type and colour stay quiet so that the mountain and the people are what a visitor remembers.
- **Prices are plain.** A price is a number in ordinary type, with what it covers beside it.
- **People are named.** A host, a lama or a cook appears with a name and a place, never as scenery.
- **Phone first.** Every page is designed for a phone, then widened for a laptop.

### Colours

This is my proposal, to be approved with the logo. Each pair of text and background below passes the AA contrast standard, which I calculated.

| Name | Value | Taken from | Used for |
| --- | --- | --- | --- |
| Himal night | #1E2A4A | The sky before dawn | Header, footer, dark sections, headings |
| Snow | #FBF9F5 | Snow in morning light | Page background |
| Sand | #F1ECE3 | Stone and mud walls | Cards and alternate sections |
| Ink | #1B2333 |  | Body text |
| Stone | #5A6272 | Slate roofs | Secondary text |
| Marigold | #E0A21B | Wedding garlands | The main button, with ink text on it; highlights. Never text on a light background |
| Rhododendron | #B3263E | The national flower | Links, the "Popular" tag, alerts |
| Juniper | #2F6B58 | Hill forest | "Booking now" and success messages |

### Type

| Use | Typeface | Note |
| --- | --- | --- |
| Headings, English | Fraunces | A warm serif with an open licence |
| Text, English | Inter | Clear at small sizes on phones |
| Headings, Nepali and Hindi | Noto Serif Devanagari |  |
| Text, Nepali and Hindi | Mukta | Designed for Devanagari and Latin together |

Body text is at least 16 px. The licences of all four are to be confirmed at build start. Fonts are served from our own domain.

### Components

Each component is built once and reused, so the website and the app look like one product.

| Group | Components |
| --- | --- |
| Navigation | Header, phone menu, footer, breadcrumb, currency switch, language switch |
| Finding | Search bar, filter bar, sort control, map with pins |
| Cards | Package card, place card, category tile, team card, story card, article card, testimonial card, press card |
| Selling | Film hero, story block with a pull quote, numbered steps, comparison table, counters, closing banner, fixed price bar on phones |
| Detail | Gallery with film, facts panel, included and not included lists, price builder, schedule by day, weather by month, permissions panel, community panel, reviews |
| Forms | Enquiry form, call calendar, RSVP form, sign-in, checkout summary, partner sign-up |
| Feedback | Question accordion, notices for altitude and weather, status badges, empty states, loading states, error pages |

- **DS-01 (must).** Layouts work from a 360 px wide phone to a 1,440 px wide screen, with changes at 640, 1,024 and 1,280 px.
- **DS-02 (must).** Every control can be reached and used by keyboard, shows where the focus is, and has a touch area of at least 44 px.
- **DS-03 (must).** Film never plays with sound by itself, pauses for visitors who have asked their device to reduce motion, and has a still image for slow connections.
- **DS-04 (must).** The comparison table and every wide table turn into stacked cards on a phone.
- **DS-05 (must).** The four categories each have one icon and one accent treatment, used the same way everywhere.

### Photography and film

- **PHOTO-01 (must).** Only our own or licensed material. Nothing from Wedy, from other operators, or from stock libraries showing other countries.
- **PHOTO-02 (must).** Each place has one film of 60 to 90 seconds, one silent loop of 10 to 15 seconds and at least 20 photographs: the wide view, the ceremony spot, the rooms, the food, the hosts, the road in.
- **PHOTO-03 (must).** Rooms, toilets and roads are shown as they are. A couple who arrives must recognise what they saw.
- **PHOTO-04 (must).** Written consent from every identifiable person, and from the site's authority for sacred and heritage places. Drone footage only with a permit.

### Before the build

The logo, the final colours and screen designs for six key pages are produced and approved first: home, package, place, category, real wedding story and the account home. Building starts from those approved designs.

## Data model

One database serves the website, the app and the console. The records below are what it holds; the exact tables are drawn up at build start from this list.

| Record | Key fields | Notes |
| --- | --- | --- |
| User | Name, email, phone, role, language, country, time zone | One login across website and app |
| Category | Name, story, order | The four categories |
| Place | Name, category, district, height, route, travel time, best months, beds, party size, booking status, backup place, map position | Booking status: now, a named year, or waiting list |
| Permission | Place, issuing authority, what it allows, file, start and end date | Blocks booking when missing or expired |
| Community agreement | Place, community, fee per wedding, guest limit, allowed dates, file, end date | The village fund terms |
| Partner | Name, type (venue, vendor, community), role, places served, languages, what was checked, status, payout details | A community has several member users |
| Availability | Partner or place, date, state (free, held, booked) | The database refuses a second booking for the same date |
| Package | Name, place or places, wedding type, guest minimum and maximum, months, story, booking status |  |
| Package item | Package, group, description, quantity, whether it scales with guests | The itemised list |
| Team option | Package, role, partner, price difference | Three or four choices per role |
| Add-on | Name, description, price per currency, unit | Everest flight, safari and the like |
| Price | Package or add-on, currency, base amount, amount per extra guest | USD, INR and NPR each set by us |
| Lead | Contact, country, source, interest, assigned coordinator, notes, follow-up date | Created by every enquiry |
| Quote | Lead or booking, items, choices, total, currency, expiry date, state | The total is fixed once sent |
| Booking | Couple, package, place, dates, guest count, state, coordinator, currency, total | The nine states |
| Contract | Booking, version of terms, signed file, signer, time |  |
| Payment schedule line | Booking, due date, amount, state |  |
| Payment | Booking, amount, currency, method, gateway reference, state, receipt number |  |
| Refund | Payment, amount, reason, approved by |  |
| Payout | Booking, partner or village fund, amount, date paid, method, proof |  |
| Guest | Booking, name, contact, answer, party size, meal and health needs, room |  |
| Guest travel | Guest, arrival and departure flights, pickup, passport details where required | Passport details are encrypted and deleted 60 days after departure |
| Schedule event | Booking, day, time, title, place, who is responsible, status, whether guests can see it |  |
| Run sheet task | Booking, task, owner, due date, done |  |
| Message | Conversation, sender, text, attachments, time |  |
| Review | Booking, ratings, text, state, consent to publish | Only from completed bookings |
| Real wedding story | Booking, text, gallery, cost shown or hidden, consent file |  |
| Media | File, kind, place or partner, description, credit, consent reference |  |
| Content page, article, question | Text per language, state, author, version date | Edited in the console |
| Complaint | Booking, description, owner, outcome |  |
| Audit entry | Who, what, when, before and after | Cannot be edited or deleted |

- **DATA-01 (must).** Money is stored as whole numbers of the smallest unit with its currency, never as a decimal fraction.
- **DATA-02 (must).** Dates of the wedding are stored in Nepal time, and every screen shows which time zone it is using.
- **DATA-03 (must).** Text that visitors read is stored per language, so a translation can be added without a new release.
- **DATA-04 (must).** Nothing with money or a contract attached is ever deleted. It is closed or cancelled and kept.

## Technology, quality, security and privacy

The website, the console and the app share one codebase and one database, so a price or a booking exists in exactly one place.

### Technology

| Part | Choice | Why |
| --- | --- | --- |
| Website, account, console, portals | Next.js with TypeScript, pages rendered on the server | Fast first load and good search ranking abroad; one application for public pages and tools |
| Database | PostgreSQL, hosted as a managed service with daily backups | Strict rules for money and for double bookings |
| App | React Native with Expo, one codebase for iOS and Android | Shares types, rules and screens' logic with the website |
| Programming interface | One typed interface used by both website and app | The app can never disagree with the website |
| Content editing | An editing system inside the same application and database | Staff change pages, stories and translations without a developer |
| Sign-in | Email link, Google and Apple for couples; phone code for partners; second factor for staff | No passwords to leak for most users |
| Film and photos | A video service that adapts to connection speed; images resized automatically and served from a worldwide network | The product is sold on film, to four continents |
| Hosting | A managed platform with worldwide delivery | Visitors are in the United States, Australia, India and Nepal |
| Messages | An email service for receipts and reminders; an SMS service that delivers in Nepal; push notifications in the app |  |
| Calls | A scheduling tool that shows slots in the visitor's time zone and creates the video link |  |
| Code | The wedding repository, holding website, app and shared code together |  |

Each part uses its current stable release on the day building starts, fixed in the repository. Service providers are chosen then as well, since their prices and terms change.

### Quality

- **NFR-01 (must).** On a mid-priced Android phone on a 4G connection, the main content of the home, package and place pages appears within 2.5 seconds. Film loads after the page is usable.
- **NFR-02 (must).** The partner portal and the run sheet stay usable on a slow 3G connection.
- **NFR-03 (must).** The website meets the WCAG 2.2 AA accessibility standard.
- **NFR-04 (must).** The site supports the two latest versions of Chrome, Safari, Firefox, Edge and Samsung Internet.
- **NFR-05 (must).** The public site is available 99.9% of each month. Backups are daily, and a restore is tested every quarter.
- **NFR-06 (must).** Automated tests cover price calculation, booking state changes, double-booking, payment confirmation and role access. They run on every change, and nothing is released while one fails.
- **NFR-07 (must).** There are three environments: development, a staging copy with test payment gateways, and production. Every release is checked on staging first.
- **NFR-08 (must).** The site records searches, package views, price builder changes, enquiries, calls booked, quotes accepted and deposits paid, by country and by source, so that marketing can be judged on bookings.
- **NFR-09 (must).** Search engines get a site map, clean addresses, language tags and structured details for packages, places, reviews and questions.

### Security

- **SEC-01 (must).** All traffic is encrypted. The database and stored files are encrypted, and passport details are encrypted a second time on their own.
- **SEC-02 (must).** Staff sign in with a second factor. Secrets and keys are never stored in the repository.
- **SEC-03 (must).** Forms and sign-in are protected against automated abuse.
- **SEC-04 (must).** Contracts, receipts and guest documents are private files, opened only by a signed-in user with the right role through a link that expires.
- **SEC-05 (must).** Uploaded files are checked for type and size before they are stored.
- **SEC-06 (must).** Card data never touches our systems, as PAY-01 states.
- **SEC-07 (must).** Software the system depends on is kept up to date, and a security review precedes each release. An outside security test precedes release 2.

### Privacy

- **PRIV-01 (must).** Only what is needed is collected, and each form says why it asks.
- **PRIV-02 (must).** A user can see, correct, export and delete their data. Financial records are kept for as long as tax law requires.
- **PRIV-03 (must).** Guest data is removed or made anonymous 12 months after the wedding, and passport details after 60 days.
- **PRIV-04 (must).** Marketing email goes only to people who agreed, and every one carries an unsubscribe link.
- **PRIV-05 (must).** For guests under 18 only a name and meal needs are held.
- **PRIV-06 (must).** The privacy policy is written for Nepal, the United States and Australia and reviewed by a lawyer. I have not checked which privacy laws in those countries apply to us.

## Releases and acceptance

The work is delivered in three releases, and each is accepted against tests written here, not against opinion.

| Release | Contains | Target in the launch plan |
| --- | --- | --- |
| 1. Website | All 24 page types; booking, account and the couple's wedding page; the console; the partner portal on the web; foreign cards, bank transfer and Nepali wallets; English, with the Nepali pages | Mid-April 2027 |
| 2. App | The app in couple, guest and partner modes with offline reading; the planner portal; reports; payments in the app | September 2027 |
| 3. Expansion | Hindi; guests paying for their own rooms and trips; single vendor booking and direct chat; paid partner plans; automatic payouts | 2028 |

The target dates assume building starts in January 2027 with the inputs in the next section in hand. They move with your start date.

### Order of work inside release 1

1. Logo, colours and the six key screens designed and approved.
2. Foundation: repository, database, sign-in, roles, the console's frame.
3. Places, packages, teams and all public pages, filled from the console.
4. Price builder, enquiry, call booking and leads.
5. Quotes, contract, payments, receipts and refunds.
6. Account, guests and the couple's wedding page.
7. Partner portal, availability and payouts.
8. Content loaded, legal texts in, testing, launch.

### Release 1 is accepted when

| No. | Test |
| --- | --- |
| 1 | A visitor on a phone in the United States finds a package by category, month and guests, changes the guest count and an add-on, sees the total change, and books a call shown in their own time zone |
| 2 | A coordinator turns that enquiry into a quote; the couple accepts, signs and pays the deposit with a real foreign card; a receipt arrives; the booking shows as Reserved |
| 3 | In 20 test bookings across the three currencies, the total on the page, in the contract and on the charge are identical |
| 4 | An attempt to book the same place or team member on the same date is refused |
| 5 | A partner signs in by phone and accepts the booking |
| 6 | The couple invites guests; a guest answers and enters a flight without an account; the arrivals list shows it |
| 7 | A refund from the console returns the money and the booking's ledger balances |
| 8 | A package at a place with no permission on record cannot be published |
| 9 | A staff member changes a page and adds a Nepali translation without a developer |
| 10 | Every requirement marked "must" passes, the speed and accessibility checks pass, and the legal and health pages carry their reviewers' names and dates |

At launch the site needs at least three places open for booking, six packages with quoted prices, and three real wedding stories. Sections whose content is not ready are hidden, not filled with placeholders.

## Needed before building starts

The requirements are complete enough to build from. What is missing is outside the software: decisions that are yours, and inputs that only the business can supply.

### Decisions for you

- [ ] **The limit on copying.** Accept that we match Wedy's structure, features and flows with our own words, pictures and look?
- [x] **Single vendors.** Sell team members only inside packages at first (my recommendation), or also one by one as Wedy does?
- [ ] **Foreign cards.** Start with a Nepali bank's gateway and bank transfer (my recommendation), or set up a company in the United States or Australia for card payments?
- [x] **Australian dollars.** Charge in USD and show an approximate AUD figure (my recommendation), or set AUD prices?
- [x] **Payment schedule.** 30% to reserve, 40% at 90 days and 30% at 30 days?
- [ ] **Cancellation and weather terms.** Accept the draft tables as the brief for the lawyer?
- [x] **Working numbers.** Quotes valid 14 days, partners accept within five days, changes until 30 days before, one free date change until 90 days before?
- [x] **Languages at launch.** English, with the Nepali pages, and Hindi later?
- [x] **Colours and type.** Take the proposed palette and typefaces to the logo stage, or give another direction?
- [x] **The gate.** The launch plan holds all building until three couples have paid a deposit and eight places have signed. Keep that gate, or start on your word alone?
- [ ] **Name.** Lagan, Mandap Himalaya, Saipata, Himal Vows, or your own. Nothing can be designed or registered without it.

### Inputs from the business

| Input | Needed for | Needed by |
| --- | --- | --- |
| Name checked for domain, app stores and trademark in Nepal, the United States and Australia | Logo, domain, everything public | Before design |
| Company registered, with tax registration and e-commerce registration | Receipts, the bank gateway, the legal pages | Before payments work |
| The answer on whether a travel agency licence is needed | The terms and the About page | Before launch |
| Bank account and card gateway application | Taking deposits | Before payments work; banks can take weeks |
| A lawyer for the terms, the cancellation policy, the privacy policy and the legal guide | The legal pages and six FAQ answers | Before launch |
| A doctor for the altitude and health guidance | The health guide and every notice above 2,500 m | Before launch |
| Films and photographs of the first three places | Home, places, packages | Before content loading |
| Quoted prices for at least six packages in three currencies | Packages and the price builder | Before content loading |
| Written permissions and community agreements for the first three places | Opening them for booking | Before launch |
| Team members with names, photos and consent | Wedding teams pages | Before content loading |
| Your own story and photographs | About | Before content loading |
| Office addresses, phone numbers and WhatsApp numbers in the three countries | Footer, contact | Before launch |
| Coordinators named, with their hours | Call booking | Before launch |
| Three showcase weddings, with consent | Real weddings, testimonials | Before launch, or those sections stay hidden |

### Accounts to open

A domain and email, hosting, a video service, an email and an SMS service, a scheduling tool, a WhatsApp Business number, social media names, the payment gateways' test accounts, and for release 2 an Apple developer account and a Google Play developer account. All should be opened in the company's name with a shared company email, not a personal one.

### What I will do when you say start

I turn this document into a build plan in the repository, set up the foundation, and work through the eight steps of release 1 in order, showing you each step on a test address before the next begins.

## Sources

All pages were opened on 7 December 2026. Wedy's pages describe its own product. This document builds on the two earlier ones: [Nepal wedding startup: research and launch plan](https://claude.ai/artifact/9j3pdLF9cL8D84qDpY5YDq) and the [destination shortlist](https://claude.ai/artifact/TqCLBgDyNkCD99i7FvFXHJ).

- [Wedy: home page](https://www.wedyapp.com/)
- [Wedy: real weddings](https://www.wedyapp.com/real-weddings)
- [Wedy: about](https://www.wedyapp.com/about)
- [Wedy: the Shark Tank wedding app company](https://www.wedyapp.com/the-shark-tank-wedding-app-company)
- [Wedy: cancellation policy](https://www.wedyapp.com/cancellation_policy)
- [Wedy: blog](https://blog.wedyapp.com)
- [App Store: Wedding Planner by Wedy](https://apps.apple.com/us/app/wedding-planner-by-wedy/id1484561659)
- [ICT Frame: Nabil electronic payment gateway, April 2026](https://ictframe.com/?p=112959)
- [Himalayan Times: NMB Bank launches new card payment gateway, December 2025](https://thehimalayantimes.com/business/nmb-bank-launches-new-card-payment-gateway)
- [Gadgetbyte: Nepal's payment gateway policy, May 2026](https://gadgetbytenepal.com/nepal-may-finally-legalize-international-payment-gateways/)

Not opened: Wedy's search, package, venue and vendor pages, which are closed to automated readers, and the inside of its app. The colour contrast figures are my own calculation.
