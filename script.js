const input = document.getElementById("input");
const generate = document.getElementById("generate");
const copy = document.getElementById("copy");

function passwordGenerator(){
    let arr = "abcdefghij1234567#@()_!<";
    let ans = "";
    // console.log(arr.length)
    // console.log(Math.random()*24);
    
    for(let i=1;i<=10;i++){
      const random = Math.floor(Math.random()*24);
      console.log(random)
      ans+=arr[random];
      console.log(ans)
    }
    input.value = ans;
}
function copied(){

    navigator.clipboard.writeText(input.value)
    .then("Copied")
    .catch("Failed to copy")
    alert("copied");
}
generate.addEventListener("click",passwordGenerator);
copy.addEventListener("click",copied);