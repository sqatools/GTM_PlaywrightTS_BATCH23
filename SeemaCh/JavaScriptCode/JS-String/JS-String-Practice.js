/*
string is immutable datatype. it can contain any type of value in single quote'' and double quote ""
String follows indexing, we can get the value with the help of index 

// Strings are immutable, which means that once a string is created, 
// it cannot be changed. Any operation that modifies a string will create a new string rather than 
// modifying the original string.
// Reassignment = A variable can be made to refer to a completely new string.

//Template literals are also commonly called template strings. 
// They make string concatenation easier and more readable.
//In JavaScript, string concatenation and template literals are two ways to combine strings and variables.
//The main difference is that concatenation uses the + operator, whereas template literals use backticks (` `) and ${}.
//String concatenation means joining two or more strings using the + operator.
//Template literals allow you to insert variables directly inside a string using ${}.


*/
console.log("-----------Strings are immutable-----------------")
 var str1 = "passed"
   str1[0] = "P"   
   console.log("str1 value is : ", str1) // Output is 'passed' bcz oiginal string can not be modified
 
   str1 = str1.toUpperCase()  // it assigns a new string to the variable str1, which is now "PASSED"
   console.log("New string value re-assigned to varible 'str1' : ", str1)

    str1.toLowerCase()// simply result are thrown away as value is not store in variable


console.log("-------length, indexes and at()-------")

var s1 = "We are learning javascript"
console.log("type of s1:",typeof s1 )
//Indexes // Indexing starts from 0
var p1 = "Selenium"
console.log(p1[2]) // string value at index position 2 ----- 'l'

//Indexing starts from 0, while .length counts from 1.
console.log("String value at position '7' : ", p1[p1.length-1]) //Output is 'm'
console.log(p1[20]) // Out of range ...Undefined

//at() accepts negative indexes
var f1 = p1.at(-2)
console.log("Value of f1 is : ", f1)

//Apply loop of string data

for (var val of p1)(

    console.log(val)
)


console.log("---------------Javascript Methods----------------")


console.log("----------------UpperCase and LowerCase Method----------------- ")

//convert the string character to uppercase & lowercase
var v1 = "Learning javasccript is fun"

console.log("String to uppercase : ", v1.toUpperCase()) //LEARNING JAVASCCRIPT IS FUN
console.log("String to lowercase : ", v1.toLowerCase()) //learning javasccript is fun


console.log("----------------Includes method-----------")
//Searching
// Method returns true if ay character or substring is available in target string

var str = "Learning Javascript"
console.log("String includes substring 'ing':", str.includes('ing'))
console.log("String includes substring 'python': ", str.includes('python'))

console.log("------------------Split Method-------------")

//This method splits the string into array of words and split it from spcified delimeters.
//Split a string into substrings using the specified separator and return them as an 
// array.
//@param separator — A string that identifies character or characters to use in separating the string. 
// If omitted, a single-element array containing the entire string is returned.
//@param limit — A value used to limit the number of elements returned in the array.

var str6 = "This is javascript course"

console.log("This is split method : ", str6.split(" ")) //[ 'This', 'is', 'javascript', 'course' ]
var b9= str6.split(" ", 2)
console.log("This is split method with limit : ", b9) //[ 'This', 'is' ]

var str7 = "javascript"
//str7[0].split("")
 

 var char = str7.split("")
console.log(char) 
console.log("----------------startWith and endWith Method-----------------")
//Searching
//Method returns true or false value if output matches string
var url = "https://qa.example.com/checkout?step=2"

console.log("String value starts with : ", url.startsWith("https://")) // true
console.log("String value starts with : ", url.endsWith("step=2")) //true

console.log("----------------IndexOf Method-----------------")
//Searching
//Returns the position of the first occurrence of a substring, or -1 if it is not present.
var h1 = "Javaselenium/String//indexof"
console.log("IndexOf string value : ", h1.indexOf("e"))  // 5
console.log("last Index of string value : ", h1.lastIndexOf("e")) // 24

console.log("----------------Slice Method-----------------")
//Extract value
//slice(start, end) returns the characters from start up to, but not including, end.
//Leave out end to go to the end of the string. Negative numbers count from the end.
const id = "ORD-2026-000451";

console.log("Slice Output is : ", id.slice(0,3)) //
console.log("Slice Output is : ", id.slice(4,8)) // first parametr inedx position at '4', second parameter length upto '8'
console.log("Slice Output is : ", id.slice(9)) // from index 9 to the end
console.log("Slice Output is : ", id.slice(-6)) // last 6 characters
//Negative indexes count from right to left, 
// but slice() always extracts characters from start towards end (left to right). 
console.log("Slice Output is : ", id.slice(-6,-2))

//combine slice and indexOf

var email = "Seemach9322@gmail.com"
var at = email.indexOf("@")
console.log("Index position at chr '@' : ", at)

console.log("Final output is : ", email.slice(1, at))

console.log("----------------Trim Method-----------------")

var data = "   Strings are immutable--in java    "
//Removes the leading and trailing white space and line terminator characters from a string.
console.log("Result is : ", data.trim())
//Removes spaces from the string from start
console.log("Result2 is : ", data.trimStart())
//Removes spaces from the string from end
console.log("Result3 is : ", data.trimEnd())

console.log("----------------padStart/padEnd Method-----------------")
//fill a string to a target length, useful for IDs and aligned report columns.
var invoice = "45"
console.log("Pad start value : ", invoice.padStart(6,"1")) //111145
console.log("Pad end value : ", invoice.padEnd(6,"5")) //455555

console.log("----------------Replace/ReplaceAll Method-----------------")
//replace(search, replacement) replaces the first match only when search is a string. 
// replaceAll replaces every match.
const price = '1,29,000'
console.log("Replace value is : ", price.replace(",", "")) //129,000 ..Replaces the first occurance as a match
console.log("Replace value is : ", price.replaceAll(",", "")) //129000

var template = "Hello Seema Order No has been shipped"

var message = template.replace("Seema", "Anjali").replace("No","#250")
console.log(message)



// Write a Python program to remove all the duplicate characters from the given string. 
console.log("-------")
var b1 = "Learning Java is easy"
var output = ""

for(var char1 of b1){
if(!output.includes(char1)){
   output = output + char1
  } 

}

console.log ("Output is : ", output)


// Write a program to get all the vowels from the given string. 

var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0

for (var b2 of s11){
if (vowels.includes(b2)){

    count = count + 1
}

}
console.log("Total vowels in the string are : ", count)


console.log("-------------------------")
//program to convert all the words in uppercase whose length is even

var str3 = "We are learning javascript with playwrite"
var v1 = ""

var wordArry = str3.split(" ")
console.log(wordArry)

for(var word of wordArry ){
   var a = word.length
   if(a%2==0)
    {
    v1 = v1 + " " + word.toUpperCase()
    }else
    {
        v1 = v1 + " " + word   
    }
}
console.log("Words with uppercase : ", v1)
































// Write a program to get all the vowels from the given string. 

var s11 = "Program to convert all the words in uppercase whose length is even."
var vowels = "aeiouAEIOU"
var count = 0

