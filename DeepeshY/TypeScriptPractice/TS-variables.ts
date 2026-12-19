var a: number = 20
var b: string = "Hello we are learning TypeScript"

// b = 30
// console.log(b)

var c:number = 200
var d:number = 300
console.log("compare c == d :", c == d)
// compare c & d : false

var e:boolean = true
console.log(e)

console.log("-------------------------")
// declare array in typescript
// var cities: string [] = ["Pune", "Mumbai", "Bangalore", "Chennai", 345, 678]
// console.log(cities)
// Type 'number' is not assignable to type 'string'


// create array with different types of values 
var NumValues:any = [5678, 
                    "Hello", 65675, [5, 6, 7], 
                    true, undefined, null,
                    {a: 123}, ['h', 'e', 'l']
                    ]
console.log(NumValues)

for(var val of NumValues) {
    console.log(val)
}



console.log("--------------- Objects ----------------")
// variable object data types
var UserDetails: {
    username: string
    password: string
    email : string
    phone: number
    salary : number
    age : number
} = {
    username: "John",
    password: "user@1234",
    email : "john@gmail.com",
    phone: 7897987897,
    salary : 60500,
    age : 45
}

console.log(UserDetails)

console.log("----------------------")


const EmployeeInfo: any = {
    username: "John",
    password: "user@1234",
    email : "john@gmail.com",
    phone: 7897987897,
    salary : 160500,
    age : 55
}

console.log(EmployeeInfo)

console.log("------------- interface -----------")
// Interface is kind of a brochure where we show what type of values it accepts. 
interface UserCreds {
    username: string
    password: string
}



const user1: UserCreds = {
    username: "user1@gmail.com",
    password: "User@12345"
}
console.log(user1)

const user2: UserCreds = {
    username: "user2@gmail.com",
    password: "User@12345"
}
console.log(user2)

const user3: UserCreds = {
    username: "user3@gmail.com",
    password: "User@12345"
}
console.log(user3)


console.log("----------- Functions and Their Properties -----------")
function addition(n1: number, n2: number, n3: number): void {
    console.log("Addition :", n1+n2+n3)
}


addition(60, 70, 80)

addition(60, 50, 400)


// arrow function to return a value
var square: any = (n: number): number => {
    return n**2
}

var val: any = square(7)
console.log("Square Output :", val)
// Square Output : 49