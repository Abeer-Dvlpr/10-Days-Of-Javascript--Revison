
# ⭐ Day  01 — Introduction: Variables & Data Types

Welcome to my JavaScript journey. Day 1 focuses on the building blocks: variables, scope, and core data types. These concise notes include clear examples I used while learning.

---

## ✅ 1. What is a JavaScript variable?

Think of a variable as a labeled container that holds data (text, numbers, booleans, etc.). You create one with a keyword and a name.

Example:
```javascript
let name = "Abeer";
```
Here:
- `let` — keyword used to declare a variable.
- `name` — the variable identifier.
- `"Abeer"` — the value stored in the variable.

---

## ✅ 2. `var` vs `let` vs `const`

### `var`
- Legacy keyword with function scope — avoid using it for modern code.

### `let`
- Block-scoped and mutable (value can change).

Example:
```javascript
let age = 16;
age = 17;
```

### `const`
- Block-scoped and immutable (cannot be reassigned). Use it for values that should not change.

Example:
```javascript
const country = "Pakistan";
```

---

## ✅ 3. Common data types

### ⭐ String
Stores text.
```javascript
let name = "Abeer";
```

### ⭐ Number
Stores numeric values.
```javascript
let age = 15;
```

### ⭐ Boolean
Represents `true` or `false`.
```javascript
let isStudent = true;
```

### ⭐ Null
Explicitly represents "no value".
```javascript
let data = null;
```

### ⭐ Undefined
A variable declared but not assigned yet has the value `undefined`.
```javascript
let hobby;
console.log(hobby); // undefined
```

---

## ✅ 4. `typeof` operator
Use `typeof` to check the type of a value.
```javascript
console.log(typeof name); // "string"
console.log(typeof age);  // "number"
```

---


---

[⬅️ Previous Day](../Day-00/Day-00.md) | [Next Day ➜](../Day-02-(Operators-and-Conditions)/Day-02.md)

