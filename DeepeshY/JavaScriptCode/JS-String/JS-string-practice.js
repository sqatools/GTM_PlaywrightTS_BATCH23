/*
- String is an immutable data type. It can contain any type of value with a single quote or double quote. 
- String follows indexing, right? We can get the value with the help of an index. 
*/

var s1 = "Hello we are learning JavaScript"
console.log(s1, ":", typeof s1)

var s2 = "JavaScript"

/* 0  1  2 3 4  5 6  7  8   9
   J  a  v a S  c r  i  p   t
*/
console.log(s2[2]) // v

// Apply loop of string data
for(var chr of s2) {
    console.log(chr)
}

console.log("------------------ JavaScript Methods -----------------")
// Convert the characters to uppercase and lowercase. 
var s3 = "Learning JavaScript is Fun"

console.log("Upper case result :", s3.toUpperCase())
// LEARNING JAVASCRIPT IS FUN
console.log("Lower case result :", s3.toLowerCase())
// learning javascript is fun

console.log("-------includes method-----")
// Method returns true if any of the characters or substrings is available in the target string. 
var s4 = "Learning JavaScript"
console.log("check the string contains 'ing' :", s4.includes('ing')) // true
console.log("check does it contain 'Python' :", s4.includes('Python')) // false

console.log("--------------------------------")
// Write a Python program to remove all the duplicate characters from the given string. 
var s7 = "India is the best cricket team."
var output = ""

for(var chr of s7) {
    if(!output.includes(chr)) {
        output = output + chr
    }
}
console.log(output) // India sthebcrkm.


console.log("------- split method -----")
// This method splits the string into array of words and split it from specified delimiters

var s8 = "India is the best cricket team."
console.log("split output :", s8.split(" "))
// [ 'India', 'is', 'the', 'best', 'cricket', 'team.' ]


var s8 = "Everyone-wants-to-travel-all-over-the-world."
console.log("split with - :", s8.split("-"))
/*

[
  'Everyone', 'wants',
  'to',       'travel',
  'all',      'over',
  'the',      'world.'
]

*/



console.log("-------------------------------------")
//Program to convert all the words in uppercase whose length is even. 
var s8 = "We are learning JavaScripti programming. It's easye to learn."
var output = ""

var wordArray = s8.split(" ")
console.log(wordArray)

for(var word of wordArray) {
    console.log(word, word.length)
    if (word.length % 2 == 0) {
        output = output + " "+word.toUpperCase()
    } else {
        output = output + " "+word
    }
}

console.log("Output :", output)



// Write a program to get all the vowels from the given string. 

var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0
