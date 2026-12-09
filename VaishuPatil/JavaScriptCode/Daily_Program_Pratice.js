//Q1. Declare a constant COURSE with the value "JavaScript" 
// and a variable lesson starting at 1. Increase lesson to 6 and print JavaScript lesson 6.

const COURSE = "JavaScript"
let lesson = 1
lesson = 6

console.log (`${COURSE} lesson ${lesson}`) // Javascript lession 6

//Predict the output, then run it.

var a = 1
{
  var a = 2

}
let b = 1
{
  let b = 2
}
console.log(a, b)




//Print the typeof result for "42", 42, 42n, [42] and { n: 42 }

console.log ("type of result : ", "42")
console.log ("type of result : ", 42)
console.log ("type of result : ", 42n)
console.log ("type of result : ", [42])
console.log ("type of result : ", {n: 42})

// Write a function isPlainObject(value) that returns true only for objects like {}, and falsee for null, arrays and primitives.



function isPlainobject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value)
}
console.log (isPlainobject ({a:1}))
console.log (isPlainobject (null))
console.log (isPlainobject ([1,2]))
console.log (isPlainobject ("text"))



const cart = { items: 2 };
const saved = cart;
saved.items = 5;
let count = cart.items;
count = 10;
console.log(cart.items, saved.items, count)

// Create a test-data template { name: "asha", tags: ["ui"] }. Make an independent copy, 
// add "api" to the copy’s tags, and show that the template did not change.

var template = { name: "Vaishali", tags: ["ui"]}

var name = "vaishali"
var tags = "ui"











// //1.Vowels Charcter count from the given string
 var str1 = "Hello we are learning Javascript"
var output = ""
var word = str1.split("")
 
for (var word of str1){
  if(!output.includes(word))
    if (output === " "){
      output = word
    }else {
      output = output + " " + word
    }
}

console.log (output)


// for (var chr of str1){
//    if(!vowels.includes(chr)) {
//         vowels = vowles + chr
//         count++
//         }
//   } 
  
// console.log (vowels)





// //2.Write a program to remove the duplicate word from given string
// var str2 =  "Ram Shyam Rahul Ravi Ram Ravi Rahul"
// var output = ""



// for (var word of str2){
//    if(!output.includes(word)) {
//         output = output + word
//         }
//   } 
  
// console.log (output)




// var s8 = "We are learning JavaScripti programming. It's easye to learn."
// var output = ""

// var wordArray = s8.split(" ")
// console.log(wordArray)

// for(var word of wordArray) {
//     console.log(word, word.length)
//     if (word.length % 2 == 0) {
//         output = output + " "+word.toUpperCase()
//     } else {
//         output = output + " "+word
//     }
// }

// console.log("Output :", output)

// //Ram Shyam Rahul Ravi

// //3.Write a Program to get server name from given URL

// url = "https://www.facebook.com"

let url = "https://www.facebook.com"

 let serverName = url.split(" ")[1]/.split("")[1]
 console.log(serverName)

 /* 1.It splits the URL using //.
 It splits the domain using a dot and gets the second part.


 */

// console.log 

// //Output : Facebook.com

