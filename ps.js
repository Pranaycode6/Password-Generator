const genButton = document.getElementById("generate");
const genArea = document.getElementById("gen-area");

let items = [  
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z" , "1" , "2" ,"3" , "4" ,"5","6","7","8","9","10"
];

function genNum() {
   
     let combineArray  = [];
    for (let i = 0; i < 11; i++) {
        let value =  Math.floor(Math.random() * items.length);
        let num = items[value]; 
        combineArray[i] = `${num}`
    }
      genArea.innerText = (combineArray[0]+combineArray[1]+combineArray[2]+combineArray[3]+combineArray[4]+combineArray[5]+combineArray[6]+combineArray[7]+combineArray[8]+combineArray[9]+combineArray[10]);
      


}
genNum();


genButton.addEventListener("click", () => {
    
genNum();
      


          
        
    


});



