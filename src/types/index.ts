export interface Game {
  id: string;
  name: string;
  publisher: string;
  genre: string;
  platforms: string[];
  releaseYear: number;
  revenue: number; // in billions
  players: number; // in millions
  rating: number; // 0-10
  image: string;
  description: string;
  monthlyRevenue?: number[]; // last 12 months
}

export interface Platform {
  id: string;
  name: string;
  company: string;
  launchYear: number;
  unitsSold: number; // millions
  activeUsers: number; // millions
  revenue: number; // billions
  marketShare: number; // percentage
  color: string;
  image: string;
  description: string;
  topGames: string[];
}

export interface MarketStat {
  label: string;
  value: string;
  change: string;
  positive: boolean;
}
