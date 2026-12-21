//console.log("Hello World")
var a = 100;  //declare a variable `a` and assign 100 as a value
    a = 200;  // Re-assigning a new value to the variable `a`
var a = 300;  // Re-declaring the variable `a` and assigning a new value to it.    

console.log("Value of a :", a)  // Output: Value of a : 300;

/*
- var a variable is accessible across the file and outside of the file as well.
- var it can reassign and redeclare. 
- var has function have scope.
*/


// `let` variable and `const` variable 
/*
- So, a let variable can be reassigned. 
- Cannot redeclare `let` variable. 
- Let variable has block scope. 

# const
- `const` cannot be redeclared or reassigned. 
- `const` has block scope. 
- And we have to initialize the value whenever we declare a `const` variable. 
*/

// declare variables
// `var` and `let` can be declared without initialization.

var p1    // declare a variable `p1` without initialization
let q1  // declare a variable `q1` without initialization
const r1 = 400 // declare a variable `r1` and initialize with value 400

console.log("value of p1 :", p1) //undefined")
console.log("value of q1 :", q1) //undefined")
console.log("value of r1 :", r1) //400")


//let variable can be reassigned but cannot be redeclare

let b2 = 600
    b2 = 500 // re-assignment is allowed

//let b2 = 700 // re-declaration is not allowed for let variable 

console.log("value of b2 :", b2) // Output: value of b2 : 500")


//const variable cannot be redeclared and reassigned.

const d1 = 900 // declaration and initialization
 // d1 = 1400 // re-assignment is not allowed for const variable
//const d1 = 1500 // re-declaration is also not allowed for const variable

console.log("value of d1 :", d1) // Output: value of d1 : 900")


//Variable Scope 

if(true){

var c1 = 1000
let e1 = 2000
const f1 = 3000

console.log("value of c1 :", c1)
console.log("value of e1 :", e1)
console.log("value of f1 :", f1)
}

console.log("value of c1 outside block :", c1) // var variable is accessible outside the block
//console.log("value of e1 outside block :", e1) // ReferenceError: e1 is not defined
//console.log("value of f1 outside block :", f1)  // ReferenceError: f1 is not defined

//'Const' and 'let' variables are not accessible outside the block, but 'var'
//  variable is accessible outside the block.

//Rules for variable declaration and initialization

//var 1a = 100 // variable name cannot start with a number
var a1 = 200 // variable name can start with a letter or underscore
var _b = 300 // variable name can start with an underscore
var $c = 400 // variable name can start with a dollar sign
var Sc$ = 500 // variable name can start with a dollar sign
console.log("value of Sc$ :", Sc$)
var a_b = 600 // variable name can contain letters, numbers, underscores, and dollar signs only.
//  It cannot contain spaces or special characters.
var a_b = 700 // variable name cannot contain spaces
var aB = 800 // variable names are case-sensitive. For example, 
// 'myVariable' and 'myvariable' are two different variables.
var camelCase = 900 // variable names can be written in camelCase