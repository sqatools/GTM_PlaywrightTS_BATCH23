/*
- String is an immutable data type. It can contain any type of value with a single quote or double quote. 
- String follows indexing, right? We can get the value with the help of an index. 
*/

var s1 = "Hello we are learning JavaScript"
console.log(s1, ":", typeof s1)

var s2 = "JavaScript"

<<<<<<< Updated upstream
/* 0  1  2  3  4  5 6  7  8   9
   J  a  v  a  S  c r  i  p   t
  -10-9 -8 -7 -6 -5-4 -3  -2  -1
=======
<<<<<<< Updated upstream
/* 0  1  2  3  4  5 6  7  8   9
   J  a  v  a  S  c r  i  p   t
  -10-9 -8 -7 -6 -5-4 -3  -2  -1
=======
<<<<<<< Updated upstream
/* 0  1  2  3  4  5 6  7  8   9
   J  a  v  a  S  c r  i  p   t
  -10-9 -8 -7 -6 -5-4 -3  -2  -1
=======
/* 0  1  2 3 4  5 6  7  8   9
   J  a  v a S  c r  i  p   t
>>>>>>> Stashed changes
>>>>>>> Stashed changes
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
=======
<<<<<<< Updated upstream
=======
<<<<<<< Updated upstream
>>>>>>> Stashed changes
>>>>>>> Stashed changes

console.log("------------- Replace String -------------")
// The method helps to replace one word with another. 
var str1 = "JavaScript We are learning JavaScript."
// Here, we will use the first method: `replace`. 
console.log("output :", str1.replace("JavaScript", "Python")) // Python We are learning JavaScript.
// Will remove only the first occurrence of the word. 

// So, replace all. This method will replace all the occurrences of the `JavaScript` word with any other word. 
console.log("output :", str1.replaceAll("JavaScript", "C++"))
// C++ We are learning C++.

console.log("---------slice of the string-------")
// slice(start , end) : the `slice` method output will include the start index value and exclude the end index value. 


var UserID = "User-RO-56-PUNE-DEV"
console.log("Output1 :", UserID.slice(0, 4)) // User
console.log("output2 :", UserID.slice(11, 15)) // PUNE
// We don't provide the end index value. 
// The output will contain the end of the index, the end of the string, as output. 
console.log("output3 :", UserID.slice(-3)) // DEV

console.log("output4 :", UserID.slice(1, -1)) // ser-RO-56-PUNE-DE

console.log("output5 :", UserID.slice(0)) // User-RO-56-PUNE-DEV

console.log("length of string :", UserID.length)
console.log("---------------########################-----------------------")
// trip method : method: remove trailing spaces from the given string. It means the spaces from the beginning and ending of the string. 

var strA = "  Learning Java Script      "
console.log(strA.trimStart()) // it will remove the space from the start of the string. 
console.log(strA.trimEnd()) // it will remove the space from the end of the string. 
console.log(strA.trim()) // it will remove spaces, including trailing spaces, from both sides. 

console.log("---------------------------")
var str1A = "Hello Good Morning"
console.log("Index of G :", str1A.indexOf('G')) // Index of G : 6
console.log("Index of l :", str1A.indexOf('l')) // Index of l : 2




<<<<<<< Updated upstream
=======
<<<<<<< Updated upstream
=======
=======
>>>>>>> Stashed changes
>>>>>>> Stashed changes
>>>>>>> Stashed changes
