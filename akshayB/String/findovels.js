var s = "program to convert all the words in uppercase whose length is even";
var ovewls = "aeiouAEIOU"
var count = 0

for (var ovel of s) {
    if (ovewls.includes(ovel)) {
        count++
    }
}

console.log(count)