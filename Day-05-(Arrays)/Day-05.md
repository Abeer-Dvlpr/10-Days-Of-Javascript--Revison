# ⭐ Day 05 — Arrays
Welcome to Day 05. Today we focus on Arrays — one of the most important concepts in JavaScript. Arrays help us store multiple values inside a single variable and work with collections of data.

---
## ✅ 1. What is an Array?
An array is a special variable that can hold more than one value.

Example:
```javascript
let fruits = ["apple", "banana", "mango"];
```
Here:

- `fruits` — array name

- `"apple", "banana", "mango"` — 
elements

- Elements are separated by commas

## ✅ 2. Index (Very Important)
Array indexing starts from 0.
```javascript
let fruits = ["apple", "banana", "mango"];

console.log(fruits[0]); --> apple
console.log(fruits[1]); --> banana
```
Think of index as the position number of each element.
## ✅ 3. Array Length

To find total elements:
```javascript
let numbers = [10, 20, 30, 40];

console.log(numbers.length); --> 4
```
length tells how many items exist in the array.

## ✅ 4. Adding and Removing Elements
### ⭐ push() — Add at the end
```javascript
let fruits = ["apple", "banana"];
fruits.push("mango");

console.log(fruits); 
```
### ⭐ pop() — Remove from the end
```javascript
fruits.pop();
```
### ⭐ unshift() — Add at the beginning
```javascript
fruits.unshift("grapes");
```
### ⭐ shift() — Remove from the beginning
```javascript
fruits.shift();
```

## ✅ 5. Looping Through an Array
### ⭐ Using for loop
```javascript
let fruits = ["apple", "banana", "mango"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
```
### ⭐ Using for...of (Modern Way)
```javascript
for (let fruit of fruits) {
    console.log(fruit);
}
```
for...of is cleaner and easier for arrays.

## ✅ 6. forEach() Method
```javascript
fruits.forEach(function(fruit) {
    console.log(fruit);
});
```
Arrow function version:
```javascript
fruits.forEach(fruit => console.log(fruit));
```
forEach() runs a function for every element.

## ✅ 7. Array Methods (Important)
### ⭐ includes()

Checks if value exists:
```javascript
let numbers = [10, 20, 30];

console.log(numbers.includes(20)); --> true
```
### ⭐ indexOf()

Finds position of element:
```javascript
console.log(numbers.indexOf(30)); --> 2
```
### ⭐ slice()

Creates a copy of part of array:
```javascript
let nums = [1, 2, 3, 4, 5];

let newNums = nums.slice(1, 4);
console.log(newNums); --> [2, 3, 4]
```
### ⭐ splice()

Removes or replaces elements:
```javascript
let nums = [1, 2, 3, 4];
nums.splice(1, 2);
```

---

console.log(nums); --> [1, 4]
```
## ✅ 8. Array of Mixed Data

Arrays can store different data types:
```javascript
let data = ["Abeer", 16, true, null];
```
## ✅ 9. map() Method

`map()` creates a new array by modifying each element.

Example:
```javascript
let numbers = [1, 2, 3, 4];

let doubled = numbers.map(num => num * 2);

console.log(doubled); // [2, 4, 6, 8]
```
#### Important:

- It does NOT change original array.

- It always returns a new array.
 - Perfect when you want to transform data.

#### Real-life thinking:

"Take every item and modify it."
## ✅ 10. filter() Method

`filter()` creates a new array with only elements that match a condition.

Example:
```javascript
let numbers = [10, 25, 40, 55];

let greaterThan30 = numbers.filter(num => num > 30);

console.log(greaterThan30); // [40, 55]
```
#### Important:

- It returns only elements that pass the condition.

- Original array stays unchanged.

#### Real-life thinking:
"Keep only items that match the rule."

## ✅ 11. reduce() Method (Very Important)

`reduce()` is used to reduce an array into a single value.

### Example (sum of numbers):

```js
let numbers = [10, 20, 30];

let total = numbers.reduce((acc, current) => acc + current, 0);

console.log(total); // 60
```

### Explanation:

* `acc` = accumulator (stores result)
* `current` = current value
* `0` = starting value

Think like:

"Take all values and combine into one result."

---

## ✅ 12. find() Method

Returns the first element that matches condition.

```js
let numbers = [5, 10, 15, 20];

let result = numbers.find(num => num > 10);

console.log(result); // 15
```

### Difference:

* `filter()` → returns many
* `find()` → returns first match

---

## ✅ 13. some() and every()

### ⭐ some()

Checks if at least one element matches.

```js
let numbers = [10, 20, 30];

console.log(numbers.some(num => num > 25)); // true
```

### ⭐ every()

Checks if all elements match.

```js
console.log(numbers.every(num => num > 5)); // true
```

---

## ✅ 14. Spread Operator with Arrays

Very important for React.

```js
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];

console.log(arr2); // [1, 2, 3, 4]
```

Used to copy arrays or add new elements.

---

[⬅️ Previous Day](../Day-04-(Functions)/Day-04.md) | [Next Day ➜](../Day-06-(Objects)/Day-06.md)
