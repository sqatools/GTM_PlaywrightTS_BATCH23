/*
- Array is a mutable data type. It means we can modify or update at any point of time.
- Array array follows positive and negative indexing.
- Array can contain any type of data.
- Array stores a value in square brackets. 
*/

//            0   1       2          3                 4
var Array1 = [4, 'Hello', [5, 6, 7], {a: 123, b: 456}, true]
//          -5    -4      -3        -2                 -1      

// get array value with indxing
console.log(Array1[1]) // Hello
console.log(Array1[2]) // [ 5, 6, 7 ]
console.log(Array1[2], Array1[3]) //[ 5, 6, 7 ] { a: 123, b: 456 }
console.log(Array1[2][1]) // 6


console.log("-------------- for of loop--------------------")
// The `for of` operator provides you with values from it. 

for(var val of Array1) {
    console.log(val)
}

console.log("----------for in loop -------------")
// The `in` operator provides the index position of each value of the array. 
for(var i in Array1) {
    console.log(i, Array1[i])
}

console.log("-------  Array method ----------")
// push method : this method helps us to add data at the end of an array. 
// unshift method : this method helps us to add data at the beginning of an array. 
var arr1 = [5, 6, 7, 12, 67, 1]

// Add data at the beginning of the array. 
var arr1 = [5, 6, 7, 12, 67, 1]
arr1.push(10)

console.log("updated array :", arr1)

// Add data the begining of array.
/*
[
   5, 6,  7, 12,
  67, 1, 10
]
*/

console.log("----------")
// Add data beginning of array.
arr1.unshift(100)
console.log(arr1)
/*
[
  100,  5, 6,  7,
   12, 67, 1, 10
]
   */


arr1.unshift(300, 400, 500)
console.log(arr1)
/*

[
  300, 400, 500, 100, 5,
    6,   7,  12,  67, 1,
   10
]

*/

console.log("------------ Remove data from array ----------------")
// pop method : remove data from the end of the array return it. 
var arr2 = [50, 70, 'Hello', 'JavaScript', 4.5, 11, 34]
var val1= arr2.pop()
console.log("removed value :", val1) // 34
console.log("Updated array :", arr2) //  [ 50, 70, 'Hello', 'JavaScript', 4.5, 11 ]

// shift method : method helps us to remove data from the beginning of an array. 
var val2 = arr2.shift()
console.log("removed value :", val2) // 50
console.log("Array2 :", arr2) // [ 70, 'Hello', 'JavaScript', 4.5, 11 ]

console.log("-------------------splice method -----------------------")
// splice method  : this method helps us to remove or add data at the specific index position. 
// splice(index, delete count, values to add)
var arr3 = [50, 67, 78, 34, 12, 45, 31, 23]

// Remove 2 values from the 3rd index and add two more new values. 
arr3.splice(3, 2, 100, 200)
console.log("Arr3 :", arr3)


var arr4 = [50, 67, 78, 344, 142, 454, 314, 23]
// remove first three values
console.log(arr4.splice(0, 3))
console.log("Arr4 :", arr4) // [ 344, 142, 454, 314, 23 ]


var arr5 = [50, 67, 78, 23, 88, 90]
// Add three more values in the bginning, but don't delete anything.
arr5.splice(0, 0, 60, 70, 80) 
console.log("Arrat3 :", arr5)
