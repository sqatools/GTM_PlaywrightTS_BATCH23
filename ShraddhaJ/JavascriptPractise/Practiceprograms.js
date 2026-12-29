// vowels characters count from the given string

var str1= " Hello we are Learing Javascript";
var count=0;
var vowels="aeiouAEIOU";
for(var i=0;i<=str1.length;i++){
    if(vowels.includes(str1[i])){
        count++;
    }
}
console.log(count)

// write a program to remove duplicate words from given string

var str2="Ram Shyam Rahul Ravi Ram Ravi Rahul"

var Uniqwords =[];
var words= str2.split(" ")
for(var Word of words)
{
   if ( !Uniqwords.includes(Word))
   {
 //Uniqwords.push(Word)
 Uniqwords= Uniqwords+ Word+" "
     
   }
}
//console.log(Uniqwords.join(" "))
console.log(Uniqwords)


//write a program to reverse the given string

var str3="Hello we are learning Javascript"
var revstr="";  




for(var i=str3.length-1;i>=0;i--){
    revstr+=str3[i]
}   


console.log(revstr)

// write a program to server name from the given url

var url="https://www.google.com/search?q=javascript&oq=javascript&aqs=chrome..69i57j0i433i512l2j0i512l3j0i433i512j0i512l2.1234j0j7&sourceid=chrome&ie=UTF-8"
var serverName=url.split("//")[1]
var SN=serverName.split("/")[0]
console.log(SN)

//Day1-----------------------------------------------------------------

// write a program to reverse a string

var stra ="chandrakant";

var reverse= "";
for(var i=stra.length-1;i>=0;i--){

    reverse+= stra[i]
}
console.log(reverse)

console.log(reverse = stra.split('').reverse().join(''))

/* I start with an empty string called reverse.
 The loop begins at the last character of stra using stra.length - 1,
  then moves backward one position at a time. 
  On each iteration, I append the current character to reverse.
 When the index becomes less than zero, the loop ends,
  and I print the reversed string.” */


// check wheater 'level'is a palindrome
srtA= 'level';
srtB=""
for(var i=srtA.length-1;i>=0;i--){
    srtB += srtA[i]
}
console.log(srtA===srtB)
/*
“A palindrome reads the same forward and backward. 
I store level in srtA, then use a loop to read its characters 
from the last index to the first,
building the reversed string in srtB. Finally,
I compare the original and reversed strings. Since both are level,
the comparison returns true.” */

// find the largest number in[12,45,8,90,32]

let arr = [12,45,8,90,32]
let largeNo= arr[0];

for(var value of arr)
{
    if(value>largeNo)
    {
        largeNo= value;
    }
}

console.log(arr.length)
for(var i=0;i<arr.length;i++)
{
    if(arr[i]>largeNo)
    {
      largeNo= arr[i]  
    }
}
console.log(largeNo)

/*“I go through the array one number at a time 
and keep track of the largest number seen so far. 
If the current number is bigger, I update the largest number. 
After checking every item, 
I print the largest number, which is*/

//Day2------------------------------------------------------------

// Count vowels and consonants in a string

let strm="Automation"
var  Vowels= "aeiouAEIOU";

var VowelsCount=0;
var ConsonentsCount=0;

for(var i=0;i<strm.length;i++)
{

    if( Vowels.includes(strm[i]) )
    {
        VowelsCount++
    }
    else
    {
        ConsonentsCount++
    }
}
console.log("Vowels:",VowelsCount,"Consonants:",ConsonentsCount)

//Find the frequency of each charactor
let strf = "ShraddhaChandrakant"
let frequency = {}

for (let char of strf) {
   frequency[char] = (frequency[char] || 0) + 1
}

console.log(frequency)

// Find duplicate characters
let duplicateCharacters = ""

for (let char in frequency) {
    if (frequency[char] > 1) {
        duplicateCharacters += char
    }
}

console.log("Duplicate characters:", duplicateCharacters)

//  Remove duplicate charactors from the string

var strc= "tyuiukyuiopppi"
var newword = strc.split('')
var uniq=""
for(var ch of newword){

    if(!uniq.includes(ch))
    {
        uniq += ch
    }
}
console.log(uniq)

// print even no from an array

var arrE=[2,4,3,6,6,7,7]

var evenno=[];
var oddno=[];
for(var value of arrE)
{
    if(value%2==0)
    {
        evenno.push(value)
    }
    else{
     oddno.push(value)
    }
}
console.log(evenno,oddno)

// print sum and avg of all numbers from array

var arrayS=[2,4,5,6,7,8]
var sum=0;
var avg=0;

for(var i=0;i<arrayS.length;i++)
{
    sum += arrayS[i]
    avg= sum/arrayS.length
}
console.log(sum,avg)

var arraye =[1,3,4,5,6,6]

var result= arraye.filter((num)=>{

    return num%2!==0

})
console.log(result,arrayS)

var result1= arraye.map((num)=>{

    return num *2
})
console.log(result1,arrayS)

var result2= arraye.reduce((a,b)=>{

    return a+b

})
console.log(result2,arrayS)

// Remove duplicate elements from the array

let Arr=[10,20,40,10,30,20,50]
let resultt=[];

for(var num of Arr)
{
    if( !resultt.includes(num))
    {
        resultt.push(num)
    }
}
console.log(resultt)

// Find common elements in two arrays

let Arr1=[1,2,5,3,4,4]
let Arr2=[1,5,6,7,7,4]
var result3=[]

for(var num of Arr1)
{

    if(Arr2.includes(num))
    {
        result3.push(num)
    }
}
console.log(result3)