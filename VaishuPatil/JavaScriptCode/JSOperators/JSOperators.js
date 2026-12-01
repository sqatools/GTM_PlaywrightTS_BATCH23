
// Arithematic Operators

console.log ("------------Arithematic Operators------------------")

// 1. + Addition operator

var a = 586
var b = 450

console.log ("Addition of A+B :" , a+b)

var c = a+785
console.log ("Addition output A+C :", a+c)

console.log ("-------------------------------------------")

// 2. - Substraction operator

console.log ("Substraction of A-B :" , a-b)

console.log ("-------------------------------------------")


// 3. * Multiplication operator

console.log ("Multiplication of A*B :" , a*b)

console.log ("-------------------------------------------")

// 4. / Division operator

console.log ("Division of A/B :" , a/b)

console.log ("-------------------------------------------")

// 5. % Remainder operator

console.log ("Remainder of A%B :" , a%b)

console.log ("-------------------------------------------")

// 6. ** : exponentials operator

console.log ("Square of 5 :" , 5*5)

console.log ("Cube of 9 : " , 9*3)

console.log ("-------------------------------------------")


// Assignment Operators

console.log ("------------Assignment Operators------------------")

var x = 60

// 1. += increase existing value by +10

x += 10 

console.log ("x += : ", x)

// 2. -= // decrease existing values by 5

x -= 5

console.log ("X -= 5 :", x)

// 3. *= // multiply the values 5

x *= 8

console.log ("X *= 8 : ", x)


//4. /=  // divide the value

x /= 5

console.log ("X /= 5 :", x)


// %= : gives remainder value

x %= 7

console.log ("X %= 7 :",  x)


console.log ("================================================")

// Comparision is an operator

var x1 = 40
var x2 = "40"
var x3 = 50

//1. == Comapre the values only provides true or false

console.log ("x1==x2 :" , x1==x2) //true

console.log ("X2==X3 :" , x2==x3) //false

//2. === Compare the values and their data types. (strict)

console.log ("x1===x2 :" , x1===x2) // false

console.log ("X2===X3 :" , x2===x3) // false

//3. != not equal check value


console.log ("x1!=x2 :" , x1!=x2) //false

console.log ("X2!=X3 :" , x2!=x3) //true


//4. !== : Strict not equal check datatypes and value


console.log ("x1!==x2 :" , x1!==x2) // true

console.log ("X2!==X3 :" , x2!==x3) // true



const A = 30
const B = 40

//5. > Greater than operator

console.log ("A is greater than B :" , A>B) //false

//6. < Less than operator

console.log ("A is less than B :" , A<B) //true

//7. >= Greater than equal to operator

const C = 40

console.log ("A>=B :", A>=B) // false
console.log ("B>=C :", B>=C) // true


//8. <= Less than equal to operator



console.log ("A<=B :", A<=B) // true
console.log ("B<=C :", B<=C) // true


/*
AND (&&) logical operator 
cond1 && cond2
true && false : false
false && true : false
true && true : true
false && false : false

OR (||) logical operator 
cond1 || cond2

true || false : true
false || true : true
true || true : true
false || false : false

*/

console.log ("------------------------------------------------")

var P = 30
var Q = 40
var R = 50

/* AND (&&) logical operator 
cond1 && cond2

true && false : false
false && true : false
true && true : true
false && false : false

*/


console.log ("Q > P && Q > R :" , Q > P && Q > R) //false
console.log ("P > Q && R > P :" , P > Q && R > P) //false
console.log ("Q > P && R > P :" , Q > P && R > P) //true
console.log ("P > Q && Q > R :" , P > Q && Q> R) // false



/* (||) logical operator 
cond1 || cond2

true || false : true
false || true : true
true || true : true
false || false : fals

*/

console.log ("------------------------------------------------")


console.log ("Q > P || Q > R :" , Q > P || Q > R) //true
console.log ("P > Q || R > P :" , P > Q || R > P) //true
console.log ("Q > P || R > P :" , Q > P || R > P) //true
console.log ("P > Q || Q > R :" , P > Q || Q > R) // false

// ++ , -- Post Increament and Decrement
// post increment : those increment conditions: first,
//  it will give priority to the number value, and later it will increase it. 
var R = 20

console.log ("Post increment value of R :" , R++) // post increment : 20
console.log ("Updated value of :" , R) // 21
console.log ("Post decrement value of R :" , R--) // post increment : 21
console.log ("Updated value of :" , R) // 20

var R1 = 30
console.log ("Pre increment value of R :" , ++R1) // post increment : 31
console.log ("Pre increment value of R :" , --R1) // post increment : 30





