var a:number = 10
var b:string = "we are learning typescript"

console.log(a)

var numvalues = [1,2,3,4,5]
console.log(numvalues)
for(var num of numvalues){
    console.log(num)
}

var userdetails: {
    name: string,
    age: number,
    email: string
} = {
    name: "Sridhar",
    age: 25,
    email: "test@test.com"
}
console.log(userdetails)

function addNumbers(num1:number, num2:number){
    console.log(num1 + num2)
}

addNumbers(10,20)