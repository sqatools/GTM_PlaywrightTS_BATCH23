//Reverse “Playwright” without changing the original. Bonus: handle emoji correctly.

const reverse=(s)=>[...s].reverse().join("");
console.log(reverse("Playwright"));
console.log(reverse("QA rocks"));
console.log("QA".split("").reverse().join("")===reverse("QA "));

console.log("--------------------")

//Palindrome check
function isPalindrome(text){
const clean=text.tolowwercase().replace(/[^a-z0-9]/g,"")
for(let i=0,j=clean.length-1;i<j;i++,j--){
if(clean[i]!==clean[j]) return false;

}
for(const t of["madam","A man ,A Plan, a canal:Panama","QA tester",""])
    console.log(JSON.stringify,isPalindrome(t))
}