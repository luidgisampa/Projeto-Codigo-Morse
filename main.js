var word = prompt("Informe uma palavra: ")

var alfabeto = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P",
    "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];

const morseAlfabeto = [
  '.-', '-...', '-.-.','-..', '.', '..-.', '--.', '....', '..', '.---', '-.-','.-..',
  '--', '-.', '---', '.--.', '--.-', '.-.', '...', '-', '..-', '...-', '.--', '-..-',
  '-.--', '--..'
];

function alfToNumber(n){
    let inputSplit = n.split("");
    let code = [];
    
    for (let j = 0; j < inputSplit.length; j++) {
        for (let i = 0; i < alfabeto.length; i++) {
            if (inputSplit[j].toUpperCase() == alfabeto[i]) {
                code.push(i);
            }
        }
    };
    return code.join("");
}

function alfToMorse(n) {
    let inputSplit = n.split("");
    let finalCode = [];

    for (let j = 0; j < inputSplit.length; j++) {
        for (let i = 0; i < alfabeto.length; i++) {
            if (inputSplit[j].toUpperCase() == alfabeto[i]) {
                finalCode.push(morseAlfabeto[i]);
            }
        }
    }
    return finalCode.join(" ");
}

console.log("Criptografia Númerica:", alfToNumber(word));
console.log("Criptografia (Código Morse):", alfToMorse(word));
