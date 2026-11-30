// TYhere are two types of the Data Types

//1. Primitive Data Types
// Primitive data types are those data types which can hold only a single value at a time
// They are immutable in nature


/* Categories
1. Number
2. String
3. Boolean
4. Null
5. Undefined
6. Symbol
*/



//2.Non-Primitive Data Types
// Non-primitive data types are those data types which can hancle multiple values at a time
// They are mutable in nature

/* Categories
1. Array Data type
2. Object Data type
3. Set Data type
4. Function Data type
*/

console.log ("----------------------------------------------------")
console.log ("-------------Primitive Data Type------------------")

//1. Number Data type : When we want to store any whole number or pointer (negative & postive) vale then we use Number Data type
//So, the specific range of the number data type : Max range is (2^53 to - 1)
//Negative range is -(2^53 to - 1)

var a = 10
var b = 4.5
var c = 596495405045
var d = -57335

console.log ("-----------------------------------------------")



//2. String Data type : When we want to store a value in single quote , double quote or empty String Data type

let s1 = ""
let s2 = 'V'
let s3 = "Patil"
let s4 = "Vaishu Patil, I am a Software Engineer \n and I am working in a MNC company" 

console .log ("s1 : " , typeof s1 , ":" , s1)
console .log ("s2 : " , typeof s2 , ":" , s2)
console .log ("s3 : " , typeof s3 , ":" , s3)
console .log ("s4 : ", typeof s4 , ":" , s4)

// String follows indexing

var s5 = "Vaishu Patil"

// V a i s  h u p a t i l
// 0 1 2 3 4 5 6 7 8 9 10

console.log ("s5 : " , typeof s5 , ":" , s5)
console.log ("Value of index5 :", s5[5])



console.log ("-----------------------------------------------")

// 3. Boolean : Boolean is the data type that has only two values: true and false. Generally, Boolean is the output of any condition. 


var A1 = true
var B1 = false
console.log("A1 :", A1, typeof A1) // true boolean
console.log("B1 :", B1, typeof B1) // false boolean

var P1 = 300
var Q1 = 400
var R1 = 300

console.log (P1==Q1) // false
console.log (P1==R1) // true
console.log (Q1==R1) // false


console.log ("-----------------------------------------------")

//4. Undefined : Whenever we declare any variable and don't assigned a value

var K1
var Y1

console.log ("Value of K1 :" , K1) // undefined
console.log ("Value of Y2 :", Y1)  // undefined

console.log ("-----------------------------------------------")

//5. Null : When we want to keep it an empty value intentionally

var M1 = null

console.log ("Value of M1 :" , M1) // null


//6.BigInt : number is greater than number of data type2^53 - 1 or less than -(2^53 - 1) then we use BigInt Data type
var N1 = 9007199254740991n
var O1 = -9007199254740991n

console.log ("Value of N1 :" , N1) // 9007199254740991n
console.log ("Value of O1 :" , O1) // -9007199254740991n



console.log ("----------------------------------------------------")
console.log ("-------------Non Primitive Data Type------------------")


//1.Array Data type :
/* Array us a mutable data type It can be modified any point of time
   Array can contain any time of value
   Array folloes positive or negative indexing , like string
   Array store values in square bracket */


//          0  1   2       3           4    5         6      7         8
var arr1 = [6, 8, 'Hello', [7, 8, 2], true, {a: 123}, null, undefined, 8]
//         -9 -8   -7      -6          -5   -4        -3     -2        -1

console.log(arr1[2]) // Hello
console.log(arr1[3]) // [ 7, 8, 2 ]
console.log(arr1[3][1], arr1[4]) // 8 true

var arr2 = [5, 6, 7]
arr2.push (200)
console.log (arr2)

console.log ("----------------------------------------------------")

//2. Object Data type :
/* An Object can store a values in Key-Value pair
   Object can contain only unique keys. Duplicate keys are not allowed
   Object does not follow indexing
   Object can store Duplicate values
*/

var UserDatails = {
  UserName :  "VaishaliPatil" ,
  EmailAddress : "abc123@gmail.com" ,
  Address : "Abc town CA (United State)" ,
  PhoneNo : 1235557668
}

console.log(UserDatails)

//Data from object using key
console.log (UserDatails ["UserName"])

// Add new key data object
UserDatails.Name = "Avinash"
console.log (UserDatails)

UserDatails.City = "London"
console.log (UserDatails)



console.log ("----------------------------------------------------")


//3. Set Data type :
/* A Set is one of the Data type that store only Unique value
   Duplicate values are not allow in set and it does not follow the indexing
   It does not store values in the key-values format but only maintained the Unique Data
*/ 

var arr3 = [7, 8, 9 ,4, 0, 8, 9 ,5, 4, 1, 4 , 3]
var set1 = new Set (arr3)
console.log (set1) // Set(8) { 7, 8, 9, 4, 0, 5, 1, 3 }


console.log ("----------------------------------------------------")

//4. Function Data type 
/* Function is block of code that we write in a function, You can call any number of time */

function greeting() {
 
   console.log ("Hello Welcome to the learning of Java Script")

}
greeting ()
greeting ()
greeting ()

function addtion(n1, n2) {

   console.log("Addtion :" , n1+n2)
}

addtion(49, 80) //129
addtion(556, 8889) //9445

console.log ("----------------------------------------------------")


