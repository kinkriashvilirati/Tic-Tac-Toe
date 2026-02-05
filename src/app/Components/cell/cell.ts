import { Component, input } from '@angular/core';
import type { CellType } from '../board/board';
@Component({
  selector: 'app-cell',
  standalone: true,
  templateUrl: './cell.html',
})
export class Cell {
  cell = input<CellType>(null); // <-- this is the @Input

}
