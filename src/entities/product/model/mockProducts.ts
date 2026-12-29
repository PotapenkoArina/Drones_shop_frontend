import type { Product } from "./types";

// Статичні дані для головної. Пізніше їх замінять запити через RTK Query.
export const catalogProducts: Product[] = [
  {
    id: 1,
    name: "DJI Mini 4K",
    image: "/images/product-1.svg",
    price: 29900,
    oldPrice: 32900,
  },
  {
    id: 2,
    name: "DJI Mini 4K",
    image: "/images/product-2.svg",
    price: 29900,
  },
  {
    id: 3,
    name: "DJI Mini 4 Pro",
    image: "/images/product-3.svg",
    price: 29900,
  },
  {
    id: 4,
    name: "DJI Flip",
    image: "/images/product-4.svg",
    price: 29900,
  },
];