export interface Team {
  name: string;
  players: string[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  sport: string;
  location: string;
  date: string;
  time: string;
  teams: Team[];
  lat?: number;
  lng?: number;
}