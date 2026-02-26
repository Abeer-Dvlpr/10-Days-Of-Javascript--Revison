# ⭐ Day 06 — Objects
Today we learn how to store structured data using objects.
Objects are used to represent real-world things.

---
## ✅ 1. What is an Object?
An object stores data in key–value pairs.
Exmple:
```javascript
let person = {
    name: "Abeer",
    age: 16,
    isStudent: true
};
```
Here:
- `name`,`age`,`isStudent` --> keys

- `Abeer`,`17`,`true` --> values
#### Think like:
Object = Real world entity.

## ✅ 2. Accessing Object Properties
### ⭐ Dot notation
```javascript
console.log(person.name); --> Abeer
```

### ⭐ Bracket notation
```javascript
console.log(person["age"]); --> 16
```
- Dot = simple
- Bracket = useful when key is dynamic

## ✅ 3. Updating Object Values

```javascript
person.age = 17;
console.log(person.age); --> 17
```
Objects are mutable.

## ✅ 4. Adding New Property
```javascript
person.city = "Karachi";
console.log(person);
```
## ✅ 5. Deleting Property
```javascript
delete person.isStudent;
```
## ✅ 6. Object with Function (Method)
```javascript
let user = {
    name: "Tony",
    greet: function() {
        console.log("Hello " + this.name);
    }
};

user.greet();
```
## ✅ 7. Looping Through Object
### ⭐ for...in
```javascript
for (let key in person) {
    console.log(key, person[key]);
}
```
Used to iterate over keys.
## ✅ 8. Object.keys(), Object.values(), Object.entries()
``` javascript
console.log(Object.keys(person));
console.log(Object.values(person));
console.log(Object.entries(person));
```

## ✅ 9. Nested Object
```javascript
let student = {
    name: "Abeer",
    marks: {
        math: 90,
        science: 85
    }
};

console.log(student.marks.math);
```
Object inside object.

## ✅ 10. Array of Objects (VERY IMPORTANT)
```javascript
let users = [
    { name: "Steve", age: 18 },
    { name: "Ahmed", age: 20 },
    { name: "Abeer", age: 16 }
];

console.log(users[0].name); // Steve
```

---

[⬅️ Previous Day](../Day-05-(Arrays)/Day-05.md) | [Next Day ➜](../Day-07-(ES6-Advanced-Concepts)/Day-07.md)