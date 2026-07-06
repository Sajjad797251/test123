export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  trending?: boolean;
  featured?: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "The Minimalist Chronograph",
    description: "Precision engineered with a sapphire crystal face and aerospace-grade titanium body. A timeless piece for the modern individual.",
    price: 450,
    category: "Watches",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800",
    ],
    trending: true,
    featured: true,
    rating: 4.9,
    reviews: 124
  },
  {
    id: "p2",
    name: "Acoustic Noise-Cancelling Over-Ears",
    description: "Immerse yourself in unparalleled high-fidelity audio. Designed with memory foam cups and 40-hour battery life.",
    price: 329,
    category: "Audio",
    images: [
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    ],
    trending: true,
    rating: 4.8,
    reviews: 310
  },
  {
    id: "p3",
    name: "Ceramic Pour-Over Kettle",
    description: "Elevate your morning ritual. Precision pouring spout with a beautiful matte ceramic finish and walnut handle.",
    price: 115,
    category: "Home",
    images: [
      "https://images.unsplash.com/photo-1574883901416-8db71ebdb062?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1527018263385-7ba61908bf92?auto=format&fit=crop&q=80&w=800",
    ],
    featured: true,
    rating: 4.7,
    reviews: 89
  },
  {
    id: "p4",
    name: "Italian Leather Weekender",
    description: "Handcrafted from full-grain Italian leather. Spacious interior with dedicated laptop sleeve and brass hardware.",
    price: 580,
    category: "Travel",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800",
    ],
    trending: true,
    rating: 5.0,
    reviews: 42
  },
  {
    id: "p5",
    name: "Smart Ambient Lamp",
    description: "Millions of colors and tunable white light. Control via app or voice. Designed to blend seamlessly into any modern interior.",
    price: 145,
    category: "Smart Home",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&q=80&w=800",
    ],
    rating: 4.6,
    reviews: 215
  },
  {
    id: "p6",
    name: "Cashmere Lounge Set",
    description: "100% Mongolian cashmere. Unbelievably soft, breathable, and designed for ultimate comfort at home or on long flights.",
    price: 295,
    category: "Apparel",
    images: [
      "https://images.unsplash.com/photo-1596783049104-e538d6174a74?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1596783049156-32d73318f763?auto=format&fit=crop&q=80&w=800",
    ],
    trending: true,
    rating: 4.9,
    reviews: 178
  }
];

export const categories = [
  "All", "Watches", "Audio", "Home", "Travel", "Smart Home", "Apparel"
];
