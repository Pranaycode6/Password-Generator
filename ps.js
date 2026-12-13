const genButton = document.getElementById("generate");
const genArea = document.getElementById("gen-area");

let items = [  
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"
];

function genNum() {
    return Math.floor(Math.random() * 100);
}

function randomAlp() {
    let num = Math.floor(Math.random() * items.length);
    return items[num];
}

genButton.addEventListener("click", () => {
    let num = genNum();
    let alp = randomAlp();
    genArea.innerText = `${num}${alp}`;
});





console.log("ankit gadha hai");