import { Component } from '@angular/core';
import { GameService } from '../game';

@Component({
  selector: 'app-board',
  imports: [],
  templateUrl: './board.html',
  styleUrl: './board.css',
})
export class Board {
  constructor(public game: GameService){}
}
