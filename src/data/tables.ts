import type { CasinoTable } from "@/types";

export const tables: CasinoTable[] = [
  { id: "royal-blackjack", name: "Royal Blackjack", game: "blackjack", players: 3, capacity: 5, minimumBet: 10, status: "Open" },
  { id: "golden-roulette", name: "Golden Roulette", game: "roulette", players: 5, capacity: 8, minimumBet: 10, status: "Filling fast" },
  { id: "high-stakes-poker", name: "High Stakes Poker", game: "poker", players: 2, capacity: 6, minimumBet: 20, status: "Open" },
  { id: "midnight-blackjack", name: "Midnight Blackjack", game: "blackjack", players: 1, capacity: 5, minimumBet: 25, status: "Open" },
];
