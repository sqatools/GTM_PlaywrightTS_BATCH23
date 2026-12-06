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

