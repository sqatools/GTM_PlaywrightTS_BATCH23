// Write a program to get the longest word from a given string. 

var str = "Playwright makes cross browser testing reliable"
var long_val = ""

var Word_arry = str.split(" ")
console.log(Word_arry)

for (var v1 of Word_arry){
if(v1.length > long_val.length){

    long_val = v1
}

}
console.log("Longest word is : ", long_val)

//Print the length of 'Playwright Testing'

var a1 = 'Playwright Testing'
console.log("String length is : ", a1.length)

//Convert 'Login Page' to upper case and lower case.

var str1 = 'Login Page'
console.log("Upper case : ", str1.toUpperCase())
console.log("Lowercase is : ", str1.toLowerCase())

//Print the first and last character of 'automation'.

var a = "automation"
console.log("First Value is : ", a[0])
console.log("Last value is : ", a.at(-1))

//Remove spaces around ' qa@example.com '.

var b1 = ' qa@example.com '
console.log(b1.trim())  //it will remove the space from both the sides.

var a1 = ' JavaScript Program  '  //remove space from start
console.log("Updated string post trim value from start :", a1.trimStart()) //it will remove the space from the start of the string.
console.log("Trim spaces from end : ", a1.trimEnd()) //it will remove the space from the END of the string.

//Check whether 'Order placed successfully' contains 'success' and 'failed'

var b2 = 'Order placed successfully'
console.log("String contains 'success' : ", b2.includes("success"))
console.log("String contains 'failed' : ", b2.includes("failed"))

console.log("----------------")
//Check whether a URL starts with https:// and ends with /login.

var url = "https://sqatools.in/javascript-string/"
console.log("String starts with : ", url.startsWith("https://"))
console.log("String starts with : ", url.endsWith("string/"))


// 1. Vowels Character count from the given string 
var str1 = "Hello we are Learning JavaScript"

var vowels = "aeiouAEIOU"
var q = 0

for (var a of str1){
if(vowels.includes(a)){
    q = q + 1
}

}
console.log("Output is : ", q)



// 2. write a program to remove duplicate words from given string.
var str2 = "Ram Shyam Rahul Ravi Ram Ravi Rahul"
//output = "Ram Shyam Rahul Ravi"

var p = ""

var str_arry = str2.split(" ")
console.log("String array output : ", str_arry)
for (var value of str_arry){
    if(!p.includes(value)){
        p = p + " " + value
    }
}

console.log("Unique arry value is : ", p)


console.log("----------------------------")

var d = str2.slice(0,20)
console.log("Unique string value is : ", d)






// 3. write a program to server name from given url

url = "https://www.facebook.com"
//output : facebook.com

var h = url.slice(12,24)
console.log(h)