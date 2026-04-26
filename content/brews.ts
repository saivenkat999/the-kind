export type BrewId = "pour-over" | "espresso" | "cold-brew" | "filter";

export type Brew = {
  id: BrewId;
  index: number;
  name: string;
  italic: string;
  origin: string;
  notes: string[];
  method: string;
  palette: {
    backdropFrom: string;
    backdropTo: string;
    ink: string;
    accent: string;
  };
};

export const brews: Brew[] = [
  {
    id: "pour-over",
    index: 0,
    name: "Pour over",
    italic: "over",
    origin: "Chikmagalur · 1650m",
    notes: ["Apricot", "Honeysuckle", "Brown sugar"],
    method: "V60 · 15 g : 250 g · 92 °C · 3 min",
    palette: {
      backdropFrom: "#E9C97A",
      backdropTo: "#F4EFE6",
      ink: "#1C1814",
      accent: "#4A5D3B",
    },
  },
  {
    id: "espresso",
    index: 1,
    name: "Espresso",
    italic: "Espresso",
    origin: "Baba Budangiri · 1400m",
    notes: ["Dark cocoa", "Toasted almond", "Black cherry"],
    method: "Slayer · 18 g in, 36 g out · 28 s",
    palette: {
      backdropFrom: "#4A2C1E",
      backdropTo: "#1E120C",
      ink: "#F4EFE6",
      accent: "#C5502E",
    },
  },
  {
    id: "cold-brew",
    index: 2,
    name: "Cold brew",
    italic: "Cold",
    origin: "Araku Valley · 1200m",
    notes: ["Stone fruit", "Cane syrup", "Cacao nib"],
    method: "1 : 8 concentrate · 18 h slow drip · ice",
    palette: {
      backdropFrom: "#7B5A3C",
      backdropTo: "#E0CFB5",
      ink: "#1C1814",
      accent: "#3A5A52",
    },
  },
  {
    id: "filter",
    index: 3,
    name: "Filter",
    italic: "Filter",
    origin: "Nilgiri Hills · 1800m",
    notes: ["Jasmine", "Lychee", "White tea"],
    method: "Kalita · 22 g : 350 g · 94 °C · 4 min",
    palette: {
      backdropFrom: "#C88A3A",
      backdropTo: "#F4EFE6",
      ink: "#1C1814",
      accent: "#1C1814",
    },
  },
];
