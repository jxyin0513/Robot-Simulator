import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RobotState } from '../simulator/robot.model';

@Component({
  imports: [FormsModule],
  selector: 'app-control-deck',
  styleUrl: './control-deck.css',
  templateUrl: './control-deck.html',
})
export class ControlDeck {
  @Input() robot: RobotState | null = null;
  @Output() command = new EventEmitter<string>();

  x = 0;
  y = 0;
  facing: RobotState['facing'] = 'NORTH';

  placeRobot(): void {
    this.command.emit(`PLACE ${this.x},${this.y},${this.facing}`);
  }

  sendCommand(value: string): void {
    this.command.emit(value);
  }
}
