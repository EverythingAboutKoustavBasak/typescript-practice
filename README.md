# TypeScript Practice

Daily TypeScript practice: hands-on examples of core concepts, from variables and types to advanced patterns, written with clear notes.

Each folder holds one day of practice: a topic, working code and notes in the comments.

## Progress

| Day | Topic | Code | Quiz |
|-----|-------|------|------|
| 01 | Hello World | [first.ts](day_01/first.ts) | — |
| 02 | Variables: `var`, `let`, `const`, scope, hoisting | [variablesDemo.ts](day_02/variablesDemo.ts) | [Day 2 Quiz](day_02/Day2-Quiz.pdf) |
| 03 | Data types: primitive types, `any`, union, `void`; static typing and type safety | [data-types-demo.ts](day_03/data-types-demo.ts) · [script.ts](day_03/script.ts) | — |
| 04 | Operators: arithmetic, assignment, relational, `==` vs `===`, logical, increment/decrement, ternary | [operators-demo.ts](day_04/operators-demo.ts) · [Increment-decrement-operators.ts](day_04/Increment-decrement-operators.ts) · [ternary-operator.ts](day_04/ternary-operator.ts) | [Day 4 Quiz](day_04/Day4-Quiz%2Bon%2BDataTypes%2B%26%2BOperators.pdf) |
| 05 | Conditional statements: `if`, `if-else`, `else if`, `switch-case` | [conditional-statements.ts](day_05/conditional-statements.ts) | — |
| 06 | Loops: `while`, `do-while`, `for`, `break` and `continue` | [while-loop.ts](day_06/while-loop.ts) · [do-while-loop.ts](day_06/do-while-loop.ts) · [for-loop.ts](day_06/for-loop.ts) · [break-continue.ts](day_06/break-continue.ts) · Lab: [problems](day_06/lab-assignments/Day6-Loops.pdf), [prob-1.ts](day_06/lab-assignments/prob-1.ts), [prob-2.ts](day_06/lab-assignments/prob-2.ts) | — |
| 07 | Functions: named, anonymous and arrow; optional, default and rest parameters | [named-functions.ts](day_07/named-functions.ts) · [anonymous-functions.ts](day_07/anonymous-functions.ts) · [arrow-functions.ts](day_07/arrow-functions.ts) | [Day 7 Quiz](day_07/Day7-Quiz%2Bon%2BFunctions.pdf) |
| 08 | Callback functions and function overloading | [callback-functions.ts](day_08/callback-functions.ts) · [overloaded-functions.ts](day_08/overloaded-functions.ts) | — |
| 09 | Arrays and tuples: `T[]` and `Array<T>`, looping with `for`, `for...in` and `for...of`, arrays in functions, arrays of tuples | [basic-array.ts](day_09/basic-array.ts) · [tuple.ts](day_09/tuple.ts) | — |
| 10 | Array methods: `push`, `pop`, `shift`, `unshift`, `concat`, `slice`, `splice`, `indexOf`, `includes`, `toString` | [array-basic-methods.ts](day_10/array-basic-methods.ts) | — |
| 11 | Advanced array methods: `forEach`, `map`, `filter`, `reduce`, `some`, `every`, `find` | [array-advance-methods.ts](day_11/array-advance-methods.ts) | — |
| 12 | Strings: template literals, string methods (`length`, `toUpperCase`, `charAt`, `indexOf`, `substring`, `includes`, `startsWith`, `replace`, `split`, `trim`, `concat`), immutability | [string-methods.ts](day_12/string-methods.ts) | [Arrays & Strings Quiz](day_12/Quiz%2Bon%2BArrays%2B%26%2BStrings.pdf) |
| 13 | Objects: object literals, inline types, `type` aliases, intersection types, classes with constructors and methods | [object-demo.ts](day_13/object-demo.ts) | — |
| 14 | Classes: `readonly`, optional and `static` members, method and constructor overloading | [student-class-demo.ts](day_14/student-class-demo.ts) · [overloading-demo.ts](day_14/overloading-demo.ts) | — |
| 15 | Inheritance: `extends`, method overriding, `super`; access modifiers `public`, `protected`, `private` | [inheritance-demo.ts](day_15/inheritance-demo.ts) · [super-keyword.ts](day_15/super-keyword.ts) · [access-modifiers.ts](day_15/access-modifiers.ts) | — |
| 16 | Interfaces and modules: optional and `readonly` properties, methods, `extends`, `implements`; notes on interface vs `type` vs class vs abstract class; `export`, named and namespace `import` | [interface-demo.ts](day_16/interface-demo.ts) · [module.ts](day_16/module.ts) · [module-main.ts](day_16/module-main.ts) | — |

## Running the code

You need [Node.js](https://nodejs.org/). Install [TypeScript](https://www.typescriptlang.org/) and [tsx](https://tsx.is/) once:

```bash
npm install -g typescript tsx
```

Run a file:

```bash
tsx day_14/student-class-demo.ts
```

Check a file for type errors without running it:

```bash
tsc --noEmit day_14/student-class-demo.ts
```
