/*
Object is a mutuble data type that we can modify it any of point of time
Object stores data in key value format {key : value }
Object does not follow indexing
Object does not allow any duplicate keys, value can be duplicate.
*/



var UserDetails = {
    username: 'Seema',
    email: 'Seemach9322@gmail.com',
    phone: 9850084686,
    address: 'Mumbai, Borivali',
    city: 'Mumbai'
}

console.log(UserDetails.email) //Seemach9322@gmail.com
console.log("city name is : ", UserDetails['city'])

//==============Add or update data to the existing object==================

UserDetails.phone = 9856564686
UserDetails.password = 'Seema@123'

console.log(UserDetails)

/*
{
  username: 'Seema',
  email: 'Seemach9322@gmail.com',
  phone: 9856564686,
  address: 'Mumbai, Borivali',
  city: 'Mumbai',
  password: 'Seema@123'
}
*/
//======================Assign Nested object to existing object========================

var object2 = {
  username: 'Seema',
  email: 'Seemach9322@gmail.com',
  phone: 9856564686,
  address: 'Mumbai, Borivali',
  city: 'Mumbai',
  password: 'Seema@123',
  home: {
   street1: "Mumbai, shanti vihar",
   street2: "PIN-401202"

  }

}

console.log("Updated object value is : ", object2.home.street1) //Mumbai, shanti vihar


//=====================Delete object property==========================

var object3 = {a:120, b:190, c:250}
delete object3.a
console.log(object3)   //{ b: 190, c: 250 }

//======================Loop through each value of object========================

for (var k in object3){
    console.log(k, object3[k])

}


console.log("----------------------Object methods--------------------")

//Keys and values are two important methods of object.
// This method will return arrays of keys and values.

var object4 = {
emp_id: 'emp_2591',
salary : 50000,
role : 'QA'
}

console.log(Object.keys(object4))    // [ 'emp_id', 'salary', 'role' ] Object.keys is a method to get keys of object
console.log(Object.values(object4)) // [ 'emp_2591', 50000, 'QA' ]  Object.values is a method to get values of object

console.log("--------------------Freeze object data----------------------")
//Object.freeze() is a method.

 var object5 = {a:34, b:56, c:78}
 Object.freeze(object5)  //Object.freeze() method freezes an object. A frozen object can no longer be changed; freezing an object prevents new properties from being added to it, existing properties from being removed, prevents changing the enumerability, configurability, or writability of existing properties, 
 //and prevents the values of existing properties from being changed.   

 //object5.a = 500
 //console.log(Object.a)


 console.log("--------------------Loop through each value of object--------------------")
 //for...of is used to access the actual values.
 //for...in is used to access the keys (property names or indexes).


 console.log("--------------------Gnerate Entries from object--------------------")
 // Object.entries() method help us to get the array of key value pairs from an object. It returns an array of arrays, 
 // where each inner array contains a key-value pair from the object.

 var obj4 = { a:123, b:345, c:560, d:910, e:350 }
  var updatedObj = Object.entries(obj4)
  console.log(updatedObj) //[[ 'a', 123 ],[ 'b', 345 ],[ 'c', 560 ],[ 'd', 910 ],[ 'e', 350 ]]


  console.log("--------------------Seal object data--------------------")
  //Object.seal() method seals an object, preventing new properties from 
  //being added to it and marking all existing properties as non-configurable. 
  // but we can update the existing key value pair of object.

 var obj5 = {apple: 190, banana:120, carraot: 60}
 Object.seal(obj5)
 obj5.apple= 250
 console.log(obj5) //{ apple: 250, banana: 120, carraot: 60 }
 //obj5.watermelon= 450 // Cannot add property watermelon, object is not extensible
 //console.log(obj5) 


 console.log("-------------------------has own() method--------------------")
 // has own : method : check whether the given key is available in the target object or not.
  var obj6 = {role1: 'QA', role2: 'BA', role3: 'Dev'}
  console.log(Object.hasOwn(obj6, 'role2')) // true
  console.log(Object.hasOwn(obj6, 'role4')) // false


  // A program to create the object from an array.

  var arry1 = [30, 40, 50, 60, 70]
  var arry2 = ['A', 'B', 'C', 'D', 'E']

  var obj1 = {}

  for (var i=0; i<arry1.length; i++ ){
      
    obj1[arry2[i]]=arry1[i]
    console.log(obj1)
      

  }

  //Write a program to create the object from the given string.

  var str2 = "Hello, we are learning javascript programming fundamentals"
  var updatedStr2 = str2.split(" ")
  var obj3 = {}
   for (var i=0; i<updatedStr2.length; i++){
      obj3[updatedStr2[i]]=updatedStr2[i].length
       console.log(obj3)

   }

   /*
   {
  'Hello,': 6,
  we: 2,
  are: 3,
  learning: 8,
  javascript: 10,
  programming: 11,
  fundamentals: 12
}
*/

//