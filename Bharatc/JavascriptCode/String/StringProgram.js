var s="I am bharata chavan"
var vovel="aeiou"

var count =0

//seprating the charectore

for(var chr of s){

    console.log("seprate the charectore",chr);
    
    if(chr.includes(vovel)){

        count++
    }
}

console.log(count)