//JAVA script programe to count vowels
var str="learning java programming";
var vowels="aeiou";
var count=0;
for(var chr of str){
if(vowels.includes(chr)){
count+=1;
}

}
console.log("Total vowels are :",count);
//Remove duplicate charcter from string
var str2="learing java programe is easy";
var output="";
for(var char of str2){
if(char==" "|| !output.includes(char)){

    output+=char;
}else{

    continue;
}

}
console.log(output)
//find longest  word from string

var strQ="India is the best cricket team in the world";
var word_array=strQ.split();
console.log(word_array);
var long_word="";
for(var word of word_array){
     if(word.length>long_word.length){
      long_word=word;
    }
}
console.log("Long word :",long_word);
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
