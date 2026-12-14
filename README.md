# TypeScript Practice

Daily TypeScript practice: hands-on examples of core concepts, from variables and types to advanced patterns, written with clear notes.

Each folder holds one day of practice: a topic, working code and notes in the comments.

## Progress

| Day | Topic | Code | Quiz |
|-----|-------|------|------|
| 01 | Hello World | [first.ts](day_01/first.ts) | — |
| 02 | Variables: `var`, `let`, `const`, scope, hoisting | [variablesDemo.ts](day_02/variablesDemo.ts) | [Day 2 Quiz](day_02/Day2-Quiz.pdf) |
| 03 | Data types: primitive types, `any`, union, `void`; static typing and type safety | [data-types-demo.ts](day_03/data-types-demo.ts) · [script.ts](day_03/script.ts) | — |

## Running the code

You need [Node.js](https://nodejs.org/) and [TypeScript](https://www.typescriptlang.org/).

Run a file (Node.js 22.18 or later runs `.ts` files directly):

```bash
node day_02/variablesDemo.ts
```

Check a file for type errors without running it:

```bash
tsc --noEmit day_02/variablesDemo.ts
```
