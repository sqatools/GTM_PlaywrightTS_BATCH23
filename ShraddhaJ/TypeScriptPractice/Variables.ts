
var name:string="shraddha";
var age:number=23;
var ismarried: boolean=false;
var salary:number=50000;

console.log("Name: " , name);
console.log("Age: " , age);
console.log("Is Married: " , ismarried);
console.log("Salary: " , salary);

var shraddhaDetails :any = {
    name: "shraddha",
    age: 23,
    ismarried: false,
    salary: 50000
}
console.log("Shraddha's Details: " , shraddhaDetails);

var shraddhaDetails2 :{name: string, age: number, ismarried: boolean, salary: number , BloodGroup: string} = {
    name: "shraddha",
    age: 23,
    ismarried: false,
    salary: 50000,
    BloodGroup: "B+"
};
console.log("Shraddha's Details 2: " , shraddhaDetails2);

// create array with different types of values 
var array1 :any=[ 1,3,[2,3,4],"shraddha",true,undefined,null,{a:1},['h','e','l']]
console.log("Array 1: " , array1);
console.log( array1[2][1]);

for(var value of array1){
    console.log(value,typeof value, array1.indexOf(value),array1.lastIndexOf(value) );
}

// Interface is kind of a brochure where we show what type of values it accepts. 
interface userCreds {
    username: string;
    password: string;
    env: string;

}

var user1:userCreds={
    username:"shraddha",
    password:"shraddha@123",
    env:"dev"
}
console.log(user1)

var user2:userCreds={
    username:"shraddha1",
    password:"shraddha@1234",
    env:"qa"
}
console.log(user2)  


function multiplication(num1:number,num2:number): number {

    return num1*num2

}
console.log("Multiplication of 2 numbers: " , multiplication(5,6));

// arrow function to return a value
const addition: any= (n1:number,n2:number):number=>{
    return n1+n2
}
console.log("Addition of 2 numbers: " , addition(5,6));

var square: any = (n: number): number => {
    return n**2
}

var val: any = square(7)
console.log("Square Output :", val)
// Square Output : 49