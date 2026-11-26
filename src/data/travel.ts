import type { Destination, TravelStyle } from "@/types/travel";

export const destinations: Destination[] = [
  {
    slug: "sajek-valley",
    name: "Sajek Valley",
    region: "Rangamati, Chittagong Hill Tracts",
    category: "Mountain escape",
    description: "Wake above the clouds in Bangladesh's most breathtaking hill country.",
    longDescription:
      "Follow winding hill roads into the heart of the Chittagong Hill Tracts. Spend slow mornings above a sea of clouds, meet welcoming local communities, and watch the sunset turn the hills gold.",
    price: 185,
    duration: "3 days / 2 nights",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Sunrise above the clouds", "Ruilui Para village", "Scenic hill drive"],
  },
  {
    slug: "cox-s-bazar",
    name: "Cox's Bazar",
    region: "Cox's Bazar, Chittagong",
    category: "Coastal escape",
    description: "Find your own rhythm along the world's longest natural sea beach.",
    longDescription:
      "Let the Bay of Bengal set the pace. Walk the sweeping shoreline, sample fresh seafood, and take a boat out to quiet coves. This coastal escape brings together laid-back beach days and local culture.",
    price: 145,
    duration: "3 days / 2 nights",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Sunset beach walk", "Fresh seafood tasting", "Himchari coastal trail"],
  },
  {
    slug: "sundarbans",
    name: "The Sundarbans",
    region: "Khulna Division",
    category: "Wildlife & nature",
    description: "Drift through mangrove waterways in the world's largest delta forest.",
    longDescription:
      "Journey by boat into a living maze of mangrove creeks. Look out for spotted deer, colorful kingfishers, and the extraordinary rhythms of this UNESCO-listed forest, guided by local naturalists.",
    price: 260,
    duration: "4 days / 3 nights",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Guided mangrove boat safari", "Wildlife spotting", "Local river village visit"],
  },
  {
    slug: "sylhet-tea-gardens",
    name: "Sylhet Tea Gardens",
    region: "Sreemangal, Sylhet",
    category: "Culture & countryside",
    description: "Take the scenic route through rolling tea gardens and forest trails.",
    longDescription:
      "Trade the rush for the green calm of Sreemangal. Walk through tea estates, explore forest trails with a local guide, and finish the day with a fresh cup of seven-layer tea.",
    price: 155,
    duration: "2 days / 1 night",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Tea estate walk", "Lawachara forest trail", "Seven-layer tea tasting"],
  },
  {
    slug: "saint-martin-island",
    name: "Saint Martin's Island",
    region: "Teknaf, Cox's Bazar",
    category: "Island life",
    description: "Slow down on a tiny coral island at the edge of the Bay of Bengal.",
    longDescription:
      "Sail south to Bangladesh's only coral island for clear water, quiet beaches, and fresh-caught seafood. Spend your days exploring on foot and your evenings under a sky full of stars.",
    price: 220,
    duration: "3 days / 2 nights",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Ferry ride from Teknaf", "Coral beach picnic", "Sunset at the island edge"],
  },
  {
    slug: "ratargul-swamp-forest",
    name: "Ratargul Swamp Forest",
    region: "Gowainghat, Sylhet",
    category: "Wildlife & nature",
    description: "Paddle beneath a canopy of trees in a rare freshwater swamp forest.",
    longDescription:
      "Glide quietly by boat through one of Bangladesh's few freshwater swamp forests. See the forest transform with the seasons, spot birdlife, and explore the surrounding river country with an experienced local guide.",
    price: 95,
    duration: "1 day",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
    ],
    highlights: ["Traditional boat ride", "Forest canopy views", "Birdwatching with a local guide"],
  },
];

export const travelStyles: TravelStyle[] = [
  {
    title: "Hiking + walking",
    description:
      "It is a walk through time, a venture through the rugged, and a cultural, historical, and culinary experience. As you trek ancient trails, Bangladesh's landscapes unfold far from the usual tourist trail.",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=85",
    icon: "mountain",
  },
  {
    title: "Water + coast",
    description:
      "Follow the tide from palm-fringed beaches to winding rivers. Sail with local boatmen, taste the day's catch, and find a slower, salt-air kind of adventure along the Bay of Bengal.",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    icon: "waves",
  },
  {
    title: "Culture + heritage",
    description:
      "Meet the makers, storytellers, and keepers of local traditions. Discover old streets, living crafts, and shared meals that bring the layered history of Bangladesh to life.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
    icon: "landmark",
  },
];
