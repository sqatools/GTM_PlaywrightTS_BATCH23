console.log("---------------------------------------")
// Write a program to get even numbers and square from an array. 

var arr1 = [40, 50, 62, 76, 43, ]
var evenNumbers = []
var squares = []

for (var i = 0; i < arr1.length; i++) {
    if (arr1[i] % 2 == 0) {
        evenNumbers.push(arr1[i]);
        squares.push(arr1[i] * arr1[i]);
    }
}
console.log("Even numbers:", evenNumbers);
console.log("Squares:", squares);


//console.log("---------------------------------------")
// Write a program to get square of all the numbers from an array. 
//var arr1 = [40, 50, 62, 76, 43, ]
//var squares = []

//for (var i = 0; i < arr1.length; i++) {
//    squares.push(arr1[i] * arr1[i]);
//}
//console.log("Squares:", squares);


console.log("------------------------------------")
// Write a JavaScript program to get all the positive values at the beginning of the array

//  and negative values at the end of the array. 

var arrC = [5, -7, 8, -9, 1, -3, 4]
var positiveValues = []
var negativeValues = []

for (var i = 0; i < arrC.length; i++) {
    if (arrC[i] > 0) {
        positiveValues.push(arrC[i])
    } else {
        negativeValues.push(arrC[i])
    }
}
console.log("Positive values:", positiveValues)
console.log("Negative values:", negativeValues)

console.log("------------------------------------")
//Q2 : write a program to get second max value from array

var arrD = [5, 7, 8, 33, 55, 77, 22, 55]
var max = arrD[0]
var secondMax = arrD[0]

for (var i = 0; i < arrD.length; i++) {
    if (arrD[i] > max) {
        secondMax = max
        max = arrD[i]
    } else if (arrD[i] > secondMax && arrD[i] < max) {
        secondMax = arrD[i]
    }
}
console.log("Second maximum value:", secondMax)