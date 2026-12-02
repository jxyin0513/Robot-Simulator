# Sample command data

Run each sequence in the command runner. Reset between scenarios.

## Standard movement

```text
PLACE 0,0,NORTH
MOVE
RIGHT
MOVE
REPORT
```

Expected report: `1,1,EAST`.

## North edge and subsequent valid movement

```text
PLACE 4,4,NORTH
MOVE
LEFT
MOVE
REPORT
```

The first move is ignored at the edge. Expected report: `3,4,WEST`.

## Commands before placement

```text
MOVE
LEFT
REPORT
PLACE 2,2,SOUTH
MOVE
REPORT
```

The first three commands are ignored. Expected report: `2,1,SOUTH`.

## Invalid placement followed by a valid placement

```text
PLACE 5,2,NORTH
REPORT
PLACE 2,2,WEST
REPORT
```

The first placement is rejected. Expected report after the valid placement: `2,2,WEST`.

## Four turns return to the original direction

```text
PLACE 1,1,NORTH
RIGHT
RIGHT
RIGHT
RIGHT
REPORT
```

Expected report: `1,1,NORTH`.
