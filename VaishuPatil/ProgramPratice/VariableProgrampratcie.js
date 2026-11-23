// First Program

/* Declare a variable testerName with your name 
and a variable experienceYears with a number, then print both */

let Username = "Vaishu Patil"
let YearOfExperinces = 4

console.log ("The Username is :", Username)
console.log ("The YearOfExperince is :" , YearOfExperinces)


console.log ("========================================================")


// Second Program

/* Reassign a let variable
 Create browser with the value 'chromium',
 print it, change it to 'firefox' and print it again. */

 let browser = "Chromium"

 console.log ("The Browser is :" , browser)

 browser = "Firefox"

 console.log ("The Reassigned browser is :", browser)


 // Third Program

 /* Constants cannot be reassigned
Store a base URL in a const, then try to reassign 
it inside try/catch and print the error message */

const baseURL = "www.example.com"

try {

    baseURL = "www.example2.com"
}
catch (error){

    console.log("Error: " , error.message)
}

console.log ("Base URL is :" , baseURL)






