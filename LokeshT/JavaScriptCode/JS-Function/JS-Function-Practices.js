function addition(n1,n2){
    var z=50;
    console.log("Addition",n1+n2);
}
addition(40,50);
//pass by value referance
var x=200;
var y=300;
addition(x,y);
console.log("----------");
var p=100;
for(var q=1;q<=10;q++){
p+=100;
addition(p,q);
}
console.log("--------------------------------------")
// Program to get all the even numbers from an array. 
function getEven(arr1){
for(var a of arr1){
if(a%2==0){
    console.log(a);
}
}
}
var arr1=[3, 6, 7, 1, 8, 22, 12, 15];
getEven(arr1);
console.log("-------------------------------------")
function get_factorial(num=5){
var fact=1;
for(var i=num;i>=0;i++){
    fact=fact*i;
    console.log('factorial  of ${num}:',fact);
}
}

function multiplication(m1,m2){
    return m1*m2;
}
var result = multiplication(30, 4)
console.log("output :", result)

console.log("-----------------------------------")
// Write a program to get the sum o
// if all the values from 1 to 10. 

function getsum(){
var sum=0;
for(var i =1;i<=10;i++){
sum=sum+i;

}
return sum;
}
console.log("sum is :", getsum());

console.log("----------------------------")
//function call inside fucnction

function add(v1, v2) { return v1+v2 }
function multi(v1, v2) { return v1*v2 }
function divide(v1, v2) { return v1/v2 }
function subtract(v1,v2) { return v1-v2 }

function calculator(_value1, _value2, operation)
{
if(operation==1){
console.log("Addition : ",add(_value1,_value2));
}else if(operation==2){
    console.log("multi :",multi(_value1,_value2));
} else if(operation==3){
console.log("division :",divide(_value1,_value2));

}else if(operation==4)
console.log("substraction :",subtract(_value1,_value2));
}

calculator(5,3,1);
calculator(4,6,2);
calculator(10,2,3);
calculator(15,10,4);

console.log("--------------------------------------")
var msgResult=(param)=>{
 console.log(`Hello ${param}, good morning`);

}
msgResult("Jhon")

var square=(_n) => {
    console.log("square of n:", _n**2)
}
square(30);

console.log("---------------------------")
export function callbackfunction(n,func){
    func(n)
}

function get_cube(n){
console.log(`Cube of ${n} :`, n**3);

}