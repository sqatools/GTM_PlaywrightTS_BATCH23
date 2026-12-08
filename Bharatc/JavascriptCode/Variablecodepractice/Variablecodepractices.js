/*1. Declare and print variablesBeginner
Declare a variable testerName with your name and a variable experienceYears 
with a number, then print both.*/

var testerName="bharat chavan"
var experienceYears=4.4

console.log("testerName is:", testerName);
console.log("Data type of testerName:", typeof testerName);

console.log("experienceYears is ", experienceYears)
console.log("experienceYears data type is :-",typeof experienceYears)

/*
2. Reassign a let variableBeginner
Create browser with the value 'chromium', print it, change it to 'firefox' and 
print it again.

*/

let browser="chromium"
console.log("the browser value is:-",browser)

browser="firefox"
console.log("After resign the value is:-",browser)

/*
3. Constants cannot be reassignedBeginner
Store a base URL in a const, then try to reassign it inside 
try/catch and print the error message.

*/
const url="https://sqatools.in/javascript-variables-practice-programs/"

try{
url="https://sqatools.in/javascript-variables-practice-programs/"

}
catch(error){

console.log("error")
}

console.log(url)


/*
 Swap two variables with a temporary variableBeginner
Swap the values of a = 10 and b = 20 using a third variable 
and print them before and after.

*/
var a=10
var b=20
//var c
console.log("befor",a,b)
a=a+b
b=a-b
a=a-b

console.log("after",a,b)



let first = 'login';
let second = 'logout';

let a4
a4=first
first=second
second=a4

console.log(first)
console.log(second)    

/*
8. Build a message with a template literalBeginner
Use variables user = 'qa_admin' and role = 'Admin' to print Logged in as qa_admin (Admin).
*/

var a='qa_admin'
var b='Admin'

console.log("loggend in "+" "+ a,b)

//console.log("loggend in  a,b)
//find the factorial of 5
//I need to reverse the word
var s="bharata bhagea chavan"


//Find the logest word in string

var s="bhasdfsft bhagawan chavanf"

var d=s.split(" ");

var logest=""
var secondlogest=""

for(var chr of d){

    if(chr.length>logest.length){

        secondlogest=logest
        logest=chr;
    }else if(chr.length>secondlogest.length  )

        secondlogest=chr
}
    console.log(logest)
    console.log(secondlogest)

    //count the charectore in specific string

    var s="bhbarat"
    var target='b'

    var count=0;

    for(var chr of s){

        if(chr==target){

            count++
        }
    }
console.log(count)

                                                    1
var v6="bharat"//need to print ara
console.log(v6.slice(2,5))

//print just last 2 digit
console.log(v6.slice(5))



//count the vovels in given string
var s="bharta bhgwan chavan"

var count =0

for(var chr of s){

    if(chr=='a'||chr=='e'||chr=='i'||chr=='o'||chr=='u'){

        count++
    }
}
console.log("the given string vovels are :-". count)

//wp keep positve value from first and negative value from end

var a = [10, -2, 34, -45, 5, 6];

for (var i = 0; i < a.length; i++) {

    for (var j = i + 1; j < a.length; j++) {

        if (a[i] < 0 && a[j] >= 0) {

            var temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        }
    }
}

console.log(a);

//Find the value get the 2nd max value from the arrays

var arr=[10,20,30,50]

var max=arr[0]
var secondmax=arr[0]

for(var chr of arr ){

    if(chr>max){
        secondmax=max
        max=chr
    }
    else if(chr>secondmax && chr <max)
        secondmax=chr
}
console.log(secondmax)

