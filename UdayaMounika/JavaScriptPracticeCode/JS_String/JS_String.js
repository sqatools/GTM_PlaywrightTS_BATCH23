
// write a Program to convert all the words in uppercase whose length is even
var s11 = "Program to convert all the words in uppercase whose length is even."

var vowels = "aeiouAEIOU"

var count = 0
var words = s11.split(" ");
for (var i = 0; i < words.length; i++) {
    if (words[i].length % 2 == 0) {
        for (var j = 0; j < words[i].length; j++) {
            if (vowels.includes(words[i][j])) {
                count++;
            }
        }
        words[i] = words[i].toUpperCase();
    }
}

console.log(words.join(" "));
console.log("Vowel count:", count);