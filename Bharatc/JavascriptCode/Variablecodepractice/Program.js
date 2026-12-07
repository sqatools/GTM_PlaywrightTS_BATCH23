


//count the vovels in given string
var s="bharta bhagwan chavan"

var count =0

for(var chr of s){

    if(chr=='a'||chr=='e'||chr=='i'||chr=='o'||chr=='u'){

        count++
    }
}
console.log("the given string vovels are :-",count)


//wp to remove the duplicate word from string
var s="chavan chavan bharat bhagwan"

var d=s.split(" ")

var output =""
for(var chr of d){

   if(! output.includes(chr)){

    output=output+chr+" "

   }
}
console.log(output)


//3rd program
var s="https://www.facebook.com/"

console.log(s.slice(12,21))


//wp find the even number in Arrays

// Find even numbers in an array

var a = [10, 20, 20, 4, 3, 2, 7];

var count = 0;

for (var chr of a) {

    if (chr % 2 == 0) {
        count++;
        console.log(chr);
    }
}

//wp to get square of the all the number from program
var a0=[10,4,57,7]


for(var chr of a0){


var q=chr*chr
console.log(q)


   
}
