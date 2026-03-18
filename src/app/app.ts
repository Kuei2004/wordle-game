import { Component, HostListener, signal } from '@angular/core';
import { GameService } from './game';
import { Board } from "./board/board";
import { Keyboard } from './keyboard/keyboard';

@Component({
  selector: 'app-root',
  imports: [Board,Keyboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(public game: GameService) {}

  @HostListener('window:keydown', ['$event'])
  handleKey(event: KeyboardEvent) {
    const key = event.key.toUpperCase();
    if (key === 'ENTER') this.handleInput('ENTER');
    else if (key === 'BACKSPACE') this.handleInput('⌫');
    else if (/^[A-Z]$/.test(key)) this.handleInput(key);
  }

  handleInput(key: string) {
    if (key === 'ENTER') {
      const error = this.game.submitGuess();
      if (error) alert(error);
    } else if (key === '⌫') {
      this.game.deleteLetter();
    } else {
      this.game.addLetter(key);
    }
  }
}
