var a = 10
// var : keyword
// a : variable name
// 10 : data to be assigned to the variable

//There are thee types of variables in JavaScript : 'var' , 'let' and 'const'

//##################################################################################//

//var variable declaration and their properties

/*
- var a variable is accessible across the file abd outside of the file as well
- var it can reassign and redeclare
- var has function have scope
*/

//declare a P variable and assign 100 as a value

var p = 100
console.log ("value of p :", p)

//Re-Assign a value to the 'P' variable

p = 200
console.log ("value of p after re-assign :", p)

//Re-declaration of p variable

var p = 500
console.log ("value of p after re-declare :", p)

console.log("#######################################")

//#################################################################################

//let variable and const variable

/* 
#let

- let variable can be reassigned
- Cannot redeclare or reassigned
- let variable has block scope 

#Const
- Const cannot be redeclared or reassigned
- Const has block scope
- And we have to initialize the value whenever we declare a const variable
*/ 

// Declare variables
// var and let can be redeclared without initialization

var a
let b

// const has to be initialized whenever we declare it

const c = 40

console.log ("value of a :", a) //undefined
console.log ("value of b :", b) //undefined
console.log ("value of c :", c) //40    

console.log("#######################################")

// Redeclaration and reassignment
// var can be redeclared and Reassigned

var P1 = 60 //declaration
P1 = 70 // Re-assigned
var P1 = 100 // Re-declared

console.log ("value of p1 delaration :", P1)
console.log ("value of p1 re-assigned :", P1)
console.log ("Value of P1 after re-assigned :", P1)

console.log("#######################################")

// let only can be reassigned , not declared
let x1 = 500 //declaration
x1 = 600 // re-assigned
//let x1 = 700 // re-declaration is not allowed for let variable

console.log ("value of x1 delaration :", x1)
console.log ("value of x1 re-assigned :", x1)



console.log("#######################################")


// const cannot be redeclare and reassigned
const y1 = 900 //declaration
// y1 = 1000 // re-assigned not allow
// const y1 = 1111111 // re-declaration not allow

console.log ("value of y1 :", y1)


console.log("#######################################")

//Scope of Variables

if (true) {
  
    var j = 100
    let k = 200
    const l = 300

    console.log ("var value of j :", j)
    console.log ("let value of k :", k)
    console.log ("const value of l :", l)

}

//let and const are block scope, so they are not accessible outside of the block.

   console.log ("var value of j :", j) // j is accessible outside of the block
   // console.log ("let value of k :", k) // k is not defined
  //  console.log ("const value of l :", l) // l is not defined


  console.log (###############################################)



  // Rules to delare a variable name

  //1. Varaible name cannot Start with number 
        /* 123_Var = 400 : invalid */ 
           var v123 = 400 //valid

  //2. Variable name cannot contain a space in the name
   /* user name = 'rahul' // invalid */
    var first_name = 'rahul' // valid

  //3. variable name cannot contain special characters except $ and _
   /* var @name = 'mohit' // invalid 
       var last&name = 'gupta' // invalid
   */
   var email_address = 'abc@gmail.com'
   var $username = 'mohit' 


  //4. Variable names are case sensitive
     var Name = "Rohit"
     var NAME = "Virat"
     var nAME = "Raghav"
     var name1 = "ravi"
     var _name = "Rahil"

     console.log (Name, NAME, nAME, name1, _name)


  //5. There is not specific length of a variable name. You can define any long name.

  var we_Are_learning_programming = "Javascript"

  //6. We can follow camel case to define any variable name.

  var userName = "john123"
  var emailAddress = "abc@gamil.com"