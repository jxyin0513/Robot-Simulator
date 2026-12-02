export const TABLE_SIZE = 5;
export const DIRECTIONS = ['NORTH', 'EAST', 'SOUTH', 'WEST'] as const;

export type Facing = (typeof DIRECTIONS)[number];
export type RobotCommand =
  | { type: 'PLACE'; x: number; y: number; facing: Facing }
  | { type: 'MOVE' | 'LEFT' | 'RIGHT' | 'REPORT' };

export interface RobotState {
  x: number;
  y: number;
  facing: Facing;
}

export interface CommandOutcome {
  robot: RobotState | null;
  message: string;
}

export interface ActivityEntry {
  command: string;
  result: string;
}

export function isOnTable(x: number, y: number): boolean {
  return Number.isInteger(x) && Number.isInteger(y)
    && x >= 0 && x < TABLE_SIZE && y >= 0 && y < TABLE_SIZE;
}

export function parseCommand(rawCommand: string): RobotCommand | null {
  const command = rawCommand.trim().toUpperCase();
  if (command === 'MOVE' || command === 'LEFT' || command === 'RIGHT' || command === 'REPORT') {
    return { type: command };
  }

  const match = command.match(/^PLACE\s+(-?\d+)\s*,\s*(-?\d+)\s*,\s*(NORTH|SOUTH|EAST|WEST)$/);
  if (!match) return null;

  return {
    type: 'PLACE',
    x: Number(match[1]),
    y: Number(match[2]),
    facing: match[3] as Facing,
  };
}

export function formatReport(robot: RobotState | null): string {
  return robot ? `${robot.x},${robot.y},${robot.facing}` : 'Robot is not on the table.';
}

export function applyCommand(robot: RobotState | null, command: RobotCommand): CommandOutcome {
  if (command.type === 'PLACE') {
    if (!isOnTable(command.x, command.y)) {
      return { robot, message: 'Placement rejected: coordinates must be between 0 and 4.' };
    }
    const nextRobot = { x: command.x, y: command.y, facing: command.facing };
    return { robot: nextRobot, message: `Placed at ${formatReport(nextRobot)}.` };
  }

  if (!robot) return { robot, message: 'Command ignored until a valid PLACE command is issued.' };

  if (command.type === 'MOVE') {
    const delta = {
      NORTH: { x: 0, y: 1 },
      EAST: { x: 1, y: 0 },
      SOUTH: { x: 0, y: -1 },
      WEST: { x: -1, y: 0 },
    }[robot.facing];
    const x = robot.x + delta.x;
    const y = robot.y + delta.y;
    if (!isOnTable(x, y)) {
      return { robot, message: `MOVE ignored at the table edge (${formatReport(robot)}).` };
    }
    const nextRobot = { ...robot, x, y };
    return { robot: nextRobot, message: `Moved to ${formatReport(nextRobot)}.` };
  }

  if (command.type === 'LEFT' || command.type === 'RIGHT') {
    const directionIndex = DIRECTIONS.indexOf(robot.facing);
    const turn = command.type === 'LEFT' ? -1 : 1;
    const facing = DIRECTIONS[(directionIndex + turn + DIRECTIONS.length) % DIRECTIONS.length];
    const nextRobot = { ...robot, facing };
    return { robot: nextRobot, message: `Turned ${command.type.toLowerCase()}; now facing ${facing}.` };
  }

  return { robot, message: `REPORT: ${formatReport(robot)}` };
}
