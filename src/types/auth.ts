export interface AuthUser {
  userId: number;
  username: string;
  token: string;
}

export interface ScoreRecord {
  id: number;
  score: number;
  treasureFound: boolean;
  playedAt: string;
}
