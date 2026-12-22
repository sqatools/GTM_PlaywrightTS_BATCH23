var a = 10
// var : keyword
// a : variable name
// 10: data to be assigned to the variable
// Three types of variables: var, let and const

//#############################################
// var variable declarations and their properties
/*
- var variable is accessible across the file and outside of the file as well.
- var it can reassign and redclare.
- var has function scope.
*/

// declare variable P and assign 100 as a value.
var p = 100
console.log("value of p : ", p)

// Reassign a value to variable p.
p = 200
console.log("value of p : ", p)

// Re-declaration of variable p
var p = 500
console.log("value of p : ", p)

console.log("#################################")
// let variable andconst variable
/*
- let variable can be reassigned.
- Cannot redeclare 'let' variable.
- Let variable has block scope.

# const
- const cannot be redeclared orreassigned.
- const has block scope.
- we have to initialize the value whenever we declare a const variable.
*/

// declare variables
// 'var' and 'let' canbedeclared without initialization.
var a1
let b
// 'const' has to be initialized whenever we declare it.
const c = 40
console.log("value of a1 : ", a1) // undefined
console.log("value of b : ", b) // undefined
console.log("value of c : ", c) // 40

// Redeclaration and reassignment
// var can be redeclared andreassigned.
var p1 = 60
p1 = 60 // reassigned
var p1 = 120 // redeclared

// let can only be reassigned andnot redeclared
let x1 = 500
x1 = 600 // reassignment is allowed
//let x1 = 700 // redeclaration is not allowed for let variable.

// const cannot be redeclared or reassigned
const y1 = 900
//y1 = 1000 // const cannot be reassiged
//const y1 = 1100 // const cannot be redeclared
console.log("value of y1 : ", y1)

console.log("#################################")
//variable scope
if (true) {
    var j = 100
    let k = 200
    const l = 300
    console.log("value of j : ", j)
    console.log("value of k : ", k)
    console.log("value of l : ", l)
}
// const and let variables are not accessible outside of the scope.
console.log("value of j : ", j)
//console.log("value of k : ", k)
//console.log("value of l : ", l)


console.log("#################################")
// Rules to declare a variable name.
// 1. Variable name cannot start with a number.
//var 123_var = 400 : invalid
var v1234 = 500 // valid
// 2. Variable name cannt contain a space in the name.
// var user name = 'rahul' // invalid
// 3. Variable name cannot contain special characters except _ and $
var email_address = 'milin@example.com'
var $username = 'user123'
//var last&name = 'patel' // invalid
// 4. Variable names are case-sensitive.
var Name = "Milin"
var NAME = "Virat"
var NAme = "Raghav"
console.log(Name, NAME, NAme)
// 5. There is no specific length of a variable name. You can define any long name.
// 6. We can follow camel case to define any variable name.
var userName = "john123"


