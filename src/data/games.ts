import type { Game } from "@/types";

export const games: Game[] = [
  {
    id: "blackjack",
    name: "Blackjack",
    eyebrow: "THE CLASSIC",
    description: "Play your hand, read the room, and get as close to twenty-one as you dare.",
    minimumBet: 10,
    accent: "gold",
    symbol: "21",
  },
  {
    id: "roulette",
    name: "Roulette",
    eyebrow: "SPIN THE NIGHT",
    description: "Pick your number. Trust your instinct. Let the wheel decide the rest.",
    minimumBet: 10,
    accent: "red",
    symbol: "◉",
  },
  {
    id: "poker",
    name: "Poker",
    eyebrow: "READ THE TABLE",
    description: "A little patience, a little nerve, and a perfectly timed bluff.",
    minimumBet: 20,
    accent: "green",
    symbol: "♠",
  },
];
