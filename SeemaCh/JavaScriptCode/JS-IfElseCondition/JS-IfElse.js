//Program-1
//Print 'Eligible' when age is 18 or more, otherwise 'Not eligible', for ages 17 and 21.

var age = 17
var age2 = 21

if(age2>=18){

console.log("You are eligible for voting")
}
else{

    console.log("You are not eligible for voting")
}


//Program-2
//Print the larger of 42 and 57.

let a = 42
let b = 57

if(a<b)
    {
       console.log("Value is larger")
    }
else
    {
     console.log("Value is not larger")
    }

    //Program-3
    //Find the largest of 12, 45 and 30 using if statements.
    let a1 = 12
    let b1 = 45
    let c1 = 30

    if(a1>b1 && a1>c1){
        console.log("A1 has a larger value")
    }else if(b1>a1 && b1>c1){
        console.log("B1 has a larger value")
    }else{
     console.log("C1 has a larger value")
    }

   for(var i=1; i<=6; i++) {
    var temp = ""
    for(var j=1; j<=7; j++) {
        if(i > 1) {
            if(j == 4) {
                temp = temp + " " + j
            } else {
                temp = temp + "  "
             }
        } else {
        temp = temp + " " + j
        }
    }
    console.log(temp)
} 


//

// Write a program to get all the prime numbers from 1 to 100. 
for(var num=1; num<=100; num++) {
    var prime = true
    for(var i=2; i<num; i++) {
        if (num%i == 0) {
            prime = false
            break
        }
    }
    if(prime == true) {
        console.log(num)
    }}
