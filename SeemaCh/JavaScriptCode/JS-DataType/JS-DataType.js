//There are 2 types of data types in JavaScript


/* 1. Primitive data types: Primitive data types are those data types whcih can be stored 
// in a single variable. They are immutable and are passed by value.

// There are two types of data types. 
//1. Primitive : 
// primitive data types are those data types which can hold only a single 
// value at a time and are immutable in nature. 
/*
1. Number
2. String
3. Boolean
4. Undefined
5. Null
6. BigInt

*/
console.log("------------------")
//1. Number : when we want to store any whole number or pointer (negative or positive value), then we'll use number data. 
// So, the specific range of the Number data type: max range is (2^53 - 1). 
// Negative range is -(2^53 - 1). 
var a = 10
var b = 4.5
var c = 6786876876
var d = -5060


// 2. String : when we want to store a value in a single quote, double quote, or empty string, then it is called a string data type. 
 
let s1 = ""
let s2 = "H"
let s3 = 'we Are learning JavaScript &^&676872634 1333'
let s4 = "We are learning JavaScript, \n and it's easy to learn."

console.log("s1 :", s1, ":", typeof s1)
console.log("s2 :", s2, ":", typeof s2)
console.log("s3 :", s3, ":", typeof s3)
console.log("s4 :", s4,  ":",typeof s4)

//String follows index. 

var s5 = "Hello"

//  0  1  2  3  4
//  H  e  l  l  o
console.log("value at index 2 :", s5[2]) // l
console.log("value at index 0 :", s5[0]) // H


console.log("-----------------")
// 3. Boolean : Boolean is the data type that has only two values: true and false. Generally, Boolean is the output of any condition. 
var A1 = true
var B1 = false
console.log("A1 :", A1, typeof A1) // true boolean
console.log("B1 :", B1, typeof B1) // false boolean
var P1 = 300
var Q1 = 400
var R1 = 300
console.log(P1 == Q1, P1 == R1) // false true
console.log(Q1 == R1) // false

console.log("-----------------")
// 4. Undefined : `undefined`: Whenever we declare any variable and don't assign a value, the default value is `undefined`. 
var K1 
var Y1 
console.log("value of K1 :", K1) // value of K1 : undefined
console.log("value of Y1:", Y1) // value of Y1: undefined
console.log("type of K1 :", typeof K1) // type of K1 : undefined

console.log("--------------------")
// 5. Null : when we want to keep it an empty value intentionally.
var M1 = null
console.log("value of M1 :", M1) // value of M1 : null
console.log("type of M1 :", typeof M1) // type of M1 : object


console.log("--------------------")
// 6. BigInt : number, which is greater than the Number data type, right? A value more than 2^53 is considered a BigInt. 
var bign = 68768767868768768766876786n
console.log(bign, ":", typeof bign)
// 68768767868768768766876786n : bigint


// 2. Non-Primitive data types

/* 
Non-Primitive data types are those data types which can be stored in multiple variables.
They are mutable and are passed by reference.
*/

//Below are the non-primitive data types in JavaScript:
 
/*
1. Object data type
*/
/*
1. A object can store values in key value pair.
2. An object can contain only unique keys. dublicate keys are not allowed in an object.
3. Objct does not follow indexing.
4. Object can store duplicate values.
*/

var UserCredentials = {
UserName : "Seema",
Email : "Seemac9322@gmail.com",
Mobile : 9850084686,
Address: "Bangalore" }


console.log(UserCredentials) //Data from object using keys
console.log(UserCredentials.UserName)
console.log(UserCredentials["Email"])

//Add new key in data object
UserCredentials.city = "Karnataka"
console.log(UserCredentials.city)

//what is key in object? Key is a unique identifier for a value in an object. 
// It is used to access the value associated with it. In the above example, "UserName", "Email", "Mobile", and "Address" 
// are keys in the UserCredentials object.


//2. Array data type
/*
 - Array is a mutable data type. It can be modified at any point in time. 
 - Array can contain any type of value. 
 - Array follows positive or negative indexing, like string. 
 - Array stores values in square brackets. 
 */

 var arr1 = [6,7,"Welcom",[1,2,3],true,{b:25},null,undefined,6]
//         0 1 2       3        4     5      6       7        8
//        -9 -8 -7     -6       -5    -4     -3      -2       -1

console.log(arr1[2]) // Welcom
console.log(arr1[3]) // [ 1, 2, 3 ]
console.log(arr1[3][1], arr1[4]) // 2 true  

var arr2 =[3,4,5]
arr2.push(200) // push() method is used to add an element at the end of the array.
console.log(arr2) // [ 3, 4, 5, 200 ]

//3. Set data type

// 3. Set data type. :
//  A set is one of the data types that store only unique values. 
// No duplicate values are allowed. It does not follow indexing. 
// It does not store values in key-value format, but only maintains the unique data. 

var arr3 = [4, 5, 4, 6, 5, 6, 7, 8, 4]
var set1 = new Set(arr3) // Set is a built-in object that allows you to store unique values of any type, whether primitive values or object references.
console.log(set1) // { 4, 5, 6, 7, 8 }


//4. Function data type

//A function is a block of code that we write in a function, You can call any number of times. 

function greeting(){

    console.log("Hello, Welcone to the javascript learning journey")
}

greeting()
greeting() // Hello, Welcone to the javascript learning journey

function addition(a,b){

console.log("Addition of a and b is :", a+b)
}

addition(20,30) // Addition of a and b is : 50
addition(50,60) // Addition of a and b is : 110