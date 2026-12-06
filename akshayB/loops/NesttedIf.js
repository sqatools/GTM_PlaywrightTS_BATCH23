var round1='pass'
var round2='pass'
var round3='pass'

if(round1=='pass')
{
    console.log("passed round1")
    if(round2=='pass')
    {
        console.log("passed round2")
        if(round3=='failed')
        {
            console.log("passed round3")
        }
        else
        {
            console.log("failed round3") 
        }
    }
    else
    {
        console.log("failed round2") 
    }
}
else
{
    console.log("failed round1")    
}