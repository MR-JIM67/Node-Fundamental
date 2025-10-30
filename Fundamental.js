//Impotant Javasciript Fundamentals
//Variables
//funtions
//Object and Arrays
//Conditional
//Loops
//Callback/ Promise
//Modules
//HTTP Basic

// Basic Javascript(varible declaration).
const name = "Michael"
let age = 25
 let fullName = (`he is ${name} by name and ${age} years old`)

console.log(name);
console.log(age);
console.log(fullName);

//Basic functions 
function greet(){
    console.log('Hello TechCrush')

}
greet()

// Basic DataType
//String ('name') Array, Object,Number, Boolean
const user = {name: 'john', age: 20 };

//Assesing Object
console.log(user.name)

//Objesct uses curlying bracket
const  colors = ["red","Blue","green"]; //Array uses block bravket

//Assesing Array
console.log(colors[1])

console.log(user)
console.log(colors)

//Basic Control Flow(If Else stament)
var myAge = 20;

if (myAge > 18) {

    console.log("Adult");

} else {

    console.log("Minor");
}

// Basic control Stament (loop , for , while)
for (let i = 0; i > 10; i++) {

    console.log(i);
}

// Basic Functions and Arrow funtion
function add (a , b){

    return a + b ;
}

console.log(add(20 , 50));

// Arrow Function
const multiply = ( a , b) => {

    return a * b ;
}

console.log(multiply(10 ,10));

//Callbacks , Promise and Async/Await
//Callbacks 

setTimeout(() => {
    console.log("hello world in 2 seconds")
}, 2000);

setTimeout(() => {
    console.log("hello world in a seconds")
}, 1000);

// Promise
const Promis = new Promise((resolve) => 
resolve("Done")
);

Promis. then((result) => 
console.log(result)
);

//Async/Await

async function greet() {

  const message = await Promise.resolve("hello Async");

  console.log(message)

}

// list of student calculate there scores
//calculate there averge score
// determain if each students pass or fail
const studentName = ('ola', 'didi', 'dada');
let scores = [50, 60 ,80] ;
console.log(studentName)
let totalScores = (50 + 60 +80);
console.log(totalScores);

let averge = (totalScores/3)
console.log(averge);


var studentScores =50;

if (studentScores < 50) {
    console.log ('fail');

}
else  {
    console.log('pass');
}



