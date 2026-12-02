import { RobotSimulatorService } from './robot-simulator.service';

describe('RobotSimulatorService', () => {
  const simulator = new RobotSimulatorService();

  it('processes a sequence in order, ignoring commands before placement', () => {
    const result = simulator.processCommands(null, ['MOVE', 'PLACE 0,0,NORTH', 'MOVE', 'REPORT']);

    expect(result.robot).toEqual({ x: 0, y: 1, facing: 'NORTH' });
    expect(result.entries).toHaveLength(4);
    expect(result.entries[0].result).toMatch(/ignored until/i);
    expect(result.notice).toBe('REPORT: 0,1,NORTH');
  });

  it('continues after invalid input without changing state for that command', () => {
    const result = simulator.processCommands({ x: 2, y: 2, facing: 'EAST' }, ['FLY', 'MOVE']);

    expect(result.robot).toEqual({ x: 3, y: 2, facing: 'EAST' });
    expect(result.entries[0].result).toMatch(/Invalid command/);
  });

  it('ignores blank input lines', () => {
    expect(simulator.processCommands(null, ['', '  ']).entries).toEqual([]);
  });
});
