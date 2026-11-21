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

console.log("--------------------")
// 5. Null : when we want to keep it an empty value intentionally.
var M1 = null
console.log("value of M1 :", M1) // value of M1 : null

console.log("--------------------")
// 6. BigInt : number, which is greater than the Number data type, right? A value more than 2^53 is considered a BigInt. 
var bign = 68768767868768768766876786n
console.log(bign, ":", typeof bign)
// 68768767868768768766876786n : bigint



//2. Non-primitive: primitive data types are those data types which can handle 
// multiple values at a time, and they are mutable in nature. 

<<<<<<< HEAD
/*
1. Array data type 
2. Then object datatype 
3. Set data type. 
4. Function data type 

*/
=======

console.log("____________________________________")
//1. Array data type : 
 /*
 - Array is a mutable data type. It can be modified at any point in time. 
 - Array can contain any type of value. 
 - Array follows positive or negative indexing, like string. 
 - Array stores values in square brackets. 
 */
//          0  1   2       3           4    5         6      7         8
var arr1 = [6, 8, 'Hello', [7, 8, 2], true, {a: 123}, null, undefined, 8]
//         -9 -8   -7      -6          -5   -4        -3     -2        -1

console.log(arr1[2]) // Hello
console.log(arr1[3]) // [ 7, 8, 2 ]
console.log(arr1[3][1], arr1[4]) // 8 true

var arr2 = [5, 6, 7]
arr2.push(100)
console.log(arr2) // [ 5, 6, 7, 100 ]


console.log("------------------------------------")
// 2. Then object datatype 
/*
- An object can store values in key-value pairs. 
- An object can contain only unique keys. Duplicate keys are not allowed. 
- Object does not follow indexing. 
- Object can store duplicate values. 
*/

var UserDetails = {
    UserName : "Ravi",
    Email : "ravi@gmail.com",
    Phone: 87998798798,
    Address: "Pune, Viman Nagar"
}

console.log(UserDetails)
// Data from object using key 
console.log(UserDetails["UserName"]) // Ravi
console.log(UserDetails.Email, UserDetails.Phone) // ravi@gmail.com

// add new key data object
UserDetails.city = "Pune"
console.log(UserDetails)

console.log("----------------- Set data type -----------")
// 3. Set data type. :
//  A set is one of the data types that store only unique values. 
// No duplicate values are allowed. It does not follow indexing. 
// It does not store values in key-value format, but only maintains the unique data. 

var arr3 = [4, 5, 6, 5, 6, 5, 6, 7, 8, 4]
var set1 = new Set(arr3)
console.log(set1) // { 4, 5, 6, 7, 8 }

// 4. Function data type  : A function is a block of code that we write in a function, You can call any number of times. 
function greeting() {
    console.log("Hello Welcome to JavaScript Learning")
}

greeting()
greeting()
greeting()

function addition(n1, n2) {
    console.log("Addition :", n1+n2)
}

addition(30, 40)
addition(60, 70)
// Addition : 70
// Addition : 130
>>>>>>> f79248f16432fd08fde328ae27b36d9c3cb7f554
