import { Component, EventEmitter, Output } from '@angular/core';

const BASIC_ROUTE = 'PLACE 0,0,NORTH\nMOVE\nRIGHT\nMOVE\nREPORT';
const EDGE_ROUTE = 'PLACE 4,4,NORTH\nMOVE\nLEFT\nMOVE\nREPORT';

@Component({
  selector: 'app-command-runner',
  templateUrl: './command-runner.html',
})
export class CommandRunner {
  @Output() commandsSubmitted = new EventEmitter<string[]>();

  commandsText = '';

  updateText(event: Event): void {
    this.commandsText = (event.target as HTMLTextAreaElement).value;
  }

  loadExample(value: string): void {
    this.commandsText = value;
  }

  submit(): void {
    const commands = this.commandsText.split(/\r?\n/).filter((line) => line.trim());
    this.commandsSubmitted.emit(commands);
    if (commands.length > 0) this.commandsText = '';
  }

  protected readonly basicRoute = BASIC_ROUTE;
  protected readonly edgeRoute = EDGE_ROUTE;
}
