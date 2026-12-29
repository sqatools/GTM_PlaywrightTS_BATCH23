/*
- Object object is a mutable data type that we can modify at any point in time. 
- Object stores data in key-value format.  {key : value}
- Object does not follow indexing. 
- Object does not allow any duplicate keys. Value could be duplicate. 

*/


let UserDetails = {
    username : 'Rahul',
    email : 'rahul@gmail.com',
    phone: 68768768778,
    address: "Mumbai, Boriwali",
    city: 'Mumbai',
    home: {
        street1: "Mumbai, Shanti vihar",
        street2: "PIN-786677",
        state : "Maharashtra",
    }
}

console.log(UserDetails)
console.log(UserDetails.home.street1)
/*

{
  username: 'Rahul',
  email: 'rahul@gmail.com',
  phone: 68768768778,
  address: 'Mumbai, Boriwali',
  city: 'Mumbai'
}
  */

// get value from object using keys.
console.log("City name :", UserDetails.city) // Mumbai

// get object value using brackets.
console.log("Email Address :", UserDetails['email']) // rahul@gmail.com


console.log("---------------------------------")
// Add or update data to existing object
UserDetails.phone = 9999888877
UserDetails.password = 'User@12345'


console.log(UserDetails)

console.log("----------------------------------------")
var object2 = {a: 123, b: 456, c: 789}
delete object2.a
console.log("Object valued :", object2) // { b: 456, c: 123789 }

console.log("Object valued values :", object2) // { b: 456, c: 123789 }

console.log("------------Loop through each value of object ----------------")

for(var k in object2) {
    console.log(k, ":", object2[k])
}


console.log("---------------Object methods --------------------")
// keys and values : this method will return arrays of keys and values.
var objNew2 = {
    emp_id : 'emp_id_AZRwe',
    salary : 50000,
    emp_name : 'John345'

}

console.log(Object.keys(objNew2)) // [ 'emp_id', 'salary', 'emp_name' ]
console.log(Object.values(objNew2)) // [ 'emp_id_AZRwe', 50000, 'John345' ]

console.log("---------------------Freeze object data -------------------")
var arr3 = {a: 345, b : 789, c: 989}
Object.freeze(arr3) // once the entry is frozen, then here we cannot extend it, we cannot update it, we cannot 


//  Cannot assign to read only property 'a' of object '#<Object>'
// arr3.a = 200
// console.log(Object.a)
//defreez the object values.

console.log("-----------------------------------")
// Write a program to solve the logic with the help of  object values. 

var fruit_price = {Apple: 345, pinepple : 765, mango: 80}
var fruit_putchsed = {Apple: 10, pinepple : 2, mango: 8}

var total_bill = 0
for(var k in fruit_price) {
    
    var fruit_name = k
    var fprice = fruit_price[k]
    var fruit_quant = fruit_putchsed[k] 
    var fruit_bill = fprice * fruit_quant
    total_bill += fruit_bill
    console.log(fruit_name, fruit_quant, fprice, fruit_bill)
}

console.log("Total bill :", total_bill)


console.log("------------------------------------------")
// seal method : seal method will not allow to add new key-value pair to the object, 
// but we can update the existing key-value pair.
var obj3 = {a: 123, b: 456, c: 789}
Object.seal(obj3)
obj3.a = 200
console.log(obj3) // { a: 200, b: 456, c: 789 }

// try to add new key value pair
// obj3.d = 50
// console.log("obj3 :", obj3)
// TypeError: Cannot add property d, object is not extensible


console.log("------ Generate entries from object -----------")
// Entries : Help us to get the array of key-value pairs from the given object. 
var obj4 = {a: 123, b: 456, c: 789, d: 78, e: 34}
var output = Object.entries(obj4)
console.log("output :", output)
// output : [ [ 'a', 123 ], [ 'b', 456 ], [ 'c', 789 ], [ 'd', 78 ], [ 'e', 34 ] ]



console.log("-------------------")
// has own : Method: Check whether the given key is available in the target object or not. 
var obj5 = {a: 123, b: 456, c: 789, d: 78, e: 34, f: 67, g: 99}
console.log("Check key : C is available in the object :", Object.hasOwn(obj5, 'c')) // true
console.log("Check key : W is available in the object :", Object.hasOwn(obj5, 'w')) // false

console.log("---------------------------")
// A program to create the object from an array 
var outputProgram = {}
var arr2 = [50,  70,   90,  20,  30,  40]
var arr1 = ['P', 'Q', 'R', 'S', 'T', 'U']
for(var i=0; i<arr1.length; i++) 
    {
        outputProgram[arr1[i]] = arr2[i]
        console.log(i, outputProgram)
    }

console.log(outputProgram)


//1. write a program to Create an object from the given string. 
var str2 = "Hello, we are learning JavaScript programming fundamentals. "
/*
1. split the words with space
2. apply loop array to get each word.
3. get length of word and store as value, word as key,

/*
output = {'Hello': 7,
    'we' : 2,
    'are' : 3,
    'learning' : 8
    ...
}
*/