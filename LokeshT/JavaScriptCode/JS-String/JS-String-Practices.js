var username="Lokesh";
var age="24";
var email="lokeshtayade2410@gmail.com";

var result=`My name is ${username}, My age is ${age}, My email is ${email}`;
console.log(result);

console.log("---------------------Apply loop data");

var s4="learninng javaScript";
console.log(s4,s4.length);
console.log("------------------------String with an oprator--------------------");
for(var i in s4) {
console.log(i,s4[i]);
}
console.log("----String methods----");
var s5="Learnig JavaScript For Fun";
console.log("Upper case string is : ",s5.toUpperCase());
console.log("Lowercase String :",s5.toLowerCase());
console.log("------------------------TrimeMethod--------------------");
var trim="        good morning      ";
console.log(trim.trim());
console.log(trim.trimStart());
console.log(trim.trimEnd());
console.log("------------------------include--------------------");
var str1="Indain is very good country";
console.log(str1.includes("good"));
console.log(str1.includes("bad"));
console.log("-----------------------Index of--------------------");
var str2=" Lokesh Tayade";
console.log(str2.indexOf('T'));
console.log(str2.indexOf('q'));
console.log("-----------------------Slice Mnethod--------------------");
var str3=" Lokesh Tayade";
console.log(str3.slice(0,4));
console.log(str3.slice(2,-2));
console.log(str3.substring(0,7));
console.log("-----------------------Split Mnethod--------------------");
var str5="Okey india is best country in word";
var result2=str5.split(" ");
console.log(result2[2]);
console.log("-----------------------replace Method--------------------");
var strR="good morning, how are you?";
var result= strR.replace("morning","evening");
console.log(result);
var strk="good morning, good how are you?";
console.log(strk.replaceAll("good","evening"));
console.log("-----------------------repeate Method--------------------");
var strl="Lokesh ";
console.log(strl.repeat(5));
console.log("-----------------------GET ASCII value of character--------------------");

console.log("A",str1.charCodeAt(0));
console.log("B",str1.charCodeAt(1));
temp="";
for(var i=65;i<=90;i++){
temp=temp+" "+String.fromCharCode(i);
console.log(temp);

}