export interface NewProduct {
  id: number;
  name: string;
  subtitle: string;
  priceFrom: string;
  image: string;
  theme: "sun" | "forest" | "lake";
}

export const newProducts: NewProduct[] = [
  {
    id: 1,
    name: "DJI Mini 4K",
    subtitle: "Easy-To-Use Mini Camera Drone",
    priceFrom: "from $899",
    image: "/images/new-drone-1.svg",
    theme: "sun",
  },
  {
    id: 2,
    name: "DJI Mini 4 Pro",
    subtitle: "Easy-To-Use Mini Camera Drone",
    priceFrom: "from $899",
    image: "/images/new-drone-2.svg",
    theme: "forest",
  },
  {
    id: 3,
    name: "DJI Mini 4K",
    subtitle: "Easy-To-Use Mini Camera Drone",
    priceFrom: "from $899",
    image: "/images/new-drone-3.svg",
    theme: "lake",
  },
];