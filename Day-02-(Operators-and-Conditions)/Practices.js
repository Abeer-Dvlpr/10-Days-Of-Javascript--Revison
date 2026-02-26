// 🔥 Practice 1
let num = 0;

if (num % 2 == 0 && num != 0){
    console.log(num + " is an even number");
}
else if (num % 2 != 0){
    console.log(num + " is an odd number");
}
else{
    console.log("Your Number is zero");
}

if (num > 0){
    console.log(num + " is a positive number");
}
else if (num < 0){
    console.log(num + " is a negative number");
}
else{
    console.log("Your Number is zero");
}

// 🔥 Practice 2
let age = 17;
const hasID = true;
const hasTicket = true;

if(age >= 18 && hasID && hasTicket ){
    console.log("You are login in this system");
}
else{
    console.log("Entry Denied");
}

// 🔥 Practice 3
let marks = 30;
let attendance = 60;

if (marks >= 80 && attendance>= 75){
    console.log("You got a Scholarship");
}else if (marks >= 60){
console.log("You pass")
}else if(marks >= 40){
    console.log("You need Improvement");
}else{
    console.log("Sorry you fail");
}

// 🔥 Practice 4
let weather = "rain";
let mood = "happy"

if(weather === "rain" && mood === "happy"){
    console.log("Go outside with umbrella");
}else if (weather === "sunny" && mood==="happy"){
console.log("Go for walk");
}else if (weather === "sunny"){
    console.log("Stay home and chill");
}else{
    console.log("Do homework");
}

// 🔥 Bonus practice
let username ="";
if(username !== ""){
    console.log("Welcome" + username)
}else{
    console.log("Username required");
}