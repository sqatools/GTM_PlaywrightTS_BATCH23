var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0
for(var chr of s11){
    if(vowels.includes(chr)){
        count += 1
    }
}
console.log("Count of vowels is :", count)