// Types of operators:
console.log("---------------------------")
// 1. + Addition
var a = 10
var b = 30
console.log("Adition : ", a+b)
var c = a+50
console.log("Adition 2 : ", c)

console.log("---------------------------")
// 2. - Subtraction
console.log("Subtraction : ", a-b)

console.log("---------------------------")
// 3. * Multiplication
console.log("Multiplication : ", b*3)

console.log("---------------------------")
// 4. / Division
console.log("Division : ", b/3)

console.log("---------------------------")
// 5. % Remainder operator
console.log("Remainder : ", b%4)

console.log("---------------------------")
// 6. ** exponentails
console.log("Cube : ", 2**3)
console.log("Square : ", 2**2)

console.log("---------------Assignment Operator------------")
// = : Assignment Operator
console.log("---------------------------")
var a =15
// 1. +=
a += 5
console.log("a += 5: ", a)

console.log("---------------------------")
// 2. -=
a -= 7
console.log("a -= 7: ", a)

console.log("---------------------------")
// 3. *=
a *= 5
console.log("a *= 5: ", a)

console.log("---------------------------")
// 4. /=
a /= 10
console.log("a /= 10: ", a)

console.log("---------------------------")
// 5. %=
a %= 3
console.log("a %= 10: ", a)


console.log("---------------Comparison Operator------------")
var x = 40
var y = "40"
var z = 50
// 1. == : Compare the values.
console.log("x == y : ", x == y)

// 2. === : Compare thevaluesandtheirDataTypes.
console.log("x === y : ", x === y)

// 3. != : Not equal
console.log("x != y : ", x != y)

// 4. !== : Strict not equal
console.log("x !== y : ", x !== y)

// 5. > : Greater than operator
console.log("x > y : ", x > y)

// 6. < : less than operator
console.log("x < y : ", x < y)

// 7. >= : Greater than equal to operator
console.log("x >= y : ", x >= y)

// 8. <= : Less than equal to operator
console.log("x <= y : ", x <= y)


console.log("---------------Logical Operator------------")
var P = 20
var Q = 30
var R = 40
// 1. AND (&&) logical operator
// Condition1 && Condition2
// true && false : false
console.log("Q > P && P > R : ", Q > P && P > R )
// false && true : false
console.log("P > Q && R > P : ", P > Q && R > P )
// true && true : true
console.log("R > Q && Q > P : ", R > Q && Q > P)
// false && false : false
console.log("Q > R && P > Q : ", Q > R && P > Q)

// 2. OR (||) Logical Operator
// Condition1 || Condition2
// true || false : true
console.log("Q > P || P > R : ", Q > P || P > R )
// false || true : true
console.log("P > Q || R > P : ", P > Q || R > P )
// true || true : true
console.log("R > Q || Q > P : ", R > Q || Q > P)
// false || false : false
console.log("Q > R || P > Q : ", Q > R || P > Q)


console.log("---------------Unary Operator------------")
// Increment Operator ++, Decrement Operrator --
var R = 20
// Post increment : Firt itwill give priority to the number value, then it will increment and the update value willbe assigned in the nextline.
console.log("Post increment : ", R++)
console.log("Updated value : ", R)

console.log("Pre increment : ", ++R)
console.log("Updated value : ", R)

console.log("Post decrement : ", R--)
console.log("Updated value : ", R)

console.log("Pre decrement : ", --R)
console.log("Updated value : ", R)

