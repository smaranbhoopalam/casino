export type GameId = "blackjack" | "roulette" | "poker";

export interface Game {
  id: GameId;
  name: string;
  eyebrow: string;
  description: string;
  minimumBet: number;
  accent: "gold" | "red" | "green";
  symbol: string;
}

export interface CasinoTable {
  id: string;
  name: string;
  game: GameId;
  players: number;
  capacity: number;
  minimumBet: number;
  status: "Open" | "Filling fast";
}

export interface LeaderboardPlayer {
  rank: number;
  name: string;
  initials: string;
  chips: number;
  change: string;
}
