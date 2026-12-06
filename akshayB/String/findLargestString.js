// WAJSP to find the longest words

var s1="india is secodn largest population country"
var largestWord=""
var array=s1.split(" ")

for(var word of array)
{
    if(word.length>largestWord.length)
    {
        largestWord=word
    }
}
console.log(largestWord)