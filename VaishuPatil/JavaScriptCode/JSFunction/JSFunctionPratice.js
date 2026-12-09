/*
/ Function properties 
- Function help us to write automation code and reuse a number of times
- A function can accept n number of parameters
- A function can return the value that we can store in a variable and reuse
- we can call the function from one file to another file using an import statement
- we can also call the function from one function to another function

functionn function_name (parameter) {
   code block
}

*/


// 1.Create a function and provide two parameters.

function Addition (m1, m2){

    console.log ("Addition of m1 & m2 :", m1+m2)
}

Addition (40 , 60) // This is a pass by value


//call the functions and execute the code. 
// There are two ways to provide the value to the function:
//1. Pass by value
/* Addition (40 , 60) */


//2. Pass by Reference

var x = 300
var y = 500

function addition1 (x , y){
    console.log(x+y)
}

addition1 (x, y) 

console.log ("---------------------------------------")

//function call within for loop

var P = 100
for (var Q=0; Q>=10;  Q++){
     P += 100
     console.log ("Addition of P & Q :", P+Q)
    Addition (P, Q) 
}

console.log("--------------------------------------")
// Program to get all the even numbers from an array. 
