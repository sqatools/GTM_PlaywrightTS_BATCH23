/*
if (condition) {
    code block
} else {
    code block
}
*/
// Write a program to compare the value of two numbers.
var x = 40
var y = 50
if(x == y) {
    console.log("Both have equal value: ", x, y)
} else (
    console.log("Both have different values: ", x, y)
)
var x = 40
var y = 40
if(x == y) {
    console.log("Both have equal value: ", x, y)
} else (
    console.log("Both have different values: ", x, y)
)

console.log("---------------------")
// Write a program to check whether the given number is even or odd
var z = 23
if (z%2 == 0) {
    console.log("This is even number: ", z)
} else {
    console.log("This is odd number: ", z)
}
var z = 26
if (z%2 == 0) {
    console.log("This is even number: ", z)
} else {
    console.log("This is odd number: ", z)
}


console.log("---------------------")
// Write a program to check thegivennumber isdivisible by3 and 5.
var p = 12
if (p%3 ==0 && p%5 == 0) {
    console.log("This is divisible by 3 and 5: ", p)
} else {
    console.log("This is not divisible by 3 and 5: ", p)
}
var p = 24
if (p%3 ==0 && p%5 == 0) {
    console.log("This is divisible by 3 and 5: ", p)
} else {
    console.log("This is not divisible by 3 and 5: ", p)
}
var p = 15
if (p%3 ==0 && p%5 == 0) {
    console.log("This is divisible by 3 and 5: ", p)
} else {
    console.log("This is not divisible by 3 and 5: ", p)
}


console.log("---------------------")
// Write a program to check the given number isdivisible by 7 or 11
var m = 21
if (m%7 ==0 || m%11 == 0) {
    console.log("This is divisible by 7 or 11: ", m)
} else {
    console.log("This is not divisible by 7 or 11: ", m)
}
var m = 24
if (m%7 ==0 || m%11 == 0) {
    console.log("This is divisible by 7 or 11: ", m)
} else {
    console.log("This is not divisible by 7 or 11: ", m)
}
var m = 77
if (m%7 ==0 || m%11 == 0) {
    console.log("This is divisible by 7 or 11: ", m)
} else {
    console.log("This is not divisible by 7 or 11: ", m)
}


console.log("---------------------")
// Write a program to check the bigger number among three numbers.
var j = 20
var k = 50
var l = 60
if(j > k && j > l) {
    console.log("j is the biggest number. ", j)
} else if(k > j && k > l) {
    console.log("k is the biggest number. ", k)
} else if(l > j && l > k) {
    console.log("l is the biggest number. ", l)
} else {
    console.log("None of thenumber are bigger.")
}
