
let UserDetails={
username:'lokesh',
email:'lokeshtayade01@gmail.com',
phone: 68768768778,
address: "Mumbai, Boriwali",
city: 'Mumbai',
home :{
     street1: "Mumbai, Shanti vihar",
        street2: "PIN-786677",
        state : "Maharashtra",
}
}
UserDetails.phone=8180917228,
UserDetails.password='Loke@123'
console.log(UserDetails)
console.log(UserDetails.city)
console.log(UserDetails.home.state)

console.log("-----------------")
var obj2={a:123,b:456,c:789}
delete obj2.a
console.log("Object values :",obj2)

console.log("----------Loop through each value for object---")

for(var k in obj2){
    console.log(k,":",obj2[k])
}
console.log("--------Object Method-------")

var objnew={
emp_id:'1010532',
emp_name:'Lokesh',
emp_salary:40000

}
console.log(Object.keys(objnew))
console.log(Object.values(objnew))
console.log("----Freeze Object Data----")
var arr32={a:200,b:200,c:400}
Object.freeze(arr32)

//  Cannot assign to read only property 'a' of object '#<Object>'
// arr3.a = 200
// console.log(Object.a)
//defreez the object values.

console.log("-----------------------------------")
// Write a program to solve the logic with the help of  object values.

var fruit_price = {Apple: 345, pinepple : 765, mango: 80}
var fruit_putchsed = {Apple: 10, pinepple : 2, mango: 8}
var total_bill=0
for(var k in fruit_price){

    var fruit_name=k;
    var fprice=fruit_price[k]
    var fruit_qunty=fruit_putchsed[k]
    var fruit_bill=fprice*fruit_qunty
    total_bill+= fruit_bill
  console.log(fruit_name,fprice,fruit_qunty,fruit_bill)
}
console.log("Total bill :",total_bill)

console.log("-------seal method----")

var obj3={a:200,b:200,c:300}
Object.seal(obj3)
obj3.a=100
console.log("value of object3 :",obj3)

console.log("------ Generate entries from object -----------")
var obj4={a:100,b:200,c:300,d:500}
var output=Object.entries(obj4)
console.log("Genrated entries :",output)
console.log("check key : c is available :",Object.hasOwn(obj4,'c'))
console.log("check key : W is available :",Object.hasOwn(obj4,'W'))

console.log("---------------------------")
// A program to create the object from an array 

var outputProgram={}
var arr2 = [50,  70,   90,  20,  30,  40]
var arr1 = ['P', 'Q', 'R', 'S', 'T', 'U']
for(var i=0;i<arr1.length;i++){

   outputProgram[arr1[i]]=arr2[i]
   console.log(i,outputProgram)

}
console.log(outputProgram)