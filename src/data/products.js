const products = [
  {
    id: 1,
    name: "Es Teler",
    price: 15000,
    category: "Spesial",
    description: "Campuran alpukat, kelapa muda, nangka, dan susu kental manis dengan es serut.",
    emoji: "🥥",
    image: "/images/es-teler.png",
    color: "#2dd4bf",
    gradient: "linear-gradient(135deg, #0d9488, #2dd4bf)",
  },
  {
    id: 2,
    name: "Es Alpukat Kocok",
    price: 18000,
    category: "Spesial",
    description: "Alpukat segar dikocok dengan susu, gula, dan es batu. Creamy dan lezat!",
    emoji: "🥑",
    image: "/images/es-alpukat.png",
    color: "#4ade80",
    gradient: "linear-gradient(135deg, #16a34a, #4ade80)",
  },
  {
    id: 3,
    name: "Es Teh",
    price: 8000,
    category: "Classic",
    description: "Teh manis dingin klasik yang menyegarkan. Pilihan sempurna untuk hari panas.",
    emoji: "🍵",
    image: "/images/es-teh.png",
    color: "#fbbf24",
    gradient: "linear-gradient(135deg, #d97706, #fbbf24)",
  },
  {
    id: 4,
    name: "Es Matcha",
    price: 20000,
    category: "Premium",
    description: "Matcha Jepang premium dicampur susu segar dan es. Rasa earthy yang nikmat.",
    emoji: "🍃",
    image: "/images/es-matcha.png",
    color: "#86efac",
    gradient: "linear-gradient(135deg, #15803d, #86efac)",
  },
  {
    id: 5,
    name: "Es Coklat",
    price: 15000,
    category: "Classic",
    description: "Coklat premium dicampur susu dingin dan es. Manis, creamy, dan memanjakan.",
    emoji: "🍫",
    image: "/images/es-coklat.png",
    color: "#a78bfa",
    gradient: "linear-gradient(135deg, #7c3aed, #a78bfa)",
  },
  {
    id: 6,
    name: "Es Jeruk",
    price: 10000,
    category: "Classic",
    description: "Jeruk segar diperas langsung dengan es batu. Vitamin C untuk kesehatanmu!",
    emoji: "🍊",
    image: "/images/es-jeruk.png",
    color: "#fb923c",
    gradient: "linear-gradient(135deg, #ea580c, #fb923c)",
  },
];

export default products;

export const categories = ["Semua", "Classic", "Spesial", "Premium"];

export const formatPrice = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
};
