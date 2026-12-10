export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
  },
  {
    id: "paneer-tikka",
    title: "Paneer Tikka",
    emoji: "🧆",
    minutes: 40,
    difficulty: "Medium",
    cuisine: "Indian",
  },
  {
    id: "cold-brew",
    title: "Cold Brew Coffee",
    emoji: "☕",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Drinks",
  },
  {
    id: "veg-fried-rice",
    title: "Veg Fried Rice",
    emoji: "🍚",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "Chinese",
  },
  {
    id: "chocolate-brownie",
    title: "Chocolate Brownie",
    emoji: "🍫",
    minutes: 45,
    difficulty: "Medium",
    cuisine: "Dessert",
  },
  {
    id: "tacos",
    title: "Veggie Tacos",
    emoji: "🌮",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Mexican",
  },
];