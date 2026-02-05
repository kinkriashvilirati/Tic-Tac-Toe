import { Component, signal } from '@angular/core';
import { Cell } from '../cell/cell';

export type CellType = 'X' | 'O' | null;
type turn = 'X' | 'O';
interface Points {
  x: number;
  o: number;
}
@Component({
  selector: 'app-board',
  standalone: true,
  imports: [Cell],
  templateUrl: './board.html',
})
export class Board {
  board = signal<CellType[]>(Array(9).fill(null));
  turn = signal<turn>('X');
  winCombo = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  points = signal<Points>({ x: 0, o: 0 });
  xPositions = signal<number[]>([]);
  oPositions = signal<number[]>([]);
  onClick(i: number) {
    const newBoard = [...this.board()];
    if (newBoard[i]) return;
    newBoard[i] = this.turn();
    if (this.turn() === 'X') {
      this.xPositions.update((x) => [...x, i]);
    } else {
      this.oPositions.update((x) => [...x, i]);
    }
    this.turn.set(this.turn() === 'X' ? 'O' : 'X');
    this.board.set(newBoard);
    this.checkWin();
  }
  checkWin() {
    if (this.xPositions().length > 2) {
      this.winCombo.forEach((combo) => {
        if (
          this.xPositions().includes(combo[0]) &&
          this.xPositions().includes(combo[1]) &&
          this.xPositions().includes(combo[2])
        ) {
          alert('X wins');
          this.points.update((points) => ({ ...points, x: points.x + 1 }));
          this.reset();
        }

        if (
          this.oPositions().includes(combo[0]) &&
          this.oPositions().includes(combo[1]) &&
          this.oPositions().includes(combo[2])
        ) {
          alert('O wins');
          this.points.update((points) => ({ ...points, o: points.o + 1 }));

          this.reset();
        }
      });
    }
  }
  reset() {
    this.board.set(Array(9).fill(null));
    this.turn.set('X');
    this.xPositions.set([]);
    this.oPositions.set([]);
  }
}
