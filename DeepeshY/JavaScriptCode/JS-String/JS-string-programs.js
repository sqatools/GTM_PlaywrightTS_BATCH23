// Write a program to get the longest word from a given string. 

var strB = "India is the best cricket team in the world"
var word_array = strB.split(" ")
console.log(word_array)
var long_word = ""

for(var word of word_array) {
    if(word.length > long_word.length) { // 5 > 0 | 2 > 5, 3> 5, 4 > 5, 7 > 5
        long_word = word // 5, 7
    }
}

console.log("longest word :", long_word)

console.log("---------------------------------------------------")
//Q2 Write a program to get the second longest word from a given string. 

var str2 = "Learning JavaScript is fun by following a step-by-step guide."
var long_word = "A"
var sec_word = ""
var word_array = str2.split(" ")
for(var word of word_array) { //
    if(word.length > long_word.length) { //  8 > 1 | 10 > 8| 2 > 10 | 9 > 10
        sec_word = long_word // A, Learning, JavaScript
        long_word = word // Learning, JavaScript, step-by-step
    } else if (word.length > sec_word && word.length < long_word) { // 9 > 8 && 8 < 10 
        sec_word = word // following
    }
} 


console.log("Longest word :", long_word)
<<<<<<< Updated upstream
=======
<<<<<<< Updated upstream
>>>>>>> Stashed changes
console.log("second longest word :", sec_word)


// 1. Vowels Character count from the given string 
var str1 = "Hello we are Learning JavaScript"

// 2. write a program to remove duplicate words from given string.
// var str2 = "Ram Shyam Rahul Ravi Ram Ravi Rahul"
//output = "Ram Shyam Rahul Ravi"

// 3. write a program to server name from given url

url = "https://www.facebook.com"
<<<<<<< Updated upstream
//output : facebook.com
=======
//output : facebook.com
=======
console.log("second longest word :", sec_word)
>>>>>>> Stashed changes
>>>>>>> Stashed changes
