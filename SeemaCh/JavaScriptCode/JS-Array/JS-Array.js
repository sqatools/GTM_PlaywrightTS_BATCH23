
console.log("----------------------------Create Array----------------------------------")
//Ways to create arrays
console.log(Array.of(5)) //[ 5 ]
console.log(new Array())    //Array create empty slot..[ <1 empty item> ]
console.log(new Array(3).fill(0))  //[ 0, 0, 0 ]
console.log(Array.from("JS")) //[ 'J', 'S' ]
console.log(Array.from({length:5},(_, i)=> i+1)) //[ 1, 2, 3, 4, 5 ]
//Prefer literals, Array.of or Array.from({ length: n }, fn).


console.log("----------------------------Reading Elements with IndexOf & at()----------------------------------")

console.log(["Seema","Pooja","Rashi"].indexOf("Pooja")) // 1...Index position of array element
console.log([1,2,3].at(-1)) // Output : 3 ..Find last element of array
console.log([11,12,13,14,15].length-1) // 4.. another way to find last element of an array



// Write a program to get even numbers from an array. 
var arr1 = [40, 50, 62, 76, 43]

var b = ""
for (var a of arr1){
    if(a%2==0){

        b = b + " " + a
    }
}

console.log(b)


// Write a program to get square of all the numbers from an array. 
var arr1 = [40, 50, 62, 76, 43]
var a1 =""

for (var square of arr1){
    a1 = square**2
}

console.log(a1)

//Create an array of 5 city names, print the first, the last (with at) and the total count.

var arry5 = ["Mumbai", "Banglore", "Jaipur", "Jodhpur", "Udaipur"]

var FirstName = arry5[0]
console.log("first city name is : ", FirstName)
var LastName = arry5.at(-1)
console.log("last city name is : ", LastName)
console.log("Total Count is : ", arry5.length)

console.log(arry5[0], arry5.at(-1), arry5.length)

//Start with an empty array log. Push “start”, “step 1” and “step 2”, remove the 
// last item with pop, add “init” at the beginning, and print the array.

var log = []
log.push("Start","Start 2","Start 3")
log.pop()
log.unshift("init")
console.log(log)

//Create an array of the squares of 1 to 10 using Array.from.
//Array.of or Array.from({ length: n }, fn).

var square = Array.from({length: 10},(_, i) => (i+1)**2 )
console.log(square)

//Write lastN(arr, n) that returns the last n items without changing the array, 
// and returns the whole array if n is larger than its length.

function lastN(arr,n){
     return n>=arr.length ? [...arr]: arr.slice(-n)

}

var arry2 = [1,2,3,4,5,6]
console.log(lastN(arry2, 3),lastN(arry2,10),arry2)

console.log("-----Important Array Methods-----")

//concat() → Combines two or more arrays.
//copyWithin() → Copies part of an array to another location in the same array.

console.log("----------------------------push()----------------------------------")

// It's an array method used to "ADD" element at end of the array.
// It returns new length of an array.

var arr2 = [1,2,3,4,5]
arr2.push(6)
console.log("Updated arr2 : ", arr2) //Updated arr2 :  [ 1, 2, 3, 4, 5, 6 ]

console.log("----------------------------unshift()----------------------------------")
// Unshift method "ADD" element at the start of the array.
// It returns new length of an array

var arr3 =[11.12,19,20,16]
arr3.unshift(21)
console.log(arr3)  //updated arry : [ 21, 11.12, 19, 20, 16 ]

console.log("----------------------------shift()----------------------------------")
// shift method "Remove" the first element of an array
// It returns removed value of an array

var arr4 = ["Seema","Rohit","Dev","Minu","Anna"]
console.log(arr4.shift(),arr4)     //Seema [ 'Rohit', 'Dev', 'Minu', 'Anna' ]

console.log("----------------------------pop()----------------------------------")
// Pop removes last element of the array
// It returns removed value of the array

var arr5 = [2,4,6,8,10,12]
console.log(arr5.pop(), arr5)  //12 [ 2, 4, 6, 8, 10 ]

console.log("----------------------------slice()----------------------------------")
/*
--> slice() --> It creates new array but does not modify the original array.
--> Creates a shallow copy.: extracts elements but preserves the original array.
--> it creates seperate array but their object elements refer to the same objects in memory as for the original array.
--> It does not modify the original array while extracting the elements. 
--> Any modifications in new array, it will affect the original array.
 
 */

const users = [{ name1 : "Seema" },{ age: 25}]

const NewUsers = users.slice() // Two separate arrays, but their object elements refer to the same objects in memory.

NewUsers[1].age=35   //By modifying object element in new array will lead modifications in original array as well
console.log(users, NewUsers) //

// [ { name1: 'Seema' }, { age: 35 } ] [ { name1: 'Seema' }, { age: 35 } ] //age object modified for both arrays



console.log("------------------------------------structuredClone()----------------------------------")

/*
--> structuredClone() → Creates a deep copy for supported values.
--> It creates a new array and copies all elements of the original array to the new array.
--> Any modifications in new array objects do not affect original array.
--> Original array remains unchanged because structuredClone() creates separate "deep" copies of the objects too.
*/

var employee= [{name2 : "Nanda"},{salary : 90000}]
var updated = structuredClone(employee) // 
// This time, the original array remains unchanged because structuredClone() creates separate 
// copies of the objects too

updated[1].salary = 150000
console.log(employee, updated)
//[ { name2: 'Nanda' }, { salary: 90000 } ] [ { name2: 'Nanda' }, { salary: 150000 } ]
//Original array object element remain unchanged

console.log("---------------splice------------")

//splice() is used to add, remove, or replace elements in an array. It modifies the original array.
//splice() → Modifies the original array.
//splice(start, deleteCount) → Remove elements.
//splice(start, 0, newElement) → Add elements.
//splice(start, 1, newElement) → Replace an element.

var arry11 = [2,4,5,6,8,6,10]
var arryNew = arry11.splice(2,4,2)
console.log(arry11, arryNew)




var NewArry = [40, 50, 62, 76, 43]
square(40)                                                                                             



[40, 50, 62, 76, 43]


//write a program to get all the positive numbers at the bigining of the 
// array and negative numbers at the end of the array. use push & shift method   
var arrC = [5,-7,8,-9,1,-3,4]

result = []

for ( i=0; i<arrC.length ;i++){
     if(arrC[i]>0){
      result.unshift(arrC[i])
     }else if(arrC[i] < 0){

        result.push(arrC[i])
     }

    }

    console.log(result)
    


    var arrC = [5,-7,8,-9,1,-3,4]

    var f = []

    for (var num of arrC){
      if (num>0){
         f.unshift(num)
        }else if(num<0){
          f.push(num)

        }

    }
    console.log(f)


    //write a program to get second max value from array

    var arr = [5,17,8,19,1,13,4]
     var largest = ""
     var secondLargest = ""

     for (i=0; i<arr.length; i++){
        if(arr[i]>largest){
            secondLargest = largest
            largest = " " + arr[i]
        }else if (arr[i]>secondLargest&&secondLargest<largest){

            secondLargest = " " + arr[i]
        }
     }
     console.log("largest value is :", largest)
     console.log("second largest value is :", secondLargest)
