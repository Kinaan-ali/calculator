
let equation = "";
const multiDiviPatt = /[×x÷]/
function calculation (token) {
    if (token === "=") {
        return;
    }
    equation = equation + token;
    console.log(equation);
}
function operation () {
    if (multiDiviPatt.test(equation)) {
        equation = equation
            .replace(/[×x]/g, " * ")
            .replace(/÷/g, " / ")
            .replace(/\+/g, " + ")
            .replace(/-/g, " - ");
    }
    splitEquation = equation.split(" ")
    for (let i = 0; i < splitEquation.length; i++) {
        let numBef = 0;
        let numAft = 0;
        switch (splitEquation[i]) {
            case "*":
                numBef = Number(splitEquation[i - 1]);
                numAft = Number(splitEquation[i + 1]);
                const multResult = numBef * numAft;
                numBef = 0;
                numAft = 0;
                console.log(multResult);
                
                break;
            case "/":
                numBef = Number(splitEquation[i - 1]);
                numAft = Number(splitEquation[i + 1]);
                const divResult = numBef / numAft;
                numBef = 0;
                numAft = 0;
                console.log(divResult);
                break;
            case "+":
                numBef = Number(splitEquation[i - 1]);
                numAft = Number(splitEquation[i + 1]);
                const addResult = numBef + numAft;
                numBef = 0;
                numAft = 0;
                console.log(divResult);
                break;
            case "-":
                numBef = Number(splitEquation[i - 1]);
                numAft = Number(splitEquation[i + 1]);
                const subResult = numBef - numAft;
                numBef = 0;
                numAft = 0;
                console.log(divResult);
                break;

                
        }
        
    }
    console.log(splitEquation);
    // console.log("Normalized equation:", equation); /[+\-*/]/
}


let btns = document.querySelectorAll("button");
let equals = document.getElementById("equals");
for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', () => calculation(btns[i].textContent))
    
}

equals.addEventListener('click', () => operation(equation))
// let del = document.getElementById("delete");
// del.addEventListener('click', () => console.log(del.textContent))
