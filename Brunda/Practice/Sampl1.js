var s1="Hello we are learning JavaScript"
console.log(s1, ":", typeof s1)

var s2="Javascript"
console.log(s2[2])

for(var chr of s2)
{
    console.log(s2)
}

//Uppercase and Lowercase
var s3 = "Learning JavaScript is Fun"
console.log(s3.toLowerCase(), s3)
console.log(s3.toUpperCase(), s3)

console.log("-------includes method-----")
// Method returns true if any of the characters or substrings is available in the target string. 
var s4 = "Learning JavaScript"
console.log("Check the string contains", s4.includes("ja"))
console.log("check string contains", s4.includes("rn"))

console.log("--------------------------------")
// Write a Python program to remove all the duplicate characters from the given string. 
var s7 = "India is the best cricket team."
var output=""
for(var chr of s7)
{
    if(!output.includes(chr))
    {
        output=output+chr
    }
}
console.log(output)

console.log("------- split method -----")
// This method splits the string into array of words and split it from specified delimiters

var s8 = "India is the best cricket team."
console.log("Split output", s8.split())

var s8 = "Everyone-wants-to-travel-all-over-the-world."
console.log("Split with", s8.split("-"))

console.log("-------------------------------------")
//Program to convert all the words in uppercase whose length is even. 
var s8 = "We are learning JavaScripti programming. It's easye to learn."
var output=""
var word_array=s8.split(" ")
console.log(word_array)
for(var word of word_array)
{
   console.log(word, word.length)
   if(word.length%2==0)
   {
    output = output +" "+ word.toUpperCase()
   }
   else{
    output=output+" "+word
   }
}
console.log("Output:", output)

// Write a program to get all the vowels from the given string. 

var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0
var vowel_array=s11.split(" ")
console.log(vowel_array)
for(var vowel of vowel_array)
{
    

}

var s11 = "Program to convert all the words in uppercase whose length is even.";
var vowels = "aeiouAEIOU";
var vowelArray = [];
var count = 0;

for (var character of s11) {
    if (vowels.includes(character)) {
        vowelArray.push(character);
        count++;
    }
}

console.log("Vowels:", vowelArray);
console.log("Count:", count);

console.log("------------- Replace String -------------")
// The method helps to replace one word with another. 
var str1 = "JavaScript We are learning JavaScript."
// Here, we will use the first method: `replace`. 
console.log("Output:", str1.replace("JavaScript", "Python"))
console.log("Output", str1.replaceAll("JavaScript", "C++"))

console.log("---------slice of the string-------")
// slice(start , end) : the `slice` method output will include the start index value and exclude the end index value. 
var UserID = "User-RO-56-PUNE-DEV"
console.log("Output1", UserID.slice(0,3))
console.log("Output2", UserID.slice(-1,1))
console.log("Output3", UserID.slice(-3,-1))
console.log(UserID.length)

console.log("---------------########################-----------------------")
// trip method : method: remove trailing spaces from the given string. It means the spaces from the beginning and ending of the string. 

var strA = "  Learning Java Script      "
console.log(strA.trimStart())
console.log(strA.trimEnd())
console.log(strA.trim())