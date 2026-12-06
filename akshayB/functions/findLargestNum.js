//Write a function that accepts three numbers and returns the largest number.

function findLargestNum(n1,n2,n3)
{
    if(n1>n2 && n1>n3)
    {
        console.log("n1 is greatter number")
    }
    else if(n2>=n1 && n2>=n3)
    {
        console.log("n2 is greatter number")
    }
    else if(n3>=n1 && n3>=n2)
    {
      console.log(" n3 is greatter number")
    } 
    else
    {
        console.log("all number are same or equles")
    }
}

const num=findLargestNum(10,30,30)