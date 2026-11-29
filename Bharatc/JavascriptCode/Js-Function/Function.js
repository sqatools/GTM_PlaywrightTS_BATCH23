function addd(n1,n2){

    console.log("the addition of two values are:-",n1 + n2)
}

addd(40,40)

addd(89,40)


//WPTE find the even number in arrays usining Function

function geteven(arr){

    for(var val of arr){
if(val%2==0){

    console.log(val)
}

    }
}

//declaring arrays
var arr1=[1,2,34,5,6,7,8,9,10,11,22]
geteven(arr1)




console.log("-----------factorial program-----------------")
//factorial
export function getfactorial(num=5){
   var fact=1
for(var i=1;i<=num;i++){

    fact=fact*i
}}
