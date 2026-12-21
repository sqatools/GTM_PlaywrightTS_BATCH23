console.log("----------------------------Includes()----------------------------------")
//Includes method return true if provided value is available in target array

 var arry9 =[2,4,5,6,7,8]
 console.log("Value of array is : ", arry9.includes(6))

 console.log("---------------Join Method----------------")

 //This method help us to join the array values into string.

 var arr3 = ['We', 'are', 'learning', 'javascript', 'programming']
 console.log("Value of arr3 is : ", arr3.join(" "))

 var arry2 = ["a","b"]
 console.log(arry2.join("")) //ab


 console.log("-------------------Sorting Method------------")
 // sorting method sort the array in ascending or decending order
 var arry4 = [2,5,9,6,4,8,1] 
 var result = arry4.sort() //(a,b)=>a-b by default sorting in be in ascending order
 console.log(result) // [1, 2, 4, 5,6, 8, 9]

 // Soting in descending order

 var result2 = arry4.sort((a,b)=> b-a)
 console.log(result2)   //[9, 8, 6, 5,4, 2, 1]

 var arry3 = [5,8,6,1,9,3,2]
 arry3= arry3.toSorted()      //toSoted method does not mutate original array instaed it creates new array
console.log("Sort array value is : ", arry3)

var arry11 = [55,77,99,22,21,11]
 arry11.sort()   // sort method mutates the oroginal array
 console.log(arry11)  

 var arry12 = [5,-7,8,-9,1,-3,4]
 arry12 = arry12.toSorted().reverse()
 console.log("Updated value of array is : ", arry12)

 const originalArry = [1,6,7,9,5]
 const updatedArry= originalArry.toSorted()  // create new array without mutating original array
  console.log(originalArry, updatedArry)  // [1, 6, 7, 9, 5] [1, 5, 6, 7, 9]

 const SameArry = originalArry.sort()   //[ 1, 5, 6, 7, 9 ] // mutates the original array and returns the same array
 console.log(originalArry, originalArry===SameArry,originalArry===updatedArry)  // [1, 5, 6, 7, 9] true false
 
 console.log("----------------Reverse the array values-------------------")

 var arry5 = [1, 2, 3, 4, 5]
 console.log("Reverse Value of arry5 is : ", arry5.reverse()) //[ 5, 4, 3, 2, 1 ]

 var arry6 = ["Mumbai", "Banglore", "Jaipur", "Jodhpur", "Udaipur"]
 arry6.reverse()
 console.log(arry6) //[ 'Udaipur', 'Jodhpur', 'Jaipur', 'Banglore', 'Mumbai' ]

 var arry7 =["Javascript"]
 var b = arry7[0].split("") //split the string into array of characters
 console.log(b.reverse()) //['t', 'p', 'i', 'r','c', 's', 'a', 'v','a', 'J']


 console.log("----------------------------Slice Method----------------------------------")
 const arry8 = ['Mumbai', 'Banglore', 'Jaipur', 'Jodhpur', 'Udaipur']
 const result2 = arry8.slice(1,4)
 console.log(arry8, result2) // [ 'Banglore', 'Jaipur', 'Jodhpur' ]


 console.log("----------------------------Map() Function----------------------------------")
 // The 'map' function applies to another function. it calls and update the array values
 // the map function applies only to arrays.
 var arry9 = [2,4,5,9,11,22.44,]
 var result3 = arry9.map((n)=>n*2)
 console.log(result3)   //[ 4, 8, 10, 18, 22, 44.88 ]


 console.log("--------------------Filter() Function-----------------------")
 //Filter function help us to filter out the values from an array

  var filterResult = [2,4,5,9,11,22.44,]
  var result4 = filterResult.filter((b)=>b%2==0)
  console.log(result4)  //[ 2, 4 ]

  console.log("-------------------Reduce() function---------------------------")
  // Reduce function help us to generate one single output
  // for example add all the values of the array OR multiplication of all the values of array

  var arry10 = [3,6,9,15,20,23]
  var result6 = arry10.reduce((p,q)=>p+q) //
  console.log(result6)   //76
