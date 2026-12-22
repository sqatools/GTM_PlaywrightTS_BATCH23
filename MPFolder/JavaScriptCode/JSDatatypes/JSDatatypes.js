// There are two types of datatypes.
// 1. Premitive:
// premitive data types are those datatypes which can hold only a single value at a timeand are immutable in nature.
console.log("##########################")
// 1. Number: where we want to store any whole number or pointer (negative or positive).
// Specific rage of the Nymber data type: max range is (2^53 - 1).
// Negative rage is -(2^53 - 1).
var a = 10
var b = 4.5
var c = 667867867868
var d = -5060

// 2. String: value stored in single quote, double quote or empty string.
let s1 = ""
let s2 = "H"
let s3 = 'We are learning JavaScript'
let s4 = "We are learning JavaScript, \n and it's easy to learn."
console.log("s1 : ", s1, " : ", typeof s1)
console.log("s2 : ", s2, " : ", typeof s2)
console.log("s3 : ", s3, " : ", typeof s3)
console.log("s4 : ", s4, " : ", typeof s4)

// String follow index.
var s5 = "Hello"
// index starts from 0(zero)
// 0 1 2 3 4
// H e l l o
console.log("Value at index 2 : ", s5[2]) // l
console.log("Value at index 0 : ", s5[0]) // H

console.log("------------------")
// 3. Boolean : has only teo values; true and false.
var A1 = true
var B1 = false
console.log("A1 : ", A1, " : ", typeof A1)
console.log("B1 : ", B1, " : ", typeof B1)
var P1 = 300
var Q1 = 400
var R1 = 300
console.log(P1 == Q1, " , " , P1 == R1)
console.log(Q1 == R1)

console.log("------------------")
// 4. Undefined
var K1
var Y1
console.log("Value of K1 : ", K1)
console.log("Value of Y1 : ", Y1)

console.log("------------------")
// 5. Null
var M1 = null
console.log("Value of M1 : ", M1)

console.log("------------------")
// 6. Bigint: Number which is greater than the Number datatypes > (2^53)
var bn = 5675675675675675675675672345345345n
console.log(bn, " : ", typeof bn)

console.log("\n###########################")
// 2. Non-premitive:
// Non-premitive data types can handle multiple values at a time, and they are mutable in nature.
console.log("------------------")
// 1. Array
// - Array is a mutable data typeof. It can be modified at any point in time.
// - Array can contain any type of value.
// - Array follows positive or negative indexing, like string.
// -Array store values in square brackets [].
//         0   1   2        3         4      5        6     7          8
var arr1 = [6, 8, 'Hello', [7, 8, 2], true, {a: 123}, null, undefined, 8]
//         -9 -8   -7.      -6        -5.   -4.       -3    -2         -1
console.log(arr1[2])
console.log(arr1[3])
console.log(arr1[3][1], " , ", arr1[4])

var arr2 = [5, 6, 7]
arr2.push(100)
console.log(arr2)

console.log("------------------")
// 2. Object
//- An object stores key-value pairs.
//- It can store only unique keys. Duplicate keys are not allowed
//- Object does not follow indexing.
//- Object can store duplicate values
var UserDetails = {
    UserName : "Ravi",
    Email : "ravi@example.com",
    Phone : "9898989898",
    Address : "Pune, Viman Nagar" 
}
console.log(UserDetails)
// Get data from object using key
console.log(UserDetails["UserName"])
console.log(UserDetails.Email)

// Add new key data to object
UserDetails.city = "Pune"
console.log(UserDetails)

console.log("------------------")
// 3. Set
// Set store only unique values.
// It does not store data in key-value format.
// No duplicates are allowed. It does not follow indexing.
// Set is mutable.
var arr3 = [4, 5, 6, 5, 6, 5, 6, 7, 8, 4]
var set1 = new Set(arr3)
console.log(set1)

console.log("------------------")
// 4. Function
// Function is block of code that we write in a function. We can call it any number of times.
function greeting() {
    console.log("Hello! Welcome to JavaScript Learning")
}

greeting()
greeting()
greeting()

function addition(n1, n2) {
    console.log("Addition : ", n1+n2)
}
addition(10, 25)
addition(15, 25)