function addition (n1, n2)
{
    console.log("Addition", n1+n2)
}
addition(40, 50)

var x = 200
var y = 400
addition(x, y)

// function to calculate factorial of a number
console.log("-----------------")
function get_factorial(num=5){

    var fact =1
    for(var i=num;i>0;i--)
    {
        fact = fact * i;
    }
    console.log(`factorial of ${num}:`, fact)
}
get_factorial()

console.log("-----------------")
var p =10;
console.log("value of p", p)

p=20
console.log("value of p after reassignment", p)

var p=50;
console.log("value of p after redeclaration", p)

var a
let b
const c = 40
console.log("Vallue of a", a)
console.log("Value of b", b)
console.log("Value of c", c)

var p2=10
p2=30
var p2=60
console.log("Value of p2", p2)

let p3=10
p3=70
//let p3=80
console.log("Value pf P3", p3)

const n=10
//const n=20
//n=30
console.log("Constant value of n", n)


console.log("-----------------------")
if(true)
{
    var s =100
    let k=120
    const r=110
    console.log("Value of s", s)
    console.log("Value of k", k)
    console.log("Value of r", r)
}
console.log("Value of k outside:", s)
// `const` and `let` variable outside of the scope is not accessible. 

var name='Rahul'
var NAME='vicky'
var Name='Anand'
var name1='Aarathi'
console.log(name,NAME,Name,name1)

console.log("----------------")
var a=10
var s=5.5
var k=2334546576657
var z=-3435354

let s1=""
let s2="D"
let s3='we are hiring'
let s4="We are learning Java"

console.log("s1", s1, ":", typeof  s1)
console.log("s2", s2, ":", typeof s2)
console.log("s3", s3, ":", typeof s3)
console.log("s4", s4, ":", typeof s4)


var s5 = "Namaste"
// 0 1 2 3 4 5 6 
// N a m a s t e 
console.log("Value at index 3", s5[3])
console.log("Value at index 6", s5[6])

var A1=true
var B1=false
console.log("A1 :", typeof A1)
console.log("B1 :", typeof B1)
var p1=100
var q1=200
var r1=100
console.log(p1==r1, q1==r1)
console.log(p1==r1)

var M1 = null
console.log("Value of M1", M1)

var bign = 232455465768787987987n
console.log("Value of Bign", typeof bign)

console.log("-------------------------------")
var arr =[1, 5, [2,3,4], {b:234}, true, null, undefined]
console.log(arr[1])
console.log(arr[2])
console.log(arr[3])
console.log(arr[4])

var arr1 =[8,7,9]
arr1.push(300)
console.log(arr1)

var UserDetails = {
    name1:"Arun",
    email_id:"arun@gmail.com",
    phone:674973992,
    Address:"Kamalanagar"
}
console.log(UserDetails)
console.log(UserDetails["name1"])
UserDetails.city="Pune"
console.log(UserDetails)


console.log("------Set data type------")
var arr3=[6,9,6,3,0,1,4,7,8,1]
var set1=new Set(arr3)
console.log(set1)


function greeting()
{
    console.log("Welcome")
}
greeting()
greeting()


console.log("***********************")
function addition(n1, n2)
{
    console.log("Addition", n1+n2)
}
addition(10,20)
addition(60,70)

console.log("------------------------")
var x=10
var y=10
if(x==y){
    console.log("Both x and y are equal", x, y)
}else
    console.log("Both x and y are not equal", x, y)

var z=27
if(z%3==0){
    console.log("Number is divisible by 3", z)
}else
    console.log("Number is not divisible by 3", z)

// Check a number is divisible by 7 and 11
var n2=77
if(n2%7==0 && n2%11==0)
{
    console.log("Number divisible by 7 and 11", n2)
}else{
    console.log("Number not divisible by 7 and 11", n2)
}

// To find biggest number
var i=250
var j=255
var k=150
if(i>j && i>k)
{
    console.log("i is the biggest number", i)
    
}
else if(j>k && j>i)
{
    console.log("j is the biggest number", j)
}
else if(k>j && k>i)
{
    console.log("k is the biggest number", k)
}
// Write a program to simulate a nested if condition with an interview process. 
var round1 = 'pass'
var round2 = 'pass'
var round3 = 'pass'
if(round1=='pass')
    {
        console.log("1st round is clear")
        if(round2=='pass')
        {
            console.log("2nd round is cleared")
            if(round3=='pass')
            {
                console.log("You are selected")
            }
            else
            {
                console.log("Failed in 3rd round")
            }
        }
        else
        {
            console.log("Failed in 2nd round")
        }
    }
    else
    {
        console.log("Failed in 1st round")
    }
// Ternary operators
var num=28
var result = num%2==0 ? "Even number" : "Odd number"
console.log(result)

var n5=20
console.log(n5%5==0 ? "Divisible by 5" : "Not divisible by 5")

// program to print number from 1 to 10

for(i=1;i<=10;i++)
{
    console.log(i)
}

// Program to print number from 10 to 1
console.log("------------------------------")
for(j=10;j>=1;j--)
{
    console.log(j)
}
console.log("-------------------")
var x=7
var fact=1
for(i=x;i>=1;i--)
{
    fact =fact * i
}
console.log("Factoril of a number", fact)

// Write a program and print the numbers which are divisible by 3 and 5 from 1 to 100. 
console.log("---------------------------")
var h =1
for(var h=1;h<=100;h++)
{
    if(h%3==0 && h%5==0)
    {
        console.log(h)
    }
    
}

console.log("--------------------------")
/* var num=7
var prime=true
for(var i=2;i<num;i++){
    console.log(i)
    if(num%i==0)
        
    {
        prime=false
        break
    }

if(prime==true)
{
    console.log("Prime number", num)
}
else 
{
    console.log("Not a prime number", num)
}

}*/

var num = 5
var prime = num >= 2
for(var i=2; i<num; i++) {
    console.log(i)
    if(num%i == 0) {
        prime = false
        // Keyword: terminate the loop execution immediately. 
        break
    }
}
if(prime) {
    console.log("Prime number", num)
} else {
    console.log("Not a prime number", num)
}
//Program to find ovels
var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0
for(var chr of s11)
{
    if(chr==vowels)
    {
        
        count=count+1
    }
    console.log(chr)
}

// Strings
var S1 = "Hello we are learning JavaScript"
console.log(S1, typeof S1)

var S2 = "JavaScript"
console.log(S2[5])

//loop for strings
for(var chr of S2)
{
    console.log(S2)
}

// Convert to uppercase and lowercase
var S3 = "Learning java Script"
console.log("Lowercase Results", S3.toLowerCase())
console.log("Uppercase Results", S3.toUpperCase())

//Includes method
var S4 = "Learning JavaScript"
console.log(S4.includes('ing'))
console.log(S4.includes('sharp'))

//Removing duplicates
var S7="India is the best cricket team."
var output=""
for(var chr of S7)
{
    if(!outout.includes(chr))
    {
        output = output+chr
    }
}
console.log(output)


// Write a program to count charcher count in string
var str1 = "Hello we are Learning JavaScript"


// 2. write a program to remove duplicate words from given string.
//var str2 = "Ram Shyam Rahul Ravi Ram Ravi Rahul"
//output = "Ram Shyam Rahul Ravi"

var str2 =  "Ram Shyam Rahul Ravi Ram Ravi Rahul"
var result = ""
for(var chr of str2){
if(!result.includes(chr))
{
    result = result+chr
}
console.log("Result :",  result)
}

var str2 =  "Ram Shyam Rahul Ravi Ram Ravi Rahul"
var result = " "
var str8 = str2.split(" ")
console.log(str8)
for(var str9 of str8){
    {
        if(!result.includes(str9))
            result = result + str9
    }
    
}
console.log("Result: ",  result)


//write a program to server name from given url

//url = "https://www.facebook.com"
//output : facebook.com

// var url = "https://www.facebook.com"

console.log("It's a ready")
console.log('she said "Pass"')
console.log("she said \"Pass\"")
console.log("Line 1\nLine 2")
console.log("col1 \t col2")
console.log("C:\\tests\\login.spec.js")

const word = "Java selenium"
console.log(word.length)
console.log(word[2], word[5], word[word.length -4])

//Program to get all positivenumber at the beginning of the array and negetive number at the 
//end of the array
var arrC=[5, -7, 8, -9, 1, -3, 4]
var positiveNumbers = []
var negativeNumbers = []
for (const result2 of arrC)
{
    if(result2 < 0)
    {
        negativeNumbers.push(result2)
    }
    else
    {
        positiveNumbers.push(result2)
    }
}
arrC = positiveNumbers.concat(negativeNumbers)
console.log("Result:", arrC)

//Program to get second max value from array
var arrD=[5,7,8,33,55,77,22,55]
var max=""
var sec_max=""
var max_array = arrD.split("")
for(var marray of max_array)
{
    if(marray>max)
    {
        sec_max=max
        max=marray
    }else if(marray>sec_max && marray<max)
    {
        sec_max=marray
    }
}
console.log("Longest word :", max)
console.log("second longest word :", sec_max)


// Program to create an object from the given string
var str2 = "Hello we are learning Javascript programming fundamentals"
var str3=str2.split("")
var output = ""
for(var str4 of str3)
{
    output = str4.length
}
console.log(output)

//Program
let st="Hello"
st="World"
console.log(st)

st[0]="S"
console.log(st)

//Write a program to username and password provided by user. It is a valid user or not
/* username="admin"
password="admin123"
url="https://www.google.com/" */

const id = "ORD-2026-000451";
console.log(id.slice(5,8))
console.log(id.substring(4,7))

console.log(id.slice(-5,-2))
console.log(id.slice(8,4))
console.log(id.substring(8,4))

//Program
const email= "asha.rao@sqatools.in"
const at=email.indexOf("@")
console.log(email.slice(0,at), "|", email.slice(at+1))