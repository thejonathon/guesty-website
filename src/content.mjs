export const site = {
  name: "Central Island Home",
  domain: "https://centralislandhome.com",
  bookingUrl: "https://jtaylormade.guestybookings.com/en/properties/6752a56cfde24c00118255ec",
  guestySiteUrl: "jtaylormade.guestybookings.com",
  email: "thejonathontaylor@gmail.com",
};

export const photos = [
  { id: "living-overview", source: "photos/hero-1-exterior.jpg", alt: "Open-plan living room with seating, television, and bar", caption: "Room to gather, settle in, and stay awhile." },
  { id: "bright-bedroom", source: "photos/hero-2-bedroom-king.jpg", alt: "Bright bedroom with a large bed and glass doors", caption: "A bright sleeping space opening toward the garden." },
  { id: "kitchen-living", source: "photos/hero-3-living.jpg", alt: "Open kitchen and living area with island seating", caption: "The kitchen and living room share one easy, social space." },
  { id: "bar-tv", source: "photos/hero-4-kitchen.jpg", alt: "Interior bar seating with a wall-mounted television", caption: "An indoor bar for unhurried evenings at home." },
  { id: "bar-patio", source: "photos/hero-5-backyard.jpg", alt: "Interior bar beside glass patio doors", caption: "Inside comfort with a glimpse toward the patio." },
  { id: "two-beds", source: "photos/bedroom-2-singles.jpg", alt: "Bedroom furnished with two separate beds", caption: "A flexible bedroom with two separate beds." },
  { id: "large-bed", source: "photos/bedroom-3-queen.jpg", alt: "Bedroom furnished with a large bed", caption: "A calm room anchored by a generous bed." },
  { id: "backyard-wide", source: "photos/album/album-22.jpg", alt: "Wide back lawn with mature trees behind the house", caption: "A generous back lawn beneath mature trees." },
  { id: "rear-deck", source: "photos/album/album-25.jpg", alt: "Rear deck with wooden chairs beside the house under a blue sky", caption: "Morning coffee on the back deck." },
  { id: "fire-pit", source: "photos/album/album-04.jpg", alt: "Stone fire pit on a paver patio behind the house at golden hour", caption: "Evenings gather around the fire pit." },
  { id: "patio-dining", source: "photos/album/album-19.jpg", alt: "High-top patio table for four under a shade sail with string lights", caption: "Dinner outside, under sail and string lights." },
  { id: "grill-patio", source: "photos/album/album-17.jpg", alt: "Covered patio with a gas grill and wall-mounted television", caption: "A covered grill patio for slow afternoons." },
  { id: "outdoor-shower", source: "photos/album/album-23.jpg", alt: "Outdoor shower enclosure with benches and shelves", caption: "Rinse off the beach in the outdoor shower." },
  { id: "breakfast-bar", source: "photos/album/album-02.jpg", alt: "Kitchen breakfast bar with seating for four", caption: "Four seats at the breakfast bar." },
  { id: "kitchen-range", source: "photos/album/album-13.jpg", alt: "Kitchen with stainless range, microwave, and refrigerator", caption: "A full kitchen, ready for real cooking." },
  { id: "kitchen-coffee", source: "photos/album/album-39.jpg", alt: "Kitchen sink wall with coffee station and hanging pot rack", caption: "The coffee station holds down the sink wall." },
  { id: "dining-room", source: "photos/album/album-28.jpg", alt: "Dining room with an oval wood table seating six", caption: "A dining table with room for six." },
  { id: "bath-aqua", source: "photos/album/album-20.jpg", alt: "Bathroom with tub shower, vanity, and sea turtle art", caption: "A bright aqua bath with tub and shower." },
  { id: "bath-yellow", source: "photos/album/album-14.jpg", alt: "Bathroom with pedestal sink, beadboard walls, and coastal shelves", caption: "The sunny hall bath keeps it simple." },
];

// Decorative sea textures generated with the OpenAI Images API — never
// presented as the property. See /guide/ for the pipeline.
export const generated = [
  { id: "seafloor-sand", source: "src/generated/seafloor-sand.png" },
  { id: "sea-horizon", source: "src/generated/sea-horizon.png" },
  { id: "lagoon-aerial", source: "src/generated/lagoon-aerial.png" },
];

export const pages = {
  home: {
    path: "/",
    title: "James Island Charleston Vacation Rental | Central Island Home",
    description: "Dog-friendly 3-bedroom, 2-bath vacation rental on James Island near Charleston and Folly Beach, SC. Sleeps 6. See real photos and book direct.",
    eyebrow: "James Island · Charleston, SC",
    heading: "Come home to the slower side of Charleston.",
    intro: "A dog-friendly 3-bedroom, 2-bath home on James Island, near Charleston and Folly Beach. An easygoing place to gather, recharge, and make the most of time together.",
  },
  stay: {
    path: "/stay/",
    title: "3 Bedrooms, 2 Baths, Sleeps 6 | Central Island Home",
    description: "Inside our James Island rental: an open kitchen and living room, dining for six, king, queen and two twin beds, two baths and an outdoor shower.",
    eyebrow: "Inside the home",
    heading: "Spaces that make room for everyone.",
    intro: "Move from shared mornings in the kitchen to quiet rooms at the end of the day. Every image on this page is from the property.",
  },
  gallery: {
    path: "/gallery/",
    title: "Photos of Our James Island Rental | Central Island Home",
    description: "Real photos of Central Island Home on James Island near Charleston, SC: the kitchen, bedrooms, baths, fire pit, grill patio and backyard.",
    eyebrow: "The photo line",
    heading: "A closer look, carried on the breeze.",
    intro: "Swipe, drag, or use the arrow keys to move along the line. Each photograph shows a real space inside the home.",
  },
  location: {
    path: "/location/",
    title: "Where You'll Stay on James Island | Central Island Home",
    description: "Central Island Home is on James Island near Charleston and Folly Beach, SC. Plan your days here; the exact address comes with your booking.",
    eyebrow: "James Island · Charleston, SC",
    heading: "James Island: between downtown and the beach.",
    intro: "Central Island Home sits on James Island, between downtown Charleston and Folly Beach. Here is how guests can spend their days nearby. The exact address comes with your confirmed booking.",
  },
  faq: {
    path: "/faq/",
    title: "Booking & Pet Policy FAQ | Central Island Home, Charleston",
    description: "Answers before you book our James Island rental: dogs, beds, guests, pricing and terms. Guesty shows live availability and current prices.",
    eyebrow: "Before you book",
    heading: "A few useful answers before the coast calls.",
    intro: "Availability, pricing, and reservation-specific terms can change. Guesty remains the source of truth throughout booking.",
  },
  guide: {
    path: "/guide/",
    title: "How this site was built | Central Island Home",
    description: "A maker's guide to the Clearwater design: a transparent WebGL ocean, AI-generated sea textures, and a Guesty calendar beneath the surface.",
    eyebrow: "The maker's guide",
    heading: "How the water got into the website.",
    intro: "Everything on this site — the transparent turquoise sea, the glass calendar, the type, the textures — was designed and built by Claude (Fable 5). Here is exactly how, so you can do it too.",
  },
  contact: {
    path: "/contact/",
    title: "Contact the Host | Central Island Home, James Island SC",
    description: "Questions about a stay at Central Island Home on James Island, Charleston? Message the host directly before or after you book.",
    eyebrow: "Get in Touch",
    heading: "Questions about your upcoming trip?",
    intro: "Send a direct message below. Submissions are saved to our direct reservations database.",
  },
  thingsToDo: {
    path: "/things-to-do-james-island/",
    title: "Things to Do on James Island | Central Island Home",
    description: "Things to do near our James Island rental: James Island County Park, Folly Beach, McLeod Plantation, Fort Johnson and downtown Charleston.",
    eyebrow: "Area guide · James Island",
    heading: "Things to do on James Island.",
    intro: "James Island sits between downtown Charleston and Folly Beach, so a stay here puts the beach, the parks and the city's history on both sides of you.",
  },
  follyBeach: {
    path: "/folly-beach-guide/",
    title: "Folly Beach Guide | Central Island Home, James Island",
    description: "A Folly Beach guide for guests on James Island: the pier, the Morris Island Lighthouse, dog rules by season, and rinsing off at home.",
    eyebrow: "Area guide · Folly Beach",
    heading: "Folly Beach: what to know before you go.",
    intro: "Folly Beach is the beach town just past James Island. These are the things guests ask about most, checked against the city and county park rules.",
  },
  petFriendly: {
    path: "/pet-friendly-charleston/",
    title: "Charleston With Dogs: Parks & Beaches | Central Island Home",
    description: "Bringing your dog to Charleston? Dog parks near James Island, Folly Beach dog rules by season, places dogs can't go, and our one-dog policy.",
    eyebrow: "Area guide · With your dog",
    heading: "Charleston with your dog.",
    intro: "Central Island Home welcomes one dog under 20 lb. Here is where your dog can run, where it can walk on a leash, and where it has to stay home.",
  },
  remoteWork: {
    path: "/remote-work-charleston/",
    title: "Remote Work Stays near Charleston | Central Island Home",
    description: "Planning a work trip or a longer stay near Charleston? What Central Island Home has for working days, and what to confirm before you book.",
    eyebrow: "Area guide · Working stays",
    heading: "Working from James Island.",
    intro: "A few workdays fit easily around a Charleston stay. Here is what the house has for them, and what to ask before you book so there are no surprises.",
  },
};

export const areaGuides = {
  thingsToDo: [
    ["James Island County Park", "The county park on James Island has a dog park, a seasonal waterpark, a climbing wall, paved trails, kayak rentals and a fishing and crabbing dock along the Stono River marsh. Each holiday season it hosts the drive-through Holiday Festival of Lights. Charleston County Parks lists current fees and hours."],
    ["McLeod Plantation Historic Site", "A former Sea Island cotton plantation on James Island, run by Charleston County Parks as a historic site. It centers the lives of the enslaved people and Gullah Geechee families who lived there, and its grounds include the houses of Transition Row and the McLeod Oak. Pets are not allowed."],
    ["Fort Johnson", "The shot that signaled the bombardment of Fort Sumter in April 1861 was fired from Fort Johnson on James Island. Little of the fort remains beyond a brick powder magazine and a marker, but the site looks out over Charleston Harbor."],
    ["Folly Beach", "The beach town is the other way from downtown. Our Folly Beach guide covers the pier, the lighthouse view and the dog rules."],
    ["Downtown Charleston", "The historic city is in the other direction, for dinner, walking tours and the harbor. Come back to a quiet house and a fire pit in the backyard."],
  ],
  follyBeach: [
    ["The Folly Beach Pier", "Charleston County Parks runs the rebuilt Folly Beach Pier, which stretches 1,049 feet into the Atlantic. Fishing is allowed with a daily fee, and Pier 101 Restaurant & Bar serves oceanfront meals at the pier. Pets are never allowed on the pier."],
    ["The Morris Island Lighthouse", "The lighthouse, completed in 1876, stands offshore and is closed to visitors. The best view is from the far east end of Folly Beach at Lighthouse Inlet Heritage Preserve, which is open sunrise to sunset. Leave your dog at home for this one: the preserve allows no pets because of nesting habitat."],
    ["Dogs on the beach", "From May 1 to September 30, dogs are not allowed on Folly Beach from 10 a.m. to 6 p.m. At all other times they must be leashed and under control, and owners pick up after them."],
    ["Coming back sandy", "The house has an outdoor shower for rinsing off the beach before you head inside."],
  ],
  petFriendly: [
    ["Our dog policy", "One dog under 20 lb is welcome. A pet fee applies, and Guesty shows the current pet policy and fee before you book."],
    ["Dog parks", "Charleston County Parks has designated dog parks at James Island County Park, Wannamaker County Park in North Charleston and Palmetto Islands County Park. Everywhere else in those parks, dogs stay on a leash."],
    ["Folly Beach", "Dogs can walk the beach on a leash, except from 10 a.m. to 6 p.m. between May 1 and September 30. The cooler months are the best time to bring them."],
    ["Places dogs can't go", "Pets are not allowed at Lighthouse Inlet Heritage Preserve, McLeod Plantation Historic Site, Caw Caw Interpretive Center or on the Folly Beach Pier."],
    ["Back at the house", "The backyard has a wide lawn under mature trees, and the outdoor shower is handy for a sandy dog as well as sandy people."],
  ],
  remoteWork: [
    ["What the house has", "Wi-Fi, air conditioning, a coffee maker and a full kitchen. The dining table seats six, and there are four seats at the breakfast bar."],
    ["What to confirm first", "Our listing doesn't promise a dedicated desk or a set internet speed. If your work depends on either, ask before you book and we'll confirm for your dates."],
    ["After hours", "Dinner on the patio under the shade sail, a fire in the backyard pit, or an evening drive out to Folly Beach or into downtown Charleston."],
    ["Longer stays", "Check your dates on Guesty for live availability and current pricing, whether it's a long weekend or a longer working stay."],
  ],
};
