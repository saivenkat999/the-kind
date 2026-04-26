export const site = {
  brand: {
    name: "The Kind",
    tagline: "Roastery & Brew Room",
    city: "Bengaluru",
  },
  nav: [
    { label: "Home", href: "#top" },
    { label: "Brews", href: "#brews" },
    { label: "About", href: "#philosophy" },
    { label: "Visit", href: "#locations" },
  ],
  hero: {
    eyebrow: "Specialty coffee · Bengaluru",
    headline: "For kind people, brews,",
    headline2: "food, and planet.",
    lede:
      "A roastery and brew room where the coffee is considered, the food is honest, and the room slows you down.",
    cta: { label: "Find a room", href: "#locations" },
  },
  pillars: [
    {
      numeral: "I",
      label: "Kind People",
      copy:
        "We hire for warmth first and train for craft. Every person behind the bar wants you to feel at ease.",
    },
    {
      numeral: "II",
      label: "Kind Planet",
      copy:
        "Direct-trade beans, compostable serveware, and partnerships with farms that farm the slow way.",
    },
    {
      numeral: "III",
      label: "Kind Brews",
      copy:
        "Single origins roasted on a Loring, pulled on a Slayer, served with tasting notes you can actually taste.",
    },
    {
      numeral: "IV",
      label: "Kind Food",
      copy:
        "Seasonal small plates, sourdough out of our own oven, pastries that are worth the walk across the city.",
    },
  ],
  philosophy: {
    eyebrow: "Keeping it kind",
    quote: "Kindness should sit at the center of everything we do.",
    body: [
      "In a world where values matter more than ever, The Kind stands for small, specific acts of care — the way a cup is set down, the way a door is held, the way a roast is called.",
      "From the food we serve to the rooms we keep, everything here is designed to nourish the body, the mind, and whatever part of you wanted a quieter hour.",
    ],
  },
  gallery: [
    {
      src: "/media/gallery-01.png",
      alt: "Overhead flat white beside a buttery croissant on linen",
      span: "col-span-6 md:col-span-4 md:row-span-2",
    },
    {
      src: "/media/gallery-02.png",
      alt: "Barista pulling espresso on a brass machine",
      span: "col-span-6 md:col-span-3",
    },
    {
      src: "/media/gallery-03.png",
      alt: "Pour-over V60 dripping amber coffee",
      span: "col-span-6 md:col-span-2",
    },
    {
      src: "/media/gallery-04.png",
      alt: "Flatlay of pastries and single-origin beans on linen",
      span: "col-span-6 md:col-span-3",
    },
    {
      src: "/media/gallery-05.png",
      alt: "Two friends sharing coffee at a warm wooden table",
      span: "col-span-6 md:col-span-4",
    },
    {
      src: "/media/gallery-06.png",
      alt: "Artisanal coffee bean bags with hand-drawn labels",
      span: "col-span-6 md:col-span-2",
    },
  ],
  locations: [
    {
      slug: "indiranagar",
      name: "Indiranagar",
      address:
        "No. 2985, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560 038",
      phone: "9035045328",
      phoneHref: "tel:+919035045328",
    },
    {
      slug: "jp-nagar",
      name: "JP Nagar",
      address:
        "No. 1316/F, 18th B Main Road, Marenahalli, 2nd Phase, JP Nagar, Bengaluru 560 078",
      phone: "8861852547",
      phoneHref: "tel:+918861852547",
    },
    {
      slug: "bellandur",
      name: "Bellandur",
      address:
        "R4, The Bay, Ground Floor, Building 8A, Ecoworld, Sarjapur Marathahalli Outer Ring Road, Bengaluru 560 103",
      phone: "9035045330",
      phoneHref: "tel:+919035045330",
    },
  ],
  footer: {
    email: "thekindindia@gmail.com",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Facebook", href: "https://facebook.com" },
    ],
    quickLinks: [
      { label: "Home", href: "#top" },
      { label: "About us", href: "#philosophy" },
      { label: "Roastery", href: "#pillars" },
      { label: "Visit", href: "#locations" },
    ],
    copyright: "The Kind © 2023 All Rights Reserved.",
  },
} as const;

export type Site = typeof site;
