// 🔥 Practice 1

console.log("Loading...");
setTimeout(() => {
    console.log("Data Loaded")
}, 3000);

// 🔥 Practice 2

let count = 1;
let intevalid = setInterval(() => {
    console.log(count)
    count++
    if(count > 5){
        clearInterval(intevalid);
        console.log("Done!");
    }
}, 1000);

// 🔥 Practice 3

let promiseOne = new Promise((resolve,reject)=>{
let success = true;
if(success){
    resolve("success");
}else{
    reject("Failed");
}
});
promiseOne
.then(result => console.log(result))
.catch( error => console.log(error));

// 🔥 Practice 4
let isSuccess = true;
let promise = new Promise((resolve,reject)=>{
setTimeout(()=>{

    if(isSuccess){
        resolve("success");
    }else{
        reject("Failed");
    }
},2000)
});
async function handlePromise() {
    try {
        const result = await promise;
        console.log("Resolve:",result)
    } catch (error) {
        console.log("Rejected",error)
    }
}
handlePromise();

// ⭐ Day 09 Challenge

function fakeFetchData(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            let randomNum = Math.random();
            if(randomNum < 0.7){
                resolve({ name: "Abeer", skill: "JavaScript" });
            }else{
                reject("Network Error");
            }
        },2000)
    }
)}
async function handleData(){
    try {
        const result = await fakeFetchData();
        console.log("Success:",result);
    } catch (error) {
        console.log("Error:",error);
    }
}
handleData();