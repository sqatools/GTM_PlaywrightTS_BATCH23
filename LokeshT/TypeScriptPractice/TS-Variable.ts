var a:number=10;
var b:String="Learing java programe"
console.log(b)

var c: number=45
var d:number=67;
console.log("compare c==d",c==d)

console.log("-------------------------")

var numvalues:any=[5678, "Hello", 65675, [5, 6, 7],  true, undefined, null,  {a: 123}, ['h', 'e', 'l']]
console.log(numvalues);
for(var val of numvalues){

    console.log(val);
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


console.log(UserDetails)


console.log("------------- interface -----------")
// Interface is kind of a brochure where we show what type of values it accepts. 

interface UserCreds{
username:String
password:String

}
const user1 :UserCreds={
    username:"lokeshtayade01@gmail.com",
    password:"Lok@123"
}
const user2 :UserCreds={
    username:"lokeshtayade2410@gmail.com",
    password:"Lok@1235"
}

console.log("----------- Functions and Their Properties -----------")

function addition(n1:number,n2:number,n3:number): void{
 console.log("Addtion",n1+n2+n3)
}

addition(12,23,45)

//arraow function
var square : any =(n:number):number=>{
return n*2
}

var val:any=square(7)
console.log("square of value",val)