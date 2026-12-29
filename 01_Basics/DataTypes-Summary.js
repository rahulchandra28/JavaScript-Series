// Premitive Data Types :-
//  7 Types :- String, Number, Boolean, Null, Undefined, Symbol.
const score= 100
const scoreValue = 100.3
const isLoggedIn = false

const outSideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId= Symbol('123')

console.log( id == anotherId)

const bigNumber = 3456543576654356754n

//Reference (Non Primitive).
// :- Array, Objects, Functions.
// Return Type :- Object.




let myObj = {
    name: "Prince",
    age: 21,

}
const myFunction = function(){
    console.log("Hello World !");

    
}

// -> -> -> -> ->Memory <- <- <- <- <-
// Stack ( Primitive ), Heap ( Non-Primitive ).
let a = "Princepal@gmail.com"

let anotherName = a
anotherName = "Rahulchandra263601gmail.com"

console.log(a);
console.log(anotherName);

let user = {
    email : "user@google.com",
    upi : "user@ybl"
}

let userTwo = user

userTwo.email = "Princepal@gmail.com"

console.log(user.email);
console.log(userTwo.email);






