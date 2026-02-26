// // 🔥 Practice 1
// let nums = [1,4,74,8,98];
// let sum = 0;
// for (let i = 0; i < nums.length; i++) {
//     sum = sum + nums[i];
    
// }
// console.log("Sum is:",sum)

// // 🔥 Practice 2
// let numbs = [45,67,82,25,90,34,50]
// for (let i = 0; i < numbs.length; i++) {
//     if(numbs[i] >= 50){
//         console.log(numbs[i])
//     }
    
// }

// // 🔥 Practice 3
// let names = ["Abeer", "Steve", "Tony","Thor" ];

// names.forEach((name) => {
//     console.log("Hello " + name);
// });

// // 🔥 Practice 4
// let fruits = ["Apple", "Banana", "Orange"];
// fruits.push("Mango");
// fruits.push("Grapes");

// let remove = fruits.pop();
// console.log("Removed item:", remove);
// console.log(fruits)

// // 🔥 Practice 5
// let numbers = [10,20,25,4];
// let square = numbers.map(num => num * num)
// console.log(square)

// // 🔥 Practice 6
// let ages = [12,17,28,42,30,24,20,10,14];
// let ageFilter = ages.filter(num => num >= 18)
// console.log(ageFilter);

// ⭐ Day 05 Challenge
let numbrs = [10,11,12,13,14,15,16,17,18,19,20,21,22];
let count = 0;
numbrs.forEach(function(num) {
    if(num % 2 === 0){
        console.log(num)
        count++;
    }
});
console.log("Count is",count)