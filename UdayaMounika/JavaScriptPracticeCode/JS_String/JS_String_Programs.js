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


console.log("---------------------------------------------------")
// 1.write a program vowel count in a given string
var s12 = "Hello we are Learning Javascript"    
var vowels = "aeiouAEIOU"
var count = 0
var words = s12.split(" ")
for (var i = 0; i < words.length; i++) {
    if (words[i].length % 2 == 0) {
        for (var j = 0; j < words[i].length; j++) {
            if (vowels.includes(words[i][j])) {
                count++;
            }
        }
    }
}
        console.log("Vowel count:", count);



console.log("---------------------------------------")
// 2. write a program to remove duplicate words from given string.

var str2 = "Ram Shyam Rahul Ravi Ram Ravi Rahul"
words = str2.split(" ")
var uniqueWords = []

for (var i = 0; i < words.length; i++) {
    if (uniqueWords.indexOf(words[i]) == -1) {
        uniqueWords.push(words[i]);
    }
}
console.log("Unique words:", uniqueWords.join(" "));

console.log("---------------------------------------")
// 3. write a program to server name from given url


var url = "https://www.facebook.com"
console.log(url.slice(12, 24))