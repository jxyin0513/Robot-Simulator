import { Component, inject } from '@angular/core';
import { ActivityLog } from './components/activity-log';
import { CommandRunner } from './components/command-runner';
import { ControlDeck } from './components/control-deck';
import { Tabletop } from './components/tabletop';
import { RobotSimulatorService } from './simulator/robot-simulator.service';
import { ActivityEntry, RobotState } from './simulator/robot.model';

@Component({
  imports: [ActivityLog, CommandRunner, ControlDeck, Tabletop],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly simulator = inject(RobotSimulatorService);

  robot: RobotState | null = null;
  history: ActivityEntry[] = [];
  notice = 'Place the robot to begin.';

  runCommands(commands: readonly string[]): void {
    const outcome = this.simulator.processCommands(this.robot, commands);
    if (outcome.entries.length === 0) return;

    this.robot = outcome.robot;
    this.history = [...outcome.entries.slice().reverse(), ...this.history].slice(0, 50);
    this.notice = outcome.notice ?? this.notice;
  }

  runSequence(commands: string[]): void {
    if (commands.length === 0) {
      this.notice = 'Enter one or more commands first.';
      return;
    }
    this.runCommands(commands);
  }

  resetSimulation(): void {
    this.robot = null;
    this.history = [];
    this.notice = 'Simulation reset. Place the robot to begin.';
  }
}
