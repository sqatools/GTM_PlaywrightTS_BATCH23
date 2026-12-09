//1. IF condition excute the block when condition is true otherwise it terminate the 
// Or Execute the else block
/*
if (){

Code block

}else {
     
    code block
    
    }

*/


var a = 14

if (a/2) {

 console.log ("The number is Even Number :" , a) //14
}
else{

 console.log ("The number is Odd Number :", a)
}


console.log ("----------------------------------------------------")

//Write a program to compare the value of two numbers. 

var x = 40
var y = 60

if (x==2){
    console.log ("The both numbers are Equals :", x==y) 
}
else{
    console.log ("The both number are not Equals :", x==y) //false
}


// Write a program to check whether the given number is even or odd.

var A = 25

if (A%2==0) {

 console.log ("The number is Even Number :" , A) //14
}
else{

 console.log ("The number is Odd Number :", A) // 25
}


// Write a program to check if the given number is divisible by 3 and 5. 

var P = 30 
if (P%3==0 && P%5==0){
    console.log ("The number is divisible by 3 and 5 :", P) 
}
else {
    console.log ("The number is not divisible by 3 and 5 :", P)
}


var P1 = 30 
if (P1%3==0 || P1%5==0){
    console.log ("The number is divisible by 3 or 5 :", P1)
}
else {
    console.log ("The number is not divisible by 3 or 5 :", P1)
}

// Write a program to check if the given number is divisible by 7 or 11.


var P2 = 77 
if (P2%7==0 || P2%11==0){
    console.log ("The number is divisible by 7 or 11 :", P2)
}
else {
    console.log ("The number is not divisible by 7 or 11 :", P2)
}


console.log("------------------ Nested if condition -----------------")
// If one condition is dependent on another condition, then it is called a nested if condition.

/*
if (condition){

   1 if Code block

   if (condition 2) {
     
     2 if code block

     if (condition 3){
       
       3 if Code block

     } else {
        
        Else 3 Code block
        
        }
   
   } else {
        
    Else 2 Code block
    
    }

} else {
    
  Else 1 Code block

}


*/



// Write a program to simulate a nested if condition with an interview process.

var round1 = 'Pass' 
var round2 = 'Pass' 
var round3 = 'Pass' 

if(round1 == 'Pass'){
  console.log("Congrats you Clear the First Round")

  if (round2 == 'Pass') {
    
        console.log ("Congrats you Clear the Second Round")

         if(round3 == 'Pass') {
            console.log ("You are Selected")
        } else {
            console.log ("You have not clear Third Round")
        }

    }else {
        console.log ("You have not clear Second Round")
    }
  }else{
    console.log ("Your not Selected")
}


console.log ("------------------ Ternary Operator -----------------")
// var result = condition ? true output : false output

var z = 30
result = z%2 == 0? "This is even numer" : "This is odd number"
console.log (result)

var m1 = 28
console.log (m1%3==0? "This number is divided by 3" : "This number is not divide 3")


var num = 14
console.log (num%2==0? "this is number is even" : "This number is odd")
