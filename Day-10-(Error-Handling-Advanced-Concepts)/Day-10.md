# ⭐ Day 10 — Error Handling & Advanced Concepts

We'll cover:

## ✅ 1. try/catch/finally

Catch errors safely so your app doesn't break.\
`finally` always runs, even if there's an error.

### Example:

``` javascript
try {
    let result = riskyOperation();
    console.log(result);
} catch(error) {
    console.log("Oops, error:", error);
} finally {
    console.log("This runs anyway!");
}
```

**One line:** Catch errors and ensure some code always runs.

------------------------------------------------------------------------

## ✅ 2. Scope Deep Dive

Global vs Local vs Block

-   `let` / `const` → block scope\
-   `var` → function scope

### Example:

``` javascript
function testScope() {
    let a = 10; // local
    if(true){
        let b = 20; // block
        var c = 30; // function
    }
    console.log(a, c); // b is not accessible
}
testScope();
```

**One line:** Know where your variables exist in memory.

------------------------------------------------------------------------

## ✅ 3. Closures (Basic Intro)

Function inside function remembers outer variables.

### Example:

``` javascript
function outer(){
    let counter = 0;
    return function(){
        counter++;
        console.log(counter);
    }
}
const inner = outer();
inner(); // 1
inner(); // 2
```

**One line:** Inner function "remembers" outer scope --- super useful
for private state.

------------------------------------------------------------------------

## ✅ 4. Hoisting

JS moves declarations to top before execution.

-   `var` → hoisted + undefined\
-   `let` / `const` → hoisted but not accessible before declaration

### Example:

``` javascript
console.log(a); // undefined
var a = 5;

console.log(b); // ❌ ReferenceError
let b = 10;
```

**One line:** Know which variables exist before code runs.

---

[⬅️ Previous Day](../Day-09-(Asynchronous-JavaScript)/Day-09.md) | _End of series_

