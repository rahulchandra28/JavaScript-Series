// Singleton.
//Object literals :->

const mySym = Symbol("key1")

const JsUser = {
    name: "Prince",
    "full name": "Prince Pal",
    [mySym]: "mykey1",
    age: 21,
    location: "Bhimtal",
    email: "princepal@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full name"]);
// console.log(JsUser[mySym]);

JsUser.email = "Santoshpant@gmail.com"
// Object.freeze(JsUser)
// console.log(JsUser);
JsUser.email = "Shubhalithakur@gmail.com"
// console.log(JsUser);

JsUser.greeting = function() {
    console.log("Hello JS user");
    
}
JsUser.greetingTwo = function() {
    console.log("Objects in Javascript");
    
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());










