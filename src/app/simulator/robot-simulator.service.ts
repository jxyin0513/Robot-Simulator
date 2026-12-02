import { Injectable } from '@angular/core';
import { ActivityEntry, applyCommand, parseCommand, RobotState } from './robot.model';

const INVALID_COMMAND_MESSAGE = 'Invalid command. Use PLACE X,Y,F, MOVE, LEFT, RIGHT, or REPORT.';

export interface CommandBatchOutcome {
  robot: RobotState | null;
  entries: ActivityEntry[];
  notice: string | null;
}

@Injectable({ providedIn: 'root' })
export class RobotSimulatorService {
  processCommands(initialRobot: RobotState | null, rawCommands: readonly string[]): CommandBatchOutcome {
    let robot = initialRobot;
    const entries: ActivityEntry[] = [];

    for (const rawCommand of rawCommands) {
      const command = rawCommand.trim();
      if (!command) continue;

      const parsedCommand = parseCommand(command);
      if (!parsedCommand) {
        entries.push({ command, result: INVALID_COMMAND_MESSAGE });
        continue;
      }

      const outcome = applyCommand(robot, parsedCommand);
      robot = outcome.robot;
      entries.push({ command: command.toUpperCase(), result: outcome.message });
    }

    return {
      robot,
      entries,
      notice: entries.length ? entries[entries.length - 1].result : null,
    };
  }
}
