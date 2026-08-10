export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  image: string;
}

const categoryImageMap: Record<string, string> = {
  "fresh-fruits": "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85",
  "fresh-vegetables": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
  "exotic-fruits": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=900&q=85",
  "exotic-vegetables": "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=900&q=85",
  "organic-products": "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=85",
  "rice": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
  "wheat": "https://images.pexels.com/photos/11288849/pexels-photo-11288849.jpeg?auto=compress&cs=tinysrgb&w=900",
  "spices": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
  "flour": "https://images.pexels.com/photos/16620746/pexels-photo-16620746.jpeg?auto=compress&cs=tinysrgb&w=900",
  "cooking-oils": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85",
  "dairy": "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=900&q=85",
  "bakery": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
  "grocery": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
  "dry-fruits": "https://images.pexels.com/photos/18435590/pexels-photo-18435590.jpeg?auto=compress&cs=tinysrgb&w=900",
  "herbs": "https://images.pexels.com/photos/6083683/pexels-photo-6083683.jpeg?auto=compress&cs=tinysrgb&w=900",
  "seeds": "https://images.pexels.com/photos/34623198/pexels-photo-34623198.jpeg?auto=compress&cs=tinysrgb&w=900",
  "beverages": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
  "frozen-foods": "https://images.pexels.com/photos/7146785/pexels-photo-7146785.jpeg?auto=compress&cs=tinysrgb&w=900",
  "health-foods": "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",
  "farm-produce": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=85",
  "pulses": "https://images.pexels.com/photos/7090156/pexels-photo-7090156.jpeg?auto=compress&cs=tinysrgb&w=900",
  "snacks": "https://images.pexels.com/photos/19993431/pexels-photo-19993431.jpeg?auto=compress&cs=tinysrgb&w=900",
  "household-essentials": "https://images.pexels.com/photos/10760874/pexels-photo-10760874.jpeg?auto=compress&cs=tinysrgb&w=900",
  "personal-care": "https://images.pexels.com/photos/19522722/pexels-photo-19522722.jpeg?auto=compress&cs=tinysrgb&w=900",
  "cleaning-products": "https://images.pexels.com/photos/28921817/pexels-photo-28921817.jpeg?auto=compress&cs=tinysrgb&w=900",
};

const categorySeed: Category[] = [
  {
    slug: "fresh-fruits",
    name: "Fresh Fruits",
    description: "Hand-picked seasonal fruits sourced fresh from partner farms.",
    icon: "Apple",
    image: "",
  },
  {
    slug: "fresh-vegetables",
    name: "Fresh Vegetables",
    description: "Farm-fresh vegetables delivered with quality assurance.",
    icon: "Carrot",
    image: "",
  },
  {
    slug: "exotic-fruits",
    name: "Exotic Fruits",
    description: "Premium imported and rare fruit varieties.",
    icon: "Cherry",
    image: "",
  },
  {
    slug: "exotic-vegetables",
    name: "Exotic Vegetables",
    description: "Specialty vegetables for modern kitchens.",
    icon: "Leaf",
    image: "",
  },
  {
    slug: "organic-products",
    name: "Organic Products",
    description: "Certified-style organic produce and staples.",
    icon: "Sprout",
    image: "",
  },
  {
    slug: "rice",
    name: "Rice",
    description: "Premium rice varieties from trusted growers.",
    icon: "Wheat",
    image: "",
  },
  {
    slug: "wheat",
    name: "Wheat",
    description: "High-quality wheat and wheat-based staples.",
    icon: "WheatOff",
    image: "",
  },
  {
    slug: "spices",
    name: "Spices",
    description: "Aromatic whole and ground spices.",
    icon: "FlameKindling",
    image: "",
  },
  {
    slug: "flour",
    name: "Flour",
    description: "Stone-ground flours for everyday cooking.",
    icon: "Wheat",
    image: "",
  },
  {
    slug: "cooking-oils",
    name: "Cooking Oils",
    description: "Pure and refined cooking oils.",
    icon: "Droplet",
    image: "",
  },
  {
    slug: "dairy",
    name: "Dairy",
    description: "Fresh dairy products sourced daily.",
    icon: "Milk",
    image: "",
  },
  {
    slug: "bakery",
    name: "Bakery",
    description: "Freshly baked breads and bakery items.",
    icon: "Croissant",
    image: "",
  },
  {
    slug: "grocery",
    name: "Grocery",
    description: "Everyday grocery essentials.",
    icon: "ShoppingBasket",
    image: "",
  },
  {
    slug: "dry-fruits",
    name: "Dry Fruits",
    description: "Premium nuts and dried fruits.",
    icon: "Nut",
    image: "",
  },
  {
    slug: "herbs",
    name: "Herbs",
    description: "Fresh and dried culinary herbs.",
    icon: "Flower2",
    image: "",
  },
  {
    slug: "seeds",
    name: "Seeds",
    description: "Nutritious seeds for cooking and health.",
    icon: "CircleDashed",
    image: "",
  },
  {
    slug: "beverages",
    name: "Beverages",
    description: "Refreshing drinks, juices and beverages.",
    icon: "CupSoda",
    image: "",
  },
  {
    slug: "frozen-foods",
    name: "Frozen Foods",
    description: "Quality frozen produce and ready foods.",
    icon: "Snowflake",
    image: "",
  },
  {
    slug: "health-foods",
    name: "Health Foods",
    description: "Wholesome foods for a healthy lifestyle.",
    icon: "HeartPulse",
    image: "",
  },
  {
    slug: "farm-produce",
    name: "Farm Produce",
    description: "Bulk farm produce sourced directly from growers.",
    icon: "Tractor",
    image: "",
  },
  {
    slug: "pulses",
    name: "Pulses",
    description: "Everyday lentils and legumes for home cooking.",
    icon: "Bean",
    image: "",
  },
  {
    slug: "snacks",
    name: "Snacks",
    description: "Savory snacks and convenient bites for every pantry.",
    icon: "Cookie",
    image: "",
  },
  {
    slug: "household-essentials",
    name: "Household Essentials",
    description: "Practical everyday essentials for a well-kept home.",
    icon: "Home",
    image: "",
  },
  {
    slug: "personal-care",
    name: "Personal Care",
    description: "Daily personal-care staples for the whole household.",
    icon: "Smile",
    image: "",
  },
  {
    slug: "cleaning-products",
    name: "Cleaning Products",
    description: "Cleaning essentials for fresh, comfortable spaces.",
    icon: "Sparkles",
    image: "",
  },
];

export const categories: Category[] = categorySeed.map((category) => ({
  ...category,
  image: categoryImageMap[category.slug] || category.image,
}));

export const getCategoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);
