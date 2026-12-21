/*
/ Function properties 
- Functions help us to write automation code and reuse a number of times. 
- Now, the next thing is, a function can accept n number of parameters. 
- A function can return the value that we can store in a variable and reuse. 
- We can call the function from one file to another file using an import statement. 
- We can call the function from one function to another function. 

function function_name(parameter) 
{
    code block
}
*/
//Craete a function and provide 2 parameters
function addition1(a1, a2){
console.log("addition:", a1+a2)

}

//call the function and execute the code
//There are 2 ways to provide value to the function
// Pass by value 
addition1(30,20)

//Pass by reference 

var P = 50
var Q = 60

addition1(P, Q)


//Also, rference value can be provided dynamically

console.log("-------------------")

var x = 100
for(var y=1; y<=10; y++){
addition1(x, y)
x += 100 //x= x+100

}


console.log("---------Arrow Function---------")
// Regular function expression

const Regular = function(f, g){

return f+g
}

console.log(Regular(2,3))

// Arrow function with a block body
//If it is a block in braces, you must write return yourself:
const add9 = (k,l)=>{  //Explicit return

    return k-l
}

console.log(add9(10,2))

//Arrow function with an implicit return

const mul =(a,b)=> a*b

console.log(mul(5,6))  //30



//If the part after => is an expression, its value is returned automatically (an implicit return). 
// If it is a block in braces, you must write return yourself:
// one parameter
const add2= (n)=>n**2   // Implicit return

console.log(add2(6))

//No Parameter

const add3= ()=>"JavaScript"

console.log(add3())




console.log("--------------The Object Litral------------------")

//Braces after => always start a block, never an object. 
// To return an object with an implicit return, wrap it in parentheses:

const obj1 = ()=>({role: "QA"})


console.log(obj1())

console.log("------------Arrow Function as Callback------------------")

// when we call function as parameter to another function, it is called callback function.
//Main function
export function callbackFunction(n, func){
 func(n)                                   //callback 

}

// Second function

function getSquare(n){                 //call gets executed
console.log(`value of ${n}`, n**2)

}


callbackFunction(5, getSquare)
//Define → Define → Call main function → Pass arguments → Execute callback → Return → Finish.

//Callback with arrow(=>) function
// arrow function is kind of fesible function like where we need we can create it,
// no need to create seperatly and use in variable

//The arrow function is used as a callback. It tells CallBackFunction() what operation to perform.
callbackFunction(10, (n)=>{

    for (var i=1; i<=10; i++){
        console.log(`value of ${n}`, n**2)
    }
})

//The arrow function is NOT used because of the loop. It is used because we want to pass a function as an argument (callback).
 //The loop is simply the task that the callback performs.
//***The difference is that the arrow function is defined directly where we pass it.
// whereas the in normal function callback, function is defined separately.


function sumofValue(n,func){

    func(n)
}

function sum(n){

    console.log("Sum of ${n} is ", n+1)
}

sumofValue(5,sum)    //Sum of ${n} is  6


sumofValue(5, ()=>{

 console.log("JavaScript is easy to learn")
})




//Write a Program to get all the even numbers froma n array



function getEven1(arry6){
 for( var val of arry6){
     if(val%2==0)
    console.log(val)
 }

}


const ArryVal = [3,6,7,8,9,10]
//var F = "Seema"

getEven1(ArryVal)


//Function with a default parameter value
//factorial of 5 (5*4*3*2*1)

function defaultVal(num = 5){
  var fact = 1 
for (var i=num; i>0; i--){
 fact = fact * i

}
console.log(`factorial of ${num} is : `, fact)
}


defaultVal()

//override the default value of a function

defaultVal(6)


//How to return value from function
//In JavaScript, return is used inside a function to send a result/value back to the 
// place where the function was called.

function multiplication(n1, n2){

return(n1*n2)
}

var a=50
var b=60

var result = multiplication(a,b)
console.log("Output is :", result)


//Write a program to get sum of values from 1 to 10

function getsum(){
var sum = 0
for(var i=1; i<=10; i++){
    sum += i // sum = sum + i
}
return(sum)
}

var output = getsum()
console.log("result is :", output)


//Write program to call function inside another function

function add(v1, v2){

    return(v1+v2)
}

function substract(v1,v2){

return(v1-v2)

}

function calculator(value1, value2, operation){

    if (operation==1){
    console.log("Addition function :", add(value1,value2))}
else if(operation==2){
    console.log("Addition function :", substract(value1,value2))
 }

}

calculator(30,20,1)
calculator(50,20,2)

//We have covered
// normal function
//function with parameter
//function with default paarameter
//function with return statement
//calling function inside another function
//** Callback function

console.log("--------------------------------------")
//** Arrow Function
//An Arrow Function is another way of writing a function in JavaScript using the => symbol (called the arrow).
//Instead of writing a function using the traditional function keyword, 
// we can write it in a shorter syntax.
// An arrow function that does not have any body or any name of the 
// function: we declare it with the arrow, 
// and we can call the arrow function anywhere, at any point in time. 

var addMsg = (param)=>{
    console.log(`Hello ${param}, good morning`) 
    //It is called String formatting with backticks
    // and + icon, it is used to insert the variable inside the string
}

addMsg("Nanda")

console.log("---------------------------")
var square = (n)=>{
    console.log("square of n:", n**2)

}

