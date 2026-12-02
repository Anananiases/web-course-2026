import { Injectable } from '@angular/core';
import {
  GameState,
  GameStatus,
  GuessResult,
} from '../models/game.model';

const SECRET_LENGTH = 4;

@Injectable({ providedIn: 'root' })
export class GameService {
  private status: GameStatus = 'idle';
  private secret = '';
  private history: GuessResult[] = [];
  private attempts = 0;
  private errorMessage = '';

  getState(): GameState {
    return {
      status: this.status,
      secret: this.secret,
      history: [...this.history],
      attempts: this.attempts,
      errorMessage: this.errorMessage,
    };
  }

  startNewGame(): void {
    this.secret = this.generateSecret();
    this.history = [];
    this.attempts = 0;
    this.errorMessage = '';
    this.status = 'playing';
  }

  surrender(): void {
    this.status = 'won';
  }

  makeGuess(rawGuess: string): boolean {
    this.errorMessage = '';

    if (this.status !== 'playing') {
      this.errorMessage = 'Игра не запущена. Нажмите «Новая игра».';
      return false;
    }

    const guess = rawGuess.trim();

    if (!this.isValidGuess(guess)) {
      this.errorMessage = 'Введите ровно 4 цифры без повторов.';
      return false;
    }

    this.attempts += 1;
    const result = this.calculateResult(guess);
    this.history.push(result);

    if (result.bulls === SECRET_LENGTH) {
      this.status = 'won';
    }

    return true;
  }

  private generateSecret(): string {
    const digits: string[] = [];

    while (digits.length < SECRET_LENGTH) {
      const digit = Math.floor(Math.random() * 10).toString();
      if (!digits.includes(digit)) {
        digits.push(digit);
      }
    }

    return digits.join('');
  }

  private isValidGuess(guess: string): boolean {
    if (!/^\d{4}$/.test(guess)) {
      return false;
    }

    const uniqueDigits = new Set(guess.split(''));
    return uniqueDigits.size === SECRET_LENGTH;
  }

  private calculateResult(guess: string): GuessResult {
    let bulls = 0;
    let cows = 0;

    for (let i = 0; i < SECRET_LENGTH; i++) {
      if (guess[i] === this.secret[i]) {
        bulls += 1;
      } else if (this.secret.includes(guess[i])) {
        cows += 1;
      }
    }

    return { guess, bulls, cows };
  }
}