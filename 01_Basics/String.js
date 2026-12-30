const name = "Rahul"
const repoCount = 10
console.log(`Hello my name is ${name} and my repoCount is ${repoCount}`);

const a = new String('princesp')

console.log(a[0]);
console.log(a.__proto__);

console.log(a.length);
console.log(a.toUpperCase);
console.log(a.charAt(2));
console.log(a.indexOf('i'));

const newString = a.substring(0,4)
console.log(newString);

const newStringOne = "   prince   "
console.log(newStringOne);
console.log(newStringOne.trim());

const anotherString = a.slice(-4, 0)
console.log(anotherString);


const url = "https://prince.com/prince%20pal"

console.log(url.replace('%20','-'));
console.log(url.includes('prince'));
console.log(a.split('-'));

























