import { applyCommand, formatReport, isOnTable, parseCommand, RobotState } from './robot.model';

describe('robot command parsing', () => {
  it('parses case-insensitive commands and placement coordinates', () => {
    expect(parseCommand(' place 2, 3, west ')).toEqual({ type: 'PLACE', x: 2, y: 3, facing: 'WEST' });
    expect(parseCommand('move')).toEqual({ type: 'MOVE' });
  });

  it('rejects malformed commands', () => {
    expect(parseCommand('PLACE 1,2,UP')).toBeNull();
    expect(parseCommand('MOVE 2')).toBeNull();
  });
});

describe('table boundaries', () => {
  it('accepts valid corners and rejects coordinates outside the table', () => {
    expect(isOnTable(0, 0)).toBe(true);
    expect(isOnTable(4, 4)).toBe(true);
    expect(isOnTable(-1, 0)).toBe(false);
    expect(isOnTable(5, 4)).toBe(false);
    expect(isOnTable(1.5, 2)).toBe(false);
  });

  it.each([
    { x: 0, y: 4, facing: 'NORTH' as const },
    { x: 4, y: 0, facing: 'EAST' as const },
    { x: 0, y: 0, facing: 'SOUTH' as const },
    { x: 0, y: 0, facing: 'WEST' as const },
  ])('ignores a move off an edge from $facing', (robot) => {
    expect(applyCommand(robot, { type: 'MOVE' }).robot).toEqual(robot);
  });
});

describe('robot state transitions', () => {
  it('rejects invalid placement without changing the robot', () => {
    expect(applyCommand(null, { type: 'PLACE', x: 5, y: 2, facing: 'NORTH' }).robot).toBeNull();
  });

  it('ignores commands before placement', () => {
    expect(applyCommand(null, { type: 'LEFT' }).robot).toBeNull();
    expect(applyCommand(null, { type: 'REPORT' }).robot).toBeNull();
  });

  it('turns through all directions and reports the original orientation', () => {
    let robot: RobotState = { x: 1, y: 1, facing: 'NORTH' };
    for (let turn = 0; turn < 4; turn += 1) {
      robot = applyCommand(robot, { type: 'RIGHT' }).robot!;
    }
    expect(formatReport(robot)).toBe('1,1,NORTH');
  });

  it('allows valid moves after an edge move is ignored', () => {
    let robot: RobotState = { x: 4, y: 4, facing: 'NORTH' };
    robot = applyCommand(robot, { type: 'MOVE' }).robot!;
    robot = applyCommand(robot, { type: 'LEFT' }).robot!;
    robot = applyCommand(robot, { type: 'MOVE' }).robot!;
    expect(formatReport(robot)).toBe('3,4,WEST');
  });
});
