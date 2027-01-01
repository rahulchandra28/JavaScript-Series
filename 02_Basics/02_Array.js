const students_1 = ["Rahul", "Prince"]
const students_2 = ["Santosh", "Shubhali"]

// students_1.push(students_2)
// console.log(students_1);
// console.log(students_1[2][1]);




// const students = students_1.concat(students_2)
// console.log(students);
// const newStudents = [...students_1, ...students_2]
// console.log(newStudents);


const another_Array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_Array = another_Array.flat(Infinity)
console.log(real_another_Array);

console.log(Array.isArray("Prince"));
console.log(Array.from("Prince"));
console.log(Array.from({name : "Prince"}));

let number_1 = 100
let number_2 = 200
let number_3 = 300
console.log(Array.of(number_1, number_2, number_3));












