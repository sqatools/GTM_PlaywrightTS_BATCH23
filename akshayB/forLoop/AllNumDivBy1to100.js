// WAJSP to print the number which is divided by 3 and 5 form 1 to 100
var num1=1
var num2=100

for(i=num1;i<=num2;i++)
{
    if(i%3==0 && i%5==0)
    {
        console.log(i)
    }
}