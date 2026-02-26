// 🔥 Practice 1
function printer(name){
    console.log("Welcome, " + name);
}
printer("Abeer");

// 🔥 Practice 2
function isEven(num){
   return num % 2 === 0;
}

console.log(isEven(60));

// 🔥 Practice 3
const checker = (num1, num2) => {
    if (num1 > num2) {
        console.log(`${num1} is greater than ${num2}`)
    }else if (num1 < num2){
        console.log(`${num2} is greater than ${num1}`)
    }else{
        console.log(`${num1} and ${num2} are equal`);
    }
}
function whoLarger(num1, num2) {
    return checker(num1,num2)
}
whoLarger(60,70)

// 🔥 Practice 4
function converter(celsius) {
    return (celsius * 9/5) + 32;
}
console.log(converter(20));

// ⭐ Day 04 Challenge
function numberChecker(num) {
    if (num > 0) {
        return "Number is positive.";
    } else if (num < 0) {
        return "Number is negative.";
    } else {
        return "Number is zero.";
    }
}

console.log(numberChecker(17));

