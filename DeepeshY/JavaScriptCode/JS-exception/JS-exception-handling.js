// Exception handling helps us to handle the unexpected error while executing the program, right? 
// First, to avoid a sudden, immediate stop while executing the program, we can use exception 
// handling to handle the error and continue the execution of the program.

/*
var a = 20
var c = a + b
console.log(c)

console.log("Program executed successfully")
// ReferenceError: b is not defined
*/

function exception_try_except() {
    try {
        var a = 20
        var c = a + b
        console.log(c)
    } catch(err){
        console.log("Error name :", err.name)
        console.log("Error Message :", err.message)
        console.log("Error trace :", err.stack)
        console.log("Program failed due to exception")
    }
    
}

// exception_try_except()
// console.log("Program executed successfully")


console.log("--------------- exception with finally -----------------")
// The `finally` block, or `finally` code block, is always going to execute whether there 
// is an exception or no exception in the code. 
function exception_try_except_finally() {
    try {
        var a = 20
        var b = 30
        var c = a + b
        console.log(c)
    } catch(err){
        console.log("Error name :", err.name)
        console.log("Error Message :", err.message)
        console.log("Error trace :", err.stack)
        console.log("Program failed due to exception")
    } finally  {
        // This particular block will always execute. 
        console.log("Finally block executed")

    }
}


function exception_try_except_throw_exception() {
    var a =25
    var b = 30
    var c = 45
    var d = 55
    try {

        if (a > 20) {
            throw new Error("Values is not supported")
        }
        console.log("addition  :", a+b+c+d)


    } catch(Error) {
        console.log("Error Name :", Error.name)
        console.log("Error Message :", Error.message)

    }
}

//exception_try_except_throw_exception()
// Write a program to check the username and password provided by the user. It is a valid user or not. 
var username = "admin"
var password = "admin123"


function login(user, passwd) {
    try {
        if(user == username && passwd == password) {
            console.log('login successful')    
        } else {
            throw new Error("Invalid credentials")
        }
    } catch(error) {
        console.log("Error Message :",  error.message)

    }
}

//login("admin", "admin123") // login successful
login("admin", "admin12356")