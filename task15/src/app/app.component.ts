import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GameService } from './services/game.service';
import { GameState } from './models/game.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  guessInput = '';

  constructor(public game: GameService) {}

  get state(): GameState {
    return this.game.getState();
  }

  onNewGame(): void {
    this.guessInput = '';
    this.game.startNewGame();
  }

  onSubmit(): void {
    const accepted = this.game.makeGuess(this.guessInput);
    if (accepted) {
      this.guessInput = '';
    }
  }

  onSurrender(): void {
    this.game.surrender();
  }
}