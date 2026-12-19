var v1=[4,'Hello',[5,6,7],{a:123,b:156},true];

console.log(v1[1] );
console.log(v1[2],v1[4]);
console.log(v1[2][1]);

console.log("-------------forofloop-------------")
for(var val of v1){
console.log(val);

}
console.log("-------------forinloop-------------")
for(var val1 in v1){

    console.log(val1);
}
console.log("-------------add data in array-------------")
var a=[12,34,45,12];
a.push(30);
console.log("Updated array list :",a);
var b=[20,0,60,40];
b.unshift(100);
console.log("updated array :",b);
console.log("-------------Remove data in array-------------")
var c=[20,0,60,40];
var va12=c.pop();
console.log(va12);
console.log(c);

var c1=[20,0,60,40];
var val34=c1.shift();
console.log(val34);
console.log(c1);
console.log("-------------splice method in array-------------")
var d=[10,30,60,50,70];
d.splice(3,2,100,200);
console.log("Updated array :",d);
d.splice(0,1);
console.log("Updated array :",d);

console.log("------------------")
//include method return true if the value is avaiable in target array
var arr21=[12,34,45,67];
console.log("Arrays value 67:",arr21.includes(67));
console.log("arrays value 100 :",arr21.includes(100));
console.log("-----join method------")
//this method help join array value in string
var arr22=['Lokesh','Bhaskar','Tayade']
var result= arr22.join(" ")
console.log("Result :",result)

console.log("-------SortingtoArray-----")
var arr23=[6,7,8,4,3,1,2]
arr23.sort((a,b)=>a-b)
console.log("SortingArray in Asending order :",arr23)
arr23.sort((a,b)=>b-a)
console.log("SortingArray in Dsending order :",arr23)
console.log("-------Reverse Array-----")
var arr24=[1,2,3,4,5,6]
arr24.reverse()
console.log("Arrays in reverse :",arr24)
var arr25=['Lokesh','Bhaskar','Tayade'];
arr25.reverse()
console.log("Arrays in reverse :",arr25)

console.log("-----slice Method------")
var arr26 = [ 'WaterMelon', 'Banna', 'Mango', 'Apple', 'Hello']
var sort=arr26.slice(1,4)
console.log(" slice method :",sort)

console.log("-------map----")
var arr27=[12,22,34,5,10]
var mul=arr27.map((a)=>a*2)
console.log("Multiplication of MAP :",mul)

console.log("-------filter----")
var mul=arr27.filter((a)=>a%2==0)
console.log("Filter methods :",mul)

console.log("-------Reduce----")
//ading or mutliplication value of array soar into single element
var arr28=[12,34,21,22,45]
var red=arr28.reduce((a,b)=>a/
b)
console.log("Reduce method :",red)