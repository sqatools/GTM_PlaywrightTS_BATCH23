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
console.log("second longest word :", sec_word)


// Write a program to get even number from array
var arr1 = [40, 50, 62, 76, 43]
for(var word of arr1)
{
    if(word%2==0)
    {
        console.log("Even number", word)
    }
        
}


//Program to get square of all number
var arr2 = [40, 50, 62, 76, 43]
var result
for(var word2 of arr2){
    result = word2 * word2
    console.log("Square", result)
}
