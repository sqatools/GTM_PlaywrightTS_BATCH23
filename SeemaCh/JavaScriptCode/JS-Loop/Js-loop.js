// for loop sysntax
//for (var initilization; check condition; increament/decrement){
//code block}


//Write Program to print value from 1-5
for (var i=1;i<=5;i++){
   console.log(i)
}


//Write a program to print value from 10-1

for (var i=10; i>=1 ; i--){

    console.log(i)
}

//Write a program to get all the numvers which are divisible by 3 and 5 from 1-100

for (var a=1;a<=100;a++){
if(a%3 == 0 && a%5 == 0){
    console.log(a)
  }
}


//Write a Program to check whether the given number is prime or not

var x=7
var prime = true
for (var c=2; c<=10; c++ ){
if (x%c==0)
    prime = false
    break;

}
if (prime == true){

        console.log("This is the prime number")
    }else {
         console.log("This is not the prime number")
    }


//Nested for loop : in the nested loop, for one single value of the outer loop, the complete inner loop will execute. 

for (var d=1; d<=5; d++){
console.log("Outer loop execution:", d)

for (var e=1; e<=6; e++){
console.log("Inner loop execution: ", e)
}
}


//Nested condition with for loop


for (var h=1; h<=5; h++){
temp = ""
for(J=1; J<=6-h; J++){

    temp= temp + " " + J

}
console.log(temp)
}

/*
1 2 3 4 5
 1 2 3 4
 1 2 3
 1 2
 1
*/


//Nested if else condition with pattern
for (var q=1; q<=6; q++){

    var str = ""
    for(a=1; a<=7;a++){
        if(q<=5){
            if(a==1 || a==7){
            str= str + " " + a

            }else{

            str= str + "  "
            }


        }else{

    str = str + " " + a
        }
}
console.log(str)
}


/*
 1           7
 1           7
 1           7
 1           7
 1           7
 1           7
 1 2 3 4 5 6 7

*/

//===========================do while loop========================

// do-while loop : do-while loop program executes at least once, even if the condition is true or false. 
/*
// syntax
do{
    code block
} while(condtion)
*/


var P = 7
do {
  P += 1 // P = P + 1
  console.log(P)

}while (P<=5)   //8,9,10 & 11 ...do while loop execute one extra time for value 11 as it runs body first then checks the condition.



// ============while loop=====================

/*
A while loop will execute till the condition is true. Once it is false, the loop will automatically terminate. 
while(condition) {
    code block
}

// If you want to execute any program with the `for` loop and/or `while` loop, 
// if the number of occurrences is clear, go for the `for` loop. 
// If the condition is not clear, then go for the `while` loop. 
*/

console.log("--------------------Apply loop on string--------------")

// In string using "in" operator and "of" operator
//In JavaScript, of and in are both used in loops, especially for...of and for...in.
//  But they work differently.
// 'of' operator used mainly with string, arrays a iterable objects
// To access actual values 
//of operator has functionality to iterate each value in next line so ++ or -- not needed

var string1 = "NandaKumar"

for (var chr of string1){

    console.log(chr)
}
// Declaring variable value inside 'for of' loop

for (const test of "Pass" ){
    console.log(test)
}

console.log("--------------Apply loop on Arrays with 'for of' operator----------------")

var arry1 = [6, "Welcome", 'Pass', [1, 2, 3], true]

for (var val of arry1){

    console.log(val)
}

var arry2 = [6, "Welcome", 'Pass', [1, 2, 3], true]

for (i = 0; i<=arry2.length; i++){

    console.log(i, arry2[i] )
}


//'in' operator provides you with the index of each character or to access property names

var str1 = "Nanda"
for (var index in str1){

console.log(index, str1[index])
}
