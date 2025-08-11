// console.log("Hello, World!");

// Input

// let a= prompt("Hi Mahesh Write something:");
// we use semicolon to end the statement it is not mandatory but it is a good practice because it helps to avoid errors in the code.

//Print
// console.log(a);

// Alert
// alert("Hello, " + a + "! Welcome to the JavaScript world!");

// let a=10;
// let b="Hi";
// let c=true;

// console.log(a,b,c);

// let look="good";

// if(look=="good"){
//     console.log("You look good today!");
// }
// else{
//     console.log("You don't look good today!");
// }

// num=20;
// switch(num){
//     case 10:
//         console.log("The number is 10");
//         break;
//     case 20:
//         console.log("The number is 20");
//         break;
//     case 30:
//         console.log("The number is 30");
//         break;
//     default:
//         console.log("The number is not 10, 20, or 30");
//         break;
// }

// let first="Mahesh";
// let last="Das";
// let fullName=first+" "+last;
// console.log(fullName);

// function greet(){
//     console.log("Hello, World!");
// }
// greet();

// function add(a,b){
//     return a + b;
// }
// console.log(add(5, 10)); // Outputs: 15

// const multiply = (a,b) => a* b ;

// console.log(multiply(5, 10)); // Outputs: 50

// Functions can be assigned to variables, passed as arguments, and returned from other functions.
// const fun= function(a,b){
//     console.log(a + b);
// }

// you can pass functions to arrays, objects, and other functions.
// let abc=[1,'Hello',true,fun];
// console.log(abc);

// let arr= new Array(1,"Hello",true,fun);
// console.log(arr[3]()); // Outputs: undefined, since the function does not return anything

// OBJECTS
let Employee={
    name:"Mahesh",
    age:21,
    sex:"Male",
    address:{
        city:"Puri",
        state:"Odisha",
        country:"India"
    },
    //Methods are functions that are properties of an object
    say:function(){
        console.log("Hello, " + this.name + "!");
    }

}

// There are two ways to access objects
// 1. Dot notation
// console.log(Employee.name); // Outputs: Mahesh
// console.log(Employee.address.state)
// console.log(Employee.say());// Outputs: Hello, Mahesh! and also returns undefined since the function does not return anything

// every key in an object is a string, so you can also use bracket notation to access the properties of an object.

// 2. Bracket notation
// console.log(Employee['age']); // Outputs: 21
// console.log(Employee['address']['city']); // Outputs: Puri
// console.log(Employee['say']()); // Outputs: Hello, Mahesh! and also returns undefined since the function does not return anything

// Looping through an object
// for(let key in Employee){
//     console.log(key+": "+Employee[key]);
// }

// Looping through an array
// let arr=[1,2,3,4,5];
// for(let key of arr){
//     console.log(key);
// }

// MAP, FILTER, REDUCE

let arr= new Array(1,2,3,4,5,6,7,8,9,10);
console.log(arr); // Outputs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let newarr= arr.map((value) => {
//     return value * 2;
// });
// console.log(newarr); // Outputs: [2, 4, 6,]

// let filteredarr= arr.filter((value)=>{
//     return value % 2 == 0;
// });
// console.log(filteredarr); // Outputs: [2, 4, 6, 8, 10]

// let reducedarr=arr.reduce((prev,curr)=>{
    // console.log(prev,curr);//it takes the 0th index as the previous value and the 1st index as the current value
//     return prev+curr
// });

// console.log(reducedarr); // Outputs: 55, which is the sum of all the elements in the array

// here greet is a higher-order function that takes another function as an argument. which is say in this case. is a callback function.
// let greet=function (say){
//     say();
// }
// function say(){
//     console.log("Hello, World!");
// }
// greet(say); // Outputs: Hello, World!


// function fun1(){
//     function sayHi(){
//         console.log("Hi, Mahesh!");
//         // The function sayHi does not return anything, so it implicitly returns undefined
//     }

//     return sayHi; // Returning the function sayHi
//     // return sayHi();// returns undefined since the function does not return anything
// }

// let ans= fun1(); // ans is now a reference to the function sayHi
// console.log(ans); // Outputs: [Function: sayHi]
// console.log(ans()); // Outputs: Hi, Mahesh! - calling the function sayHi through the reference ans and it returns undefined since the function does not return anything

// console.log("Need to go to college now");

// console.log("Attend your classes and learn JavaScript!");

// let time=5000//5 seconds
// setTimeout(function assignment(){
//     console.log("I have to Complete assignments on time!");
//     console.log("2 hours later");
// },5000); // Calls the assignment function after 5 seconds (5000 milliseconds)
// console.log("I have a Date");

//In the above case we can notice that the assignment function is called after 5 seconds, but the console.log("I have a Date") is executed immediately after the setTimeout function call. This is because setTimeout is asynchronous and does not block the execution of the code that follows it.
// This is an example of a callback function in JavaScript.

// using arrow function syntax
// console.log(1);
// console.log(2);

// setTimeout(() => {
//     console.log(3);
// },0);
// setTimeout(() => {
//     console.log(4);
// },2000);
// console.log(5);

// In the above code, the console.log(3) will be executed after the console.log(1), console.log(2), and console.log(5) because the setTimeout function is asynchronous and does not block the execution of the code that follows it. The console.log(4) will be executed after 2 seconds.

// iska matlb hai ki setTimeout function ke andar jo bhi code hai wo asynchronous hai aur wo event loop ke through execute hota hai. Isliye, setTimeout function ke andar jo bhi code hai wo uske time delay ke according execute hota hai, lekin uske baad jo bhi code hai wo immediately execute hota hai.


// SET INTERVAL
// setInterval is used to execute a function repeatedly at a specified interval of time.
// let count=0;
// let k=setInterval(()=>{
//     console.log(count++)
//     if(count === 5) {
//         console.log("Stopping the interval after 5 counts.");
//         clearInterval(k); // Stops the interval after 5 counts
//     }
// },1000); // Executes the function every 1000 milliseconds (1 second)
// its use case is to perform a task repeatedly at a specified interval, such as updating a timer, fetching data from an API, or animating elements on a webpage.
// clearInterval is used to stop the execution of the function that was set to run at a specified interval using setInterval. It takes the interval ID returned by setInterval as an argument and stops the execution of the function associated with that ID.



// promises
// A promise is an object that represents the eventual completion (or failure) of an asynchronous operation
// and its resulting value. It allows you to write asynchronous code in a more manageable way, avoiding callback hell.
// A promise can be in one of three states:
// 1. Pending: The initial state, neither fulfilled nor rejected.
// 2. Fulfilled: The operation completed successfully, and the promise has a resulting value.
// 3. Rejected: The operation failed, and the promise has a reason for the failure (an error).

// Now a days promisesb are not used much because of the introduction of async/await syntax, which makes it easier to work with asynchronous code.

// what is a callback hell?
// Callback hell is a situation in which you have multiple nested callbacks, making the code difficult to read and maintain.
// It occurs when you have multiple asynchronous operations that depend on each other, leading to deeply nested
// callbacks. This can make the code hard to follow and debug, as well as increase the chances of errors.
// let work= new Promise((resolve,reject)=>{
//     {
//         // getting data from database
//         // setTimeout(()=>{
//         //         resolve({"name":"Mahesh"})
//         // },5000);
//         // resolve({name:"Mahesh"}); // Simulating successful data retrieval
//         reject({error: "Unable to retrieve data"}); // Simulating an error
//         // if i call an API and it takes time to respond, then i can use resolve to return the data when the API responds successfully.
        
//     }
// });
// console.log(work); // Outputs: Promise { <pending> }

// function myPromise(paise){
//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{
//                 if(paise>1000){
//             resolve("bhai ye le tere paise");
//         }
//         else{
//             reject("bhai f your money");
//         }
//         },3000)
//     });
// }
// let money=myPromise(500);
// console.log(money); // Outputs: Promise { <pending> }

// what if i have to fetch a user from data base and also do some orations after that? then i can use then and catch methods to handle the resolved and rejected states of the promise.

// money.then((data)=>{
//     console.log(data); // Outputs: bhai ye le tere paise

//     // below is an example here we can add more operations after the promise is resolved
//     console.log("Thanks bhai");
// })
// .catch((error)=>{
//     console.log(error); // Outputs: bhai f your money
//     console.log("Bhai please paise waapas kar de");
// })
// in the above code, the then method is called when the promise is resolved, and the catch method is called when the promise is rejected. This allows you to handle the success and failure cases separately, making the code more readable and maintainable.

// this keyword in arrow functions
// In arrow functions, the this keyword does not refer to the object that the function is called on, but instead refers to the lexical scope in which the function was defined. This means that the value of this in an arrow function is determined by the surrounding code, not by how the function is called.
// This can lead to unexpected behavior if you are used to the traditional function syntax, where this refers to the object that the function is called on.
// For example, in the following code, the this keyword in the arrow function refers to the
// global object (or undefined in strict mode), not the object that the function is called on:
// const obj = {
//     name: "Mahesh",
//     greet: () => {
//         console.log("Hello, " + this.name + "!"); // this refers to the
//         // global object, not the obj object
//     }
// };
// obj.greet(); // Outputs: Hello, undefined!
// In contrast, if you use a traditional function syntax, the this keyword refers to the object that the function is called on:



// Async and Await

// function doSomething(){
//     console.log("Hello")
// }
// console.log(doSomething()) //Outputs hello and  return undefined

// async function doSomethingSpecial(){
//     // Api Calling
//     //  DB Queries
//     console.log("Hello")
// }
// let a= doSomethingSpecial(); // Calling the async function
// //Outputs hello and returns a Promise { <pending> } because the function is declared as async, which means it will always return a promise. and undefined is returned because the function does not return anything explicitly.

// a.then(()=>{
//     console.log("This is a special function");
// })

//API Fetching

const url="https://dog.ceo/api/breeds/image/random";

// let ans= fetch(url);

// console.log(ans)// Outputs: Promise { <pending> } because fetch returns a promise that resolves to the response of the request.
// ans.then((data)=>{
//     console.log("Response received");
//     // console.log(data); // Outputs: Response object containing the response of the request
//     return data.json(); // Returns a promise that resolves to the JSON data of the response
// })
// .then((data2)=>{
//     console.log(data2); // Outputs: JSON data of the response, which contains the random dog image URL
//     console.log(data2.message); // Outputs: The URL of the random dog image
// })

// we use .then on promises but there is another method

const fun=async (url) => {
    let ans= await fetch(url);
    console.log(ans); // Outputs: Response object containing the response of the request
    let data= await ans.json(); // Returns a promise that resolves to the JSON data of the response
    console.log(data); // Outputs: JSON data of the response, which contains the random dog image URL
    console.log(data.message); // Outputs: The URL of the random dog image
}
fun(url);

console.log("This is a message after the async function call"); // Outputs: This is a message after the async function call