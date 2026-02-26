# ⭐ Day 09 — Asynchronous JavaScript
Welcome to Day 09. Today we understand how JavaScript handles time-based and delayed operations. This is the foundation of real-world applications.

---
## ✅ 1. Synchronous vs Asynchronous
JavaScript normally runs code line by line (synchronous).
Example:
```javascript
console.log("A");
console.log("B");
console.log("C");
```
Output:
- A
- B
- C

But asynchronous code does NOT block execution.
## ✅ 2. setTimeout()

Runs a function after delay (milliseconds).
```javascript
console.log("Start");

setTimeout(() => {
  console.log("Delayed");
}, 2000);

console.log("End");
```
Output:
- Start
- End
- Delayed

JS does not wait 2 seconds.
## ✅ 3. setInterval()

Runs repeatedly after given time.
```javascript
let id = setInterval(() => {
  console.log("Running...");
}, 1000);

clearInterval(id);
```
Use clearInterval to stop it.

## ✅ 4. Callback Function

A callback is a function passed into another function to run later.

Example:
```javascript
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("Abeer", function() {
  console.log("Callback executed");
});
```
Callback runs after main function logic.

## ❌ Problem: Callback Hell

When callbacks are nested inside callbacks, code becomes messy.

Example:
```javascript
setTimeout(() => {
  console.log("Step 1");
  setTimeout(() => {
    console.log("Step 2");
    setTimeout(() => {
      console.log("Step 3");
    }, 1000);
  }, 1000);
}, 1000);
```
This is hard to manage.

Solution? 👉 Promises.

## ✅ 5. Promise

A Promise represents a future value.

It has 3 states:

- Pending
- Resolved
- Rejected

Basic Example:
```javascript
let promise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Task completed");
  } else {
    reject("Task failed");
  }
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error));
```

## ✅ 6. async / await (Cleaner Way)

async makes a function return a promise.
await pauses inside async function.

Example:
```javascript
function delay() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Done");
    }, 2000);
  });
}

async function run() {
  console.log("Start");
  let result = await delay();
  console.log(result);
  console.log("End");
}

run();
```
Cleaner than .then()

## ✅ 7. fetch() (Real API Call)

fetch is used to get data from server.

Example:
```javascript
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.log(error));
```
Using async/await:
```javascript
async function getData() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getData();
```

## ✅ 8. try / catch (Error Handling)

Used to catch errors in async/await.
```javascript
try {
  let result = await something();
} catch (error) {
  console.log(error);
}
```

---

[⬅️ Previous Day](../Day-08-(DOM-Manipulation)/Day-08.md) | [Next Day ➜](../Day-10-(Error-Handling-Advanced-Concepts)/Day-10.md)
