import fertilizer from "@/assets/product-fertilizer.jpg";
import seeds from "@/assets/product-seeds.jpg";
import tools from "@/assets/product-tools.jpg";
import wellness from "@/assets/product-wellness.jpg";
import vegetables from "@/assets/product-vegetables.jpg";
import plants from "@/assets/product-plants.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  bestSeller?: boolean;
  trending?: boolean;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Organic Plant Fertilizer 5kg",
    category: "Fertilizers",
    image: fertilizer,
    price: 24.99,
    oldPrice: 34.99,
    rating: 4.8,
    reviews: 248,
    badge: "Best Seller",
    bestSeller: true,
    trending: true,
  },
  {
    id: "p2",
    name: "Heirloom Vegetable Seed Mix",
    category: "Seeds",
    image: seeds,
    price: 12.5,
    oldPrice: 18.0,
    rating: 4.9,
    reviews: 412,
    badge: "New",
    trending: true,
  },
  {
    id: "p3",
    name: "Premium Garden Tool Set",
    category: "Tools",
    image: tools,
    price: 49.0,
    oldPrice: 69.0,
    rating: 4.7,
    reviews: 189,
    badge: "-29%",
    bestSeller: true,
  },
  {
    id: "p4",
    name: "Herbal Wellness Tincture",
    category: "Wellness",
    image: wellness,
    price: 32.0,
    rating: 4.9,
    reviews: 326,
    badge: "Organic",
    trending: true,
  },
  {
    id: "p5",
    name: "Farm Fresh Vegetable Box",
    category: "Produce",
    image: vegetables,
    price: 28.0,
    oldPrice: 36.0,
    rating: 4.8,
    reviews: 521,
    badge: "Fresh",
    bestSeller: true,
    trending: true,
  },
  {
    id: "p6",
    name: "Indoor Potted Pothos Plant",
    category: "Plants",
    image: plants,
    price: 18.5,
    rating: 4.6,
    reviews: 134,
    badge: "Eco",
  },
  {
    id: "p7",
    name: "Compost Booster 2kg",
    category: "Fertilizers",
    image: fertilizer,
    price: 14.0,
    oldPrice: 19.0,
    rating: 4.5,
    reviews: 92,
    trending: true,
  },
  {
    id: "p8",
    name: "Sunflower Seed Pack",
    category: "Seeds",
    image: seeds,
    price: 6.99,
    rating: 4.7,
    reviews: 76,
  },
];

export const categories = [
  { id: "fertilizers", name: "Fertilizers", image: fertilizer, count: 24 },
  { id: "seeds", name: "Seeds & Grains", image: seeds, count: 38 },
  { id: "tools", name: "Garden Tools", image: tools, count: 17 },
  { id: "wellness", name: "Wellness", image: wellness, count: 21 },
  { id: "produce", name: "Fresh Produce", image: vegetables, count: 45 },
  { id: "plants", name: "Live Plants", image: plants, count: 29 },
];