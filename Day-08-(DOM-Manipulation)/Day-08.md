# ⭐ Day 08 — DOM Manipulation
Welcome to your Day 08 JS DOM Journey. Today we cover everything about interacting with HTML using JS.
## ✅ 1. Selecting Elements

### ⭐ By ID
```javascript
let title = document.getElementById("title");
console.log(title);
```
Selects a single element with the given ID.

### ⭐ By Class
```javascript
let boxes = document.getElementsByClassName("box");
console.log(boxes); // HTMLCollection
```
Selects all elements with the specified class.

### ⭐ By Tag Name
```javascript
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs); // HTMLCollection
```
Selects all elements of the given tag.

### ⭐ Query Selector (first match)
```javascript
let firstBox = document.querySelector(".box");
console.log(firstBox);
```
Selects the first element that matches the CSS selector.

### ⭐ Query Selector All (all matches)
```javascript
let allBoxes = document.querySelectorAll(".box");
console.log(allBoxes); // NodeList
```
Selects all elements that match the CSS selector.

## ✅ 2. Content & Attributes

### ⭐ Text Content
```javascript
title.textContent = "DOM is Awesome!";
```
Changes only the text inside the element.

### ⭐ Inner HTML
```javascript
title.innerHTML = "<strong>Bold Title</strong>";
```
Changes the text and HTML content inside the element.

### ⭐ Attributes
```javascript
let link = document.querySelector("a");
link.href = "https://www.google.com";
link.target = "_blank";
```
Updates or adds attributes like href, src, target, etc.

### ⭐ Dataset (Custom Data)
```javascript
let box = document.querySelector(".box");
box.dataset.info = "My custom info";
console.log(box.dataset.info);
```
Stores and reads custom data attributes from an element.

## ✅ 3. Styling Elements

### ⭐ Inline Styles
```javascript
title.style.color = "red";
title.style.fontSize = "30px";
title.style.backgroundColor = "#eee";
```
Changes the element’s CSS directly via JavaScript.

### ⭐ Class List Methods
```javascript
box.classList.add("active");
box.classList.remove("active");
box.classList.toggle("highlight");
console.log(box.classList.contains("highlight"));
```
Adds, removes, toggles, or checks a CSS class on an element.

## ✅ 4. Creating & Removing Elements

### ⭐ Create & Append
```javascript
let newDiv = document.createElement("div");
newDiv.textContent = "I am new!";
document.body.appendChild(newDiv);
```
Creates a new element in memory and adds it to the DOM.

### ⭐ Remove Element
```javascript
newDiv.remove();
```
Removes an element from the DOM.

### ⭐ Insert Before
```javascript
let p = document.createElement("p");
p.textContent = "Inserted paragraph";
document.body.insertBefore(p, title);
```
Inserts a new element before another existing element.

## ✅ 5. Traversing Elements
```javascript
let parent = document.querySelector(".container");
console.log(parent.children);
console.log(parent.firstElementChild);
console.log(parent.lastElementChild);
console.log(parent.parentElement);
console.log(parent.nextElementSibling);
console.log(parent.previousElementSibling);
```
Navigates through child, parent, and sibling elements in the DOM.

## ✅ 6. Events

### ⭐ Click Event
```javascript
let btn = document.getElementById("btn");
btn.addEventListener("click", function() {
    alert("Button Clicked!");
});
```
Runs a function when the element is clicked.

### ⭐ Mouseover / Mouseout
```javascript
btn.addEventListener("mouseover", () => { btn.style.backgroundColor = "yellow"; });
btn.addEventListener("mouseout", () => { btn.style.backgroundColor = "white"; });
```
Changes the element style when hovering over or leaving it.

## ✅ 7. Forms & Input Handling
```javascript
let form = document.getElementById("myForm");
let input = document.getElementById("nameInput");

form.addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Submitted Name:", input.value);
    input.value = "";
});
```
Captures form submission, prevents page reload, and reads input value.

---

[⬅️ Previous Day](../Day-07-(ES6-Advanced-Concepts)/Day-07.md) | [Next Day ➜](../Day-09-(Asynchronous-JavaScript)/Day-09.md)
