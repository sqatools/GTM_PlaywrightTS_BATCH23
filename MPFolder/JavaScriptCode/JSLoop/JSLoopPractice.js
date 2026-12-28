console.log("---------------------")
// for loop
// for(var initialization; check Condition; increment/decrement) {
//     codeblock
// }
for(var i=1; i<=10; i++) {
    console.log(i)
}
console.log("---------------------")
for(var i=10; i>=1; i--) {
    console.log(i)
}
console.log("---------------------")
// Write a program to get a factorial of given number
// Factorial of 5 = 5*4*3*2*1
var x = 5
var fact = 1
for(var i=x; i>=1; i--) {
    fact = fact * i
}
console.log("Factorial is : ", fact)

console.log("---------------------")
// Write a program to get all numbersdivisible by 3 and 5 1 to 100.
for(var num = 1; num<=100; num++) {
    if(num%3 == 0 && num%5 == 0) {
        console.log(num)
    }
}

console.log("---------------------")
// Write a program tocheck thegiven number is primary
var num = 12
var prime = true
for(var i=2; i<num; i++) {
    if(num%i == 0) {
        prime = false
        // break keywordterminates loop execution immediately.
        break
    }
}
if(prime == true) {
    console.log("This is a prime number : ", num)
} else {
    console.log("This is not a prime number : ", num)
}

console.log("---------------------")


console.log("---------------------")