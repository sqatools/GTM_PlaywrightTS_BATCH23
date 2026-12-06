//WAJSP to verify the given number is prime or Not.

var num=7
var prime=true

for (var i=2;i<num;i++)
{
     console.log(i)
    if(num%i==0)
    {
        prime=false
        console.log("given number is not prime number")
       
    }
    else
    {
        console.log("given number is prime number")
    }
    break
}
