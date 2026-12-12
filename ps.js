const genButton = document.getElementById("generate");
const genArea = document.getElementById("gen-area");

let items = [];

function genNum(){
   return (parseInt(`${Math.random()*10}`));
};

genButton.addEventListener("click" ,()=>{
    let num = genNum();
    genArea.innerText = num;
  
    
})

























