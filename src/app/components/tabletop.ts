import { Component, Input } from '@angular/core';
import { formatReport, RobotState, TABLE_SIZE } from '../simulator/robot.model';

interface TableCell {
  x: number;
  y: number;
}

interface TableRow {
  y: number;
  cells: TableCell[];
}

@Component({
  selector: 'app-tabletop',
  templateUrl: './tabletop.html',
  styleUrl: './tabletop.css',
})
export class Tabletop {
  @Input() robot: RobotState | null = null;

  readonly rows: TableRow[] = Array.from({ length: TABLE_SIZE }, (_, rowIndex) => {
    const y = TABLE_SIZE - rowIndex - 1;
    return { y, cells: Array.from({ length: TABLE_SIZE }, (_, x) => ({ x, y })) };
  });

  readonly formatReport = formatReport;

  arrowFor(facing: RobotState['facing']): string {
    return { NORTH: '↑', EAST: '→', SOUTH: '↓', WEST: '←' }[facing];
  }
}
