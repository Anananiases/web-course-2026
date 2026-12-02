export type GameStatus = 'idle' | 'playing' | 'won';

export interface GuessResult {
  guess: string;
  bulls: number;
  cows: number;
}

export interface GameState {
  status: GameStatus;
  secret: string;
  history: GuessResult[];
  attempts: number;
  errorMessage: string;
}