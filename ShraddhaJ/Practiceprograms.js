// vowels characters count from the given string

var str1= " Hello we are Learing Javascript";
var count=0;
var vowels="aeiouAEIOU";
for(var i=0;i<=str1.length;i++){
    if(vowels.includes(str1[i])){
        count++;
    }
}
console.log(count)

// write a program to remove duplicate words from given string

var str2="Ram Shyam Rahul Ravi Ram Ravi Rahul"

var Uniqwords =[];
var words= str2.split(" ")
for(var Word of words)
{
   if ( !Uniqwords.includes(Word))
   {
 //Uniqwords.push(Word)
 Uniqwords= Uniqwords+ Word+" "
     
   }
}
//console.log(Uniqwords.join(" "))
console.log(Uniqwords)


//write a program to reverse the given string

var str3="Hello we are learning Javascript"
var revstr="";  




for(var i=str3.length-1;i>=0;i--){
    revstr+=str3[i]
}   


console.log(revstr)

// write a program to server name from the given url

var url="https://www.google.com/search?q=javascript&oq=javascript&aqs=chrome..69i57j0i433i512l2j0i512l3j0i433i512j0i512l2.1234j0j7&sourceid=chrome&ie=UTF-8"
var serverName=url.split("//")
console.log(serverName)