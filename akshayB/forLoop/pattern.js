//WAJSP to print the following pattern
/*
    *
    * *
    * * *
    * * * *
    * * * * *
*/ 
    
// var p='*'
// var temp=""
// for (var i=1;i<=5;i++)
// {
//     for(var j=i;j<=i;j++)
//     {
//         temp=temp+" "+"*"
//     }
//     console.log(temp)
// }

/*
    *       *
    *       * 
    *       *
    *       * 
    * * * * * 
*/


let rows = 5;
let cols = 5;

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    for (let j = 1; j <= cols; j++) {

        if (j === 1 || j === cols || i === rows) {
            pattern += "* ";
        } else {
            pattern += "  ";
        }
    }

    console.log(pattern);
}

/*

    *********
        *
        * 
        * 
        * 
        *  
    ********* 
*/

var row=8
var col=8

for(var i=1;i<=row;i++)
{
    var pat=""
    for(var j=i;j<=col;j++)
    {
        if(i==1)
        {
            pat+="*"
        }
        else
        {
            pat += "";
        }
        if(i==4)
        {
            pat+="*"
        }
        else
        {
            pat += "";
        }
    }
    console.log(pat);
}