import { Injectable } from '@angular/core';
import { WORDS } from './words';

export type LetterState = 'correct' | 'present' | 'absent' | 'empty' | 'tbd';

export interface Tile {
  letter: string;
  state: LetterState;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private answer: string = '';
  board: Tile[][] = [];
  currentRow: number = 0;
  currentCol: number = 0;
  gameOver: boolean = false;
  won: boolean = false;
  message: string = '';
  letterStates: { [key: string]: LetterState } = {};

  constructor() {
    this.initGame();
  }

  initGame() {
    // Pick word based on today's date
    const now = new Date();
    const start = new Date(2024, 0, 1);
    const diff = Math.floor((now.getTime() - start.getTime()) / 86400000);
    this.answer = WORDS[diff % WORDS.length].toUpperCase();

    // Init empty board
    this.board = Array.from({ length: 6 }, () =>
      Array.from({ length: 5 }, () => ({ letter: '', state: 'empty' as LetterState }))
    );

    this.currentRow = 0;
    this.currentCol = 0;
    this.gameOver = false;
    this.won = false;
    this.message = '';
    this.letterStates = {};
  }

  addLetter(letter: string) {
    if (this.gameOver || this.currentCol >= 5) return;
    this.board[this.currentRow][this.currentCol].letter = letter;
    this.board[this.currentRow][this.currentCol].state = 'tbd';
    this.currentCol++;
  }

  deleteLetter() {
    if (this.currentCol <= 0) return;
    this.currentCol--;
    this.board[this.currentRow][this.currentCol].letter = '';
    this.board[this.currentRow][this.currentCol].state = 'empty';
  }

  submitGuess(): string | null {
    if (this.currentCol < 5) return 'Not enough letters';
    if (this.gameOver) return null;

    const guess = this.board[this.currentRow].map(t => t.letter).join('');
    const answerArr = this.answer.split('');
    const result: LetterState[] = Array(5).fill('absent');
    const used = Array(5).fill(false);

    // First pass: correct
    for (let i = 0; i < 5; i++) {
      if (guess[i] === answerArr[i]) {
        result[i] = 'correct';
        used[i] = true;
      }
    }

    // Second pass: present
    for (let i = 0; i < 5; i++) {
      if (result[i] === 'correct') continue;
      for (let j = 0; j < 5; j++) {
        if (!used[j] && guess[i] === answerArr[j]) {
          result[i] = 'present';
          used[j] = true;
          break;
        }
      }
    }

    // Apply results
    for (let i = 0; i < 5; i++) {
      this.board[this.currentRow][i].state = result[i];
      const letter = guess[i];
      const current = this.letterStates[letter] as string;
      if (current !== 'correct') {
        if (result[i] === 'correct') this.letterStates[letter] = 'correct';
        else if (result[i] === 'present' && current !== 'correct') this.letterStates[letter] = 'present';
        else if (!current) this.letterStates[letter] = 'absent';
      }
    }
    this.currentRow++;
    this.currentCol = 0;

    if (guess === this.answer) {
      this.won = true;
      this.gameOver = true;
      this.message = '🎉 You got it!';
    } else if (this.currentRow >= 6) {
      this.gameOver = true;
      this.message = `Answer: ${this.answer}`;
    }

    return null;
  }
}