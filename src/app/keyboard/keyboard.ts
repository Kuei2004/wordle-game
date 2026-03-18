import { Component, EventEmitter, Output } from '@angular/core';
import { GameService } from '../game';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-keyboard',
  imports: [CommonModule],
  templateUrl: './keyboard.html',
  styleUrl: './keyboard.css',
})
export class Keyboard {
  @Output() keyPressed = new EventEmitter<string>();

  rows = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L'],
    ['ENTER','Z','X','C','V','B','N','M','⌫']
  ];

  constructor(public game: GameService) {}

  press(key: string) {
    this.keyPressed.emit(key);
  }
}
