// All words and facts in the game live here. Edit this file to change a project.
// w = world (0-4), big/small = text on the in-game screen when there is no photo.
const WORLDS = [
  { name: "Backstage", sub: "Budapest, where it starts", script: "the early days" },
  { name: "Showtime", sub: "Event management", script: "lights, please" },
  { name: "The Campaign Mile", sub: "Strategic marketing", script: "make some noise" },
  { name: "The Render", sub: "Digital transformation", script: "still loading" },
  { name: "North", sub: "Stavanger, Norway", script: "plot twist" }
];

const SHOWS = [
  { id: "fashion", w: 0, t: "Fashion", script: "event", role: "Runway, backstage, stage direction, tech",
    line: "Where I learned that \"five minutes\" is a state of mind.",
    body: "Runway shows for Marie Claire and ELLE, then more at Hello Agency and NUBU: creative planning, sponsors, stage direction and the technical side, from rehearsal to the last walk. Fashion keeps coming back into my career, and I keep letting it.",
    facts: ["Marie Claire, 2013", "ELLE, 2014", "NUBU, 2020"], n: 2, cap: ["The ELLE runway", "Marie Claire show"],
    link: ["Watch the video", "https://www.youtube.com/watch?v=-_s7oRR4cmo"] },
  { id: "auto", w: 0, t: "Automotive", script: "event", role: "Brand experiences and VIP hospitality",
    line: "We went to the Hungaroring and came back with a Guinness World Record.",
    body: "From the Audi Golf Academy and Blue Ribbon sailing race activations to VIP hospitality at GMT events. The proud one: Volkswagen's gatherings at the Hungaroring, including a successful Guinness World Record attempt. Later came campaigns and events for Continental.",
    facts: ["Guinness World Record attempt, successful", "Hungaroring", "Audi, Volkswagen, Continental"], n: 2, cap: ["Yes, those are cars", "Audi on site"] },

  { id: "microsoft", w: 1, t: "Microsoft", script: "event", role: "Secondary account manager, five years",
    line: "I looked after the CEO of Microsoft. Nobody asked me to restart anything.",
    body: "Five years of bringing Microsoft's events to life. The peak was Satya Nadella's visit to Hungary in March 2017, from meeting university students to the big Future Decoded keynote. Add the Future Decoded series and a full switch to digital keynotes, demos and webinars.",
    facts: ["5 years", "Satya Nadella's visit, March 2017", "Future Decoded series"], n: 2, cap: ["Keynote, full house", "Studio set for the digital years"],
    link: ["Watch the video", "https://vimeo.com/showcase/11447551/video/266839131"] },
  { id: "nng", w: 1, t: "NNG", script: "event", role: "Co-director, stage to full production",
    line: "Christmas for 2,000 people. Your family dinner will be fine.",
    body: "Three years of Christmas parties and Family Days for more than 2,000 guests. I co-directed them from stage choreography to full production, with themes from Star Wars to illusion shows.",
    facts: ["2,000+ guests", "3 years", "Choreography to production"], n: 2, cap: ["Every lantern hung on purpose", "Tables, tables, tables"],
    link: ["Watch the video", "https://vimeo.com/513294479"] },
  { id: "airport", w: 1, t: "Budapest Airport", script: "event", role: "Concept and event lead",
    line: "The only airport evening where everybody was on time.",
    body: "The airport's annual award ceremony, built around the theme \"Moments\". Projection mapping, seating planned to serve the view, and a children's choir that made a room full of adults go very quiet. One of my most cherished projects.",
    facts: ["Projection mapping", "Annual award ceremony", "Children's choir"], n: 2, cap: ["The \"Moments\" wall and the choir", "Same room, warmer mood"],
    link: ["Watch the video", "https://vimeo.com/266642127"] },
  { id: "ey", w: 1, t: "EY", script: "event & production", role: "Technical production and video portraits",
    line: "A gala of four hours and more. I know what every cable was doing.",
    body: "The Entrepreneur of the Year Award, a recurring favourite. I managed the technical side of a stage production that runs over four hours, and created video portraits of all the nominees. Precise live production on one side, storytelling with inspiring business people on the other.",
    facts: ["4+ hour live gala", "Video portraits of every nominee", "Recurring project"], n: 2, cap: ["The gala hall", "On the portrait set"],
    link: ["Watch the video", "https://vimeo.com/686593662"] },
  { id: "marriott", w: 1, t: "Marriott", script: "event & production", role: "Event manager, then creative director",
    line: "Checked in as event manager. Checked out as creative director.",
    body: "I managed Marriott Budapest's customer event series for three years in a row. Then I came back as creative director to lead their employer branding and corporate image films.",
    facts: ["3 consecutive years", "Employer branding", "Corporate image films"], n: 2, cap: ["The hotel on the Danube", "Event night at the hotel"],
    link: ["Watch the video", "https://vimeo.com/747284536"] },
  { id: "puma", w: 1, t: "PUMA House", script: "event", role: "Concept, creative lead, onsite management",
    line: "A living room for some of the fastest people on earth.",
    body: "The PUMA House for the 2023 World Athletics Championships in Budapest. I created the concept, led the creative process and ran it onsite: a place for athletes to hang out and for the press to do their job.",
    facts: ["World Athletics Championships 2023", "Athlete lounge", "Press conferences"], n: 2, cap: ["The mural wall", "The lounge, race on"],
    link: ["Watch the video", "https://vimeo.com/873602187"] },
  { id: "w", w: 1, t: "W Budapest", script: "event", role: "Creative lead and event coordination",
    line: "One opening. Five venues. Zero sitting down.",
    body: "The first W hotel opening in Hungary. I led the creative process and the event coordination across five venues, mixing technical tricks, strong visuals and performances, including ballet dancers from the Hungarian Dance Academy. Months of planning, one unforgettable night.",
    facts: ["First W in Hungary", "5 venues at once", "Hungarian Dance Academy"], n: 3, cap: ["DJ in the jungle", "The mural room", "Cocktails and a game"],
    link: ["Watch the video", "https://vimeo.com/877762713"] },

  { id: "hello", w: 2, t: "Hello Agency", script: "360 agency experience", role: "Event manager to creative and marketing director",
    line: "Eight years, one agency, every job in the building.",
    body: "I started in events in 2015, left in 2020, and came back in 2022 as Creative and Marketing Director. In between: social media, photo shoots, video productions, employer branding, media relations and even custom merchandise. A team of 10+ creatives, and clients who stayed.",
    facts: ["2015 to 2020, then 2022 to 2025", "Team of 10+ creatives", "Events, brand, film, social"], n: 2, cap: ["Serious professionals", "From one of the shoots"],
    link: ["Watch the showreel", "https://vimeo.com/showcase/11447551"], link2: ["Agency film", "https://vimeo.com/297718106"] },
  { id: "nilfisk", w: 2, t: "Nilfisk", script: "production", role: "Director, casting, shooting script",
    line: "I made a ticketing system funny. On purpose.",
    body: "An internal training video about a ticketing system, which is a sentence that rarely ends well. I led the casting, managed the production team and wrote the shooting script. People learned something and laughed, in that order.",
    facts: ["Directed", "Casting and script", "Training, with jokes"], n: 2, cap: ["Our hero and his floppy disk", "The opening title"],
    link: ["Watch the video", "https://vimeo.com/233548742"] },
  { id: "hbo", w: 2, t: "HBO", script: "strategic marketing", role: "Launch campaigns, social, production",
    line: "We asked Game of Thrones fans for blood. It felt on brand.",
    body: "Two years of launch campaigns for HBO GO's major series in Hungary, from social strategy and community management to production and events. Proudest of the Game of Thrones blood donation campaign with the Hungarian Red Cross, and the \"Aranyélet\" premiere with a popular local band.",
    facts: ["2 years", "Blood donation with the Red Cross", "360-degree campaigns"], n: 1, cap: ["The blood donation bus"],
    link: ["Watch the video", "https://vimeo.com/371851385"] },
  { id: "bt", w: 2, t: "BT Hungary", script: "strategic marketing", role: "Events, then social, then all of it",
    line: "They gave me one event. I left with the communication strategy.",
    body: "Eight years with British Telecom in Hungary. It started with event management, grew into their social media, and ended with me leading the entire communication strategy.",
    facts: ["8 years", "Events and social media", "Full communication strategy"], n: 3, cap: ["A beach party, indoors", "The dress code", "Out in the metro"],
    link: ["Watch the video", "https://vimeo.com/917071496"] },
  { id: "larus", w: 2, t: "Larus", script: "strategic marketing", role: "Digital transformation, photo and video",
    line: "I shot the food before I ate it. That is discipline.",
    body: "The complete digital transformation of Larus Restaurant and Event Venue after its rebranding. Social strategy, all photo and video content, and the CMS and WordPress sites, with a different approach for each venue and one brand holding it together.",
    facts: ["Two venues, one brand", "All photo and video", "WordPress and CMS"], n: 2, cap: ["Best model I ever worked with", "The table"],
    link: ["See the Instagram", "https://www.instagram.com/larusetterem/"] },
  { id: "tedx", w: 2, t: "TEDx", script: "strategic marketing", role: "Creative direction and speaker recruitment",
    line: "I handled everything except standing on the red circle.",
    body: "Creative direction for TEDx at Budapest Metropolitan University in 2022, themed around sustainability. Visual identity, website, all communication materials, plus the speaker recruitment campaign and getting the speakers ready.",
    facts: ["Sustainability theme", "Visual identity and website", "Speaker recruitment"], n: 2, cap: ["The key visual", "The call for speakers"] },

  { id: "flash", w: 3, t: "Flash Award", script: "co-founded", role: "Co-founder",
    line: "Event people never get applause. So we built them a stage.",
    body: "I co-founded FLASH Award in 2019 to celebrate excellence in the events industry. It grew from an idea into a respected award that brings together more than 500 professionals. Concept, partnerships, community, execution.",
    facts: ["500+ professionals", "Co-founder", "From idea to industry award"], n: 2, cap: ["On stage at the award", "Winners on stage"],
    link: ["Watch the video", "https://vimeo.com/833962625"] },
  { id: "lucza", w: 3, t: "Lucza", script: "my own brand", role: "Founder, maker, photographer, packer",
    line: "Employee of the month, every month. I'm the only one.",
    body: "My own small business. I started it in 2020 with macramé tiaras inspired by the párta, the traditional Hungarian headdress, and did everything myself: design, making, webshop, content, product photography and marketing.",
    facts: ["My own business", "Macramé tiaras", "Inspired by Hungarian folklore"], n: 2, cap: ["Folklore, on your head", "Macramé"], pos: ["50% 4%", "50% 30%"],
    link: ["Lucza on Instagram", "https://www.instagram.com/lucza.design/"], link2: ["Open the portfolio", "https://issuu.com/lucaurban/docs/lucza_portfolio"] },
  { id: "nubu", w: 3, t: "NUBU", script: "brand transformation", role: "Marketing lead",
    line: "Olympic collection. My event was the checkout page.",
    body: "In 2020 I led NUBU's marketing transformation during the launch of their Olympic collection. A new Shopify webshop, a new digital presence and marketing strategies that lifted the brand's luxury positioning.",
    facts: ["Olympic collection launch", "New Shopify webshop", "Luxury positioning"], n: 2, cap: ["On the runway", "The Olympic collection"], pos: ["50% 6%"] },
  { id: "digic", w: 3, t: "DIGIC", script: "digital transformation", role: "Senior account manager, game cinematics",
    line: "I love video games. So I went to work for them.",
    body: "At DIGIC Pictures, from 2020 to 2021, I managed key accounts in gaming: Activision, Ubisoft, Tencent and Riot Games. I was also in the room for motion capture, voice-over recordings and live streams with international clients, and supported creative direction in the studio.",
    facts: ["Activision, Ubisoft, Tencent, Riot Games", "Motion capture sessions", "Voice-over and live streams"], n: 0, big: "MOCAP", small: "take 27, obviously",
    link: ["Watch the video", "https://www.youtube.com/watch?v=c3Q7rJpIGaM"] },

  { id: "mice", w: 4, t: "The MICE Guru", script: "new level", role: "Senior event project manager, since 2025",
    line: "I swapped the Danube for the fjords. Excellent decision.",
    body: "I run event production and logistics across Norway and the rest of the Nordics: international programmes and incentive trips for clients such as Asian Paints, AIA, ICICI, Volkswagen, COLT and AGI. Many suppliers, many currencies, one weather forecast nobody trusts.",
    facts: ["Norway, Finland, Iceland", "Incentives and corporate events", "Since May 2025"], n: 0, big: "HEI, NORGE", small: "the forecast is a suggestion" },
  { id: "aia", w: 4, t: "AIA in Oslo", script: "event", role: "Event project management",
    line: "1,029 people at one dinner. Nobody lost. I counted.",
    body: "A five-day programme in Oslo for AIA Singapore in September 2025, with a gala dinner for 1,029 guests. I worked on the gala, from stage and tech to entertainment and seating, on the CEO dinner two days before, and on a finale with fireworks and a DJ playing from a boom lift.",
    facts: ["Gala dinner for 1,029", "5-day programme", "Oslo, September 2025"], n: 0, big: "1,029", small: "guests at one gala dinner, Oslo" },
  { id: "arctic", w: 4, t: "Arctic Finland", script: "VIP programme", role: "Programme design and operations",
    line: "I booked an icebreaker. As one does.",
    body: "A seven-day VIP trip through Finland in April 2026 for 40+ guests: Rovaniemi, Kemi, Saariselkä and Helsinki, with a real icebreaker cruise in the middle. Rooms, transfers, menus, activities and tour managers, all at temperatures that test friendships.",
    facts: ["40+ VIP guests, seven days", "Rovaniemi, Kemi, Saariselkä, Helsinki", "Icebreaker cruise"], n: 0, big: "BRRR", small: "40+ guests, one icebreaker" },
  { id: "saga", w: 4, t: "Asian Paints", script: "fjord Norway", role: "Event project manager and gala production",
    line: "633 guests met the fjords. The fjords behaved.",
    body: "An incentive for Asian Paints in May 2026: 633 guests in two groups, through Bergen, Flåm, Voss and Stavanger. My part included the boats on the Lysefjord, and the AV and technical production for the gala evenings in Stavanger.",
    facts: ["633 guests, two groups", "May 2026", "Bergen, Flåm, Voss, Stavanger"], n: 0, big: "633", small: "guests, two groups, two weeks" },
  { id: "iceland", w: 4, t: "ICICI in Iceland", script: "fire & ice", role: "Four-day production in Reykjavík",
    line: "A three-metre troll did the check-in. Nobody complained.",
    body: "Four days of production in Reykjavík in October 2026 for ICICI: set-up day, Fire & Ice, Arctic Rhythm and a closing DJ night, all in the same room. Live bands from India, an arm-wrestling Viking, and a complete change of décor between two nights while the guests slept.",
    facts: ["Reykjavík, October 2026", "150 guests, three evenings", "Fire & Ice, Arctic Rhythm"], n: 0, big: "FIRE & ICE", small: "three nights, one room" },
  { id: "shesteams", w: 4, t: "SheSTEAMs", script: "volunteering", role: "Creative Producer, PWN Norway",
    line: "Unpaid. Best paid work I do.",
    body: "I'm the Creative Producer of SheSTEAMs in Stavanger, the AI programme for women run by PWN Norway: the creative side and the marketing, and still on site at every event. Before that I was a project manager there, organised the Oslo hackathon and wrote its \"How might we use AI to\" challenges, and worked on the marketing for SheSTEAMs 2026 in Stavanger and Oslo.",
    facts: ["Creative Producer, Stavanger", "Oslo hackathon", "PWN Norway"], n: 0, big: "HOW MIGHT WE?", small: "SheSTEAMs hackathon, Oslo" }
];

// Skills picked up along the way
const SKILLS = ["Crisis management", "Stage direction", "Budget management", "Stakeholder management", "Creative direction", "Negotiation", "Art direction", "Team leadership", "Mentoring", "Video production", "Client relations", "PR and media", "Visual storytelling", "Social media strategy", "Brand identity", "Employer branding", "Photography", "Performance marketing", "SEO and SEM", "Shopify", "Adobe Creative Cloud", "AI tools", "Notion", "Project management", "Cultural awareness", "Agile", "Python and SQL (in progress)"];

const SECRETS = [
  { id: "drive", t: "Driving", s: "Driving licence: yes. Very good driver: also yes." },
  { id: "chess", t: "Chess", s: "I play chess. Judit Polgár is Hungarian too, so the bar is high." },
  { id: "camino", t: "El Camino", s: "I walked El Camino. And 142.3 km through the Scottish Highlands, in seven days." },
  { id: "tower", t: "Air traffic control", s: "I took FEAST, the test they use to pick air traffic controllers." },
  { id: "sitar", t: "Instruments", s: "I've learned a lot of instruments. Please don't ask for a concert." },
  { id: "games", t: "Video games", s: "Baldur's Gate 3, God of War, Tekken 3. And yes, I worked in the industry too." },
  { id: "yarn", t: "Yarn", s: "Knitting, crochet, macramé, nålbinding. If it involves yarn, I'm in." },
  { id: "camera", t: "Photography", s: "Fujifilm in hand, Norway in front. The results are on Instagram, @lucsaa." }
];

const CHARS = [
  { id: "producer", name: "The Producer", perk: "Runs faster. Has already called the supplier." },
  { id: "director", name: "The Creative Director", perk: "Hold jump to float. Nobody knows how it's budgeted." },
  { id: "maker", name: "The Maker", perk: "Jumps higher. Fully powered by wool." }
];

const FOES = {
  creep: { name: "scope creep", hp: 1, win: "Scope creep: contained." },
  mail: { name: "Friday 16:59 email", hp: 1, win: "16:59 email: answered at 16:58." },
  rain: { name: "rain forecast", hp: 1, win: "Rain: plan B was already set up." },
  cable: { name: "missing adapter", hp: 1, win: "Missing adapter: it was in my bag." },
  boss: { name: "\"one small change\"", hp: 3, win: "One small change: handled. All nine of them." }
};
const OUCH = ["Noted in the risk register.", "This was not in the brief.", "Fine. Everything is fine.", "We'll laugh about this in 2030.", "Small detour. Still on schedule."];
const WET = ["Wet, but on schedule.", "Not the water feature we planned.", "Quick swim. Moving on."];

const CV = {
  key: [
    ["Oct 2026", "ICICI, Iceland", "Four-day production in Reykjavík, 150 guests", "Three evenings in one room: Fire & Ice, Arctic Rhythm and a DJ night, with the décor changed overnight"],
    ["May 2026", "Asian Paints, fjord Norway", "633 guests in two groups", "Boats on the Lysefjord, AV and technical production for the gala evenings"],
    ["Apr 2026", "VIP programme, Finland", "40+ guests, seven days, four destinations", "Programme design and operations, from rooms and transfers to restaurants and activities"],
    ["Sep 2025", "AIA Singapore, Oslo", "Five-day programme with a gala dinner for 1,029", "Gala project management: stage and tech, entertainment, seating"],
    ["2023", "W Budapest opening", "The first W hotel in Hungary, five venues in one night", "Creative lead and event coordination. Bronze at the Lollipop creative awards"],
    ["2023", "PUMA House, World Athletics Championships", "Athlete lounge and press conferences in Budapest", "Concept, creative lead and on-site management"],
    ["2013 to 2020", "Fashion shows", "Marie Claire 2013, ELLE 2014, NUBU 2020", "Stage direction, backstage, sponsors and technical production"],
    ["2017", "Satya Nadella in Hungary", "Meetings with students and startups, and the Future Decoded keynote", "Managed the visit, within five years on the Microsoft account"]
  ],
  vol: [
    ["Dec 2026 to now", "Creative Producer, SheSTEAMs", "PWN Norway, Stavanger", "The creative side and the marketing of the programme, and still on site at every event"],
    ["Dec 2026 to now", "Stage and tech crew", "Folken, Stavanger", "The student culture house and concert venue: stage, sound and light, plus hospitality and photo"],
    ["Feb to Dec 2026", "Project manager, SheSTEAMs", "PWN Norway, Oslo and Stavanger", "Organised the Oslo hackathon, wrote its AI challenges and worked on the marketing for SheSTEAMs 2026"],
    ["2022 to 2025", "Mentor", "protégé. mentoring programme", "Mentoring and talent workshops for students who want to work in our industry"]
  ],
  awards: [
    ["2023", "Lollipop creative award, bronze", "W Budapest opening ceremony", "Event category, with Hello Agency"],
    ["2019", "Lollipop creative award, bronze", "Hello Shooting", "Self-promotion category, with Hello Event"],
    ["2016", "Event Organizer of the Year", "Hello Event", "Picked by the agency"]
  ],
  web: [
    ["RUNFEST 2026", "web-runfest", "https://www.bookings.themiceguru.com/runfest"],
    ["RUNFEST day tours", "web-runfest-tours", "https://www.bookings.themiceguru.com/runfest"],
    ["FIG Working Week 2027", "web-fig", "https://www.bookings.themiceguru.com/fig2027"],
    ["FIG day experiences", "web-fig-days", "https://www.bookings.themiceguru.com/fig2027"]
  ],
  ai: [
    ["This CV", "A platform game with 25 stages, in plain JavaScript", "https://github.com/lucsaaa/lucsaaa.github.io"],
    ["Guru HQ", "The internal CMS of The MICE Guru, shown with invented clients", "https://lucsaaa.github.io/guru-hq/"],
    ["Luca's kitchen", "My week in black and white, with a menu generator that looks into the fridge first", "https://lucsaaa.github.io/lucas-kitchen/"],
    ["Loose Threads", "A cosy game that runs on my real to-do list and pays me in tea", "https://lucsaaa.github.io/loose-threads/"],
    ["Norway Compass", "Seven questions about an event, and a needle that points to where in Norway it belongs", "https://lucsaaa.github.io/norway-compass/"],
    ["Norsk A2 Kortstokk", "Norwegian course with 285 words, 1,161 audio clips and nine ways to practise", "https://lucsaaa.github.io/norsk-a2-kortstokk/"],
    ["Yarn tools", "Finds where a crochet row went wrong, plus two knitting patterns of mine with a row tracker", "https://lucsaaa.github.io/lucza-yarn-tools/"],
    ["The Thought Workshop", "A to-do board that plans the day around the energy you have", "https://thought-forge-workshop.lovable.app"],
    ["Ye Olde Translator", "Modern English in, medieval English out, in 19 voices", "https://thee-thy-translator.lovable.app"],
    ["Little animations", "Five short films drawn in code, from the light in Tromsø to a card that knits itself", "https://lucsaaa.github.io/little-animations/"],
    ["Tarot Journal", "A diary for people who think with cards, with the moon calculated in the browser", "https://lucsaaa.github.io/tarot-journal/"],
    ["Chronicle Forge", "A life RPG with real dice, eight realms and quests outside", "https://github.com/lucsaaa/chronicle-forge-demo"],
    ["Home screen widgets", "Three iPhone widgets, from the weather to Norwegian idioms", "https://github.com/lucsaaa/home-screen-widgets"]
  ],
  jobs: [
    ["2025 to now", "Senior Event Project Manager", "The MICE Guru, Stavanger", "Event production and logistics across Norway and the rest of the Nordics, for clients such as Asian Paints, AIA, ICICI and Volkswagen. Also built the company's booking site and its internal CMS."],
    ["2022 to 2025", "Creative and Marketing Director", "Hello Agency", "Led a team of 10+ creatives and award-winning campaigns for HoReCa, IT and tourism."],
    ["2021 to 2022", "Communications and Event Expert", "Astron Informatics", "Better internal and external communication in an agile IT company."],
    ["2020 to 2021", "Senior Account Manager", "DIGIC Pictures", "Key gaming accounts: Activision, Ubisoft, Tencent and Riot Games."],
    ["2020", "Marketing Lead", "NUBU", "Brand transformation, e-commerce launch, the Olympic collection campaign, fashion shows and press events."],
    ["2015 to 2020", "Senior Event Manager to Head of Communications", "Hello Agency", "Corporate launches, fashion shows and industry gatherings, then the marketing team."],
    ["2012 to 2015", "Junior Event Manager and Event Assistant", "Special Event agency", "Events for 50 to 3,000 people with Porsche, Hungaria, ELLE and Marie Claire."]
  ],
  edu: [
    ["2015 to 2017", "Master's in Communication and Media Studies", "Budapest Metropolitan University"],
    ["2008 to 2012", "Bachelor's in Commerce and Marketing", "Budapest Business University"]
  ],
  certs: ["The Fundamentals of Digital Marketing, Google", "Foundations of Project Management", "Total Quality Manager (TQM)", "Applied PPC Marketing", "Digital Content Strategy", "Event Management Excellence", "Responsive Web Design, freeCodeCamp"],
  langs: [["Hungarian", "native, including the swearing"], ["English", "full professional"], ["German", "limited working"], ["Norwegian", "in progress, every day"], ["French", "elementary"]],
  tools: ["Adobe Creative Cloud", "AI tools", "Jira, Confluence, Trello", "Notion", "ClickUp", "WordPress and CMS", "Shopify", "Google Analytics and Ads", "Microsoft Office", "Slack", "HTML basics", "Python and SQL, in progress", "Driving licence"],
  fields: ["Events", "Gaming", "Luxury brands and hotels", "Fashion and beauty", "Automotive", "HoReCa", "IT and technology", "E-commerce", "Entertainment"]
};
