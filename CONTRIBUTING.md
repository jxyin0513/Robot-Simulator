# Robot Simulator Angular Coding Standards

## Structure and responsibilities

- Keep robot rules independent from Angular components and browser APIs.
- Keep parsing, bounds checks, and state transitions in `src/app/simulator/robot.model.ts` as pure typed functions.
- Use the simulator service for ordered command processing. UI controls and batch input must share that path.
- Keep standalone components focused on one UI area; keep `App` responsible for app state and composition.
- Prefer explicit domain types and narrow unions over `any` or unvalidated strings.

## Angular and TypeScript

- Use standalone components and dependency injection; avoid introducing an NgModule unless there is a clear reason.
- Use strict TypeScript, clear names, and immutable state updates. Do not mutate the existing robot object.
- Use Angular template bindings instead of direct DOM manipulation.
- Give repeated template items stable tracking expressions and controls accessible labels.
- Handle invalid input with useful feedback; do not change robot state for rejected input.

## Styling and quality

- Use Tailwind utilities for layout, spacing, color, and responsive behavior.
- Keep custom component styles focused on unique visuals that are clearer in CSS, such as board texture and animation.
- Add focused tests for command parsing, every table edge, turns, invalid placement, commands before placement, and command batches.
- Keep sample sequences and expected behavior documented in `test-data/commands.md`.
- Update this README when setup, commands, or user-facing behavior changes.
