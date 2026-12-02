# Tabletop Robot Simulator (Angular)

An Angular implementation of the toy robot challenge. The robot moves on a 5 × 5 tabletop, starts off the table, and is prevented from moving beyond any edge.

## Run locally

Requirements: Angular-supported Node.js and npm. Angular 22 supports Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0`.

The included `.nvmrc` selects Node.js `22.22.3` when using nvm.

```sh
npm install
npm start
```

Open `http://localhost:4200`.

## Use the simulator

- Place the robot using the coordinate and direction form.
- Use the navigation controls or enter commands one per line in the batch runner.
- A boundary move is ignored and leaves the robot in place; later valid commands still run.
- Reports and command outcomes appear in the activity log.
- Reset clears the robot and activity history.

Coordinates range from `0` through `4`; `(0,0)` is the southwest corner. The grid is drawn with north at the top.

## Command syntax

```text
PLACE X,Y,F
MOVE
LEFT
RIGHT
REPORT
```

`F` must be `NORTH`, `SOUTH`, `EAST`, or `WEST`. Commands are case-insensitive. Invalid syntax and out-of-range placements are rejected. Before the first valid placement, other commands are ignored. Additional valid `PLACE` commands reposition the robot.

Example input:

```text
PLACE 0,0,NORTH
MOVE
RIGHT
MOVE
REPORT
```

Expected report: `1,1,EAST`.

More command sequences are in [`test-data/commands.md`](test-data/commands.md).

## Code organization

- `src/app/simulator/robot.model.ts` contains the typed domain model, parser, bounds checks, and pure state transitions.
- `src/app/simulator/robot-simulator.service.ts` processes a command batch through one shared path.
- `src/app/components/` contains focused standalone components for the table, controls, command runner, and activity log.
- `src/app/app.ts` coordinates the UI state and simulator service.
- Tailwind CSS handles layout and responsive styling; component CSS contains the custom grid texture and robot animation.

Run unit tests with `npm test`; create a production build with `npm run build`.
