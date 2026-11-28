
let equation = "";
let multiDiviPatt = true;
let bracketsCon = true;
let addSub = true;
let percentage = true;
let error = false;
let prevResult = 0;
let historyRes = false;
let screen = document.getElementById("screen");
let upperScr = document.getElementById("upper");

let lowerScr = document.getElementById("lower");
lowerScr.textContent = 0;

let result = 0;

let btns = document.querySelectorAll("button");
let equals = document.getElementById("equals");
// let delBtn = document.getElementById("delete");
// let clrBtn = document.getElementById("clear");
for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', () => calculation(btns[i].textContent))
    // btns[i].addEventListener('mouseenter', () => {
    //     btns[i].style.backgroundColor = "#5251518e";
    // })
    // btns[i].addEventListener('mouseleave', () => {
    //     btns[i].style.backgroundColor = "#696868";
    // })
}
equals.addEventListener('click', () => operation(equation))







function calculation (token) {
    if (token === "=") {
        return;
    } else if (token === "del") {
        equation = equation.slice(0, -1);
        lowerScr.textContent = equation;
        
        upperScr.textContent = "";
    } else if (token === "AC") {
        equation = "";
        lowerScr.textContent = 0;
        historyRes = false;
        prevResult = 0;
        
        upperScr.textContent = "";
        console.log(equation);
    } else {
        equation = equation + token;
        lowerScr.textContent = equation;
        
        upperScr.textContent = "";
        console.log(equation);
    }
    // equation = equation + token;
    // lowerScr.textContent = equation;
    
    // upperScr.textContent = "";
    // console.log(equation);

    
}



function removeEmptyStrings (equation) {
    for (let i = 0; i < equation.length; i++) {
        if (equation[i] === "") {
            equation.splice(i, 1);
            i -= 1;
        }
    }
}


function multDiv (equation) {
    console.log("multdiv called");
    console.log(equation);
    multiDiviPatt = true;
    addSub = true;
    console.log("prev result:");
    console.log(prevResult);
    if (historyRes === true && /[\+\-\*\/]/.test(equation[0]) === true) {
        equation.unshift(prevResult);
    }
    console.log("pushed equation");
    console.log(equation);


    if (equation.length === 0) {
        multiDiviPatt = false;
        addSub = false;
        
    }
    while(percentage) {
        for (let i = 0; i < equation.length; i++) {
            if (!/%/.test(equation)) {
                percentage = false;
                break;
            } 
            
            percentIndex = equation.indexOf("%");
            numBef = Number(equation[percentIndex-1]);
            let numPerc = (numBef/100);
            equation.splice((percentIndex-1), 2, numPerc);
            
        }
    }

    while(multiDiviPatt) {
        for (let i = 0; i < equation.length; i++) {    
            if (!/[\*\/]/.test(equation)) {
                multiDiviPatt = false;
                break;
            }
            
            if (/\*/.test(equation[i]) || /\//.test(equation[i])) {
                // if (/\*/.test(equation[i])) {
                //     numBef = Number(equation[i-1]);
                //     numAft = Number(equation[i+1]);
                //     let multResult = numBef * numAft;

                //     equation.splice(i - 1, 3, multResult);
                //     i = Math.max(-1, i - 2);
                // } 
                if (/\*/.test(equation[i])) {
                
                    numBef = Number(equation[i-1]);
                    if (i > 0 && !Number.isNaN(numBef)) {
                        numAft = Number(equation[i+1]);
                        let multResult = numBef * numAft;
                        equation.splice(i - 1, 3, multResult);
                        i = Math.max(-1, i - 2);
                    } else {
                        numAft = Number(equation[i+1])
                        
                        multiDiviPatt = false;
                        equation.splice();
                        error = true;
                    }
                    
                } 
                    // if (/\//.test(equation[i])) {
                    //     numBef = Number(equation[i-1]);
                    //     numAft = Number(equation[i+1]);
                    //     let divResult = numBef / numAft;
                    //     equation.splice(i - 1, 3, divResult);
                    //     i = Math.max(-1, i - 2);
                    // }
                if (/\//.test(equation[i])) {
                    
                    numBef = Number(equation[i-1]);
                    if (i > 0 && !Number.isNaN(numBef)) {
                        numAft = Number(equation[i+1]);
                        let divResult = numBef / numAft;
                        equation.splice(i - 1, 3, divResult);
                        i = Math.max(-1, i - 2);
                    } else {
                        numAft = Number(equation[i+1])
                        multiDiviPatt = false;
                        equation.splice();
                        error = true;
                    }
                    
                } 
            } 
            
        }
            
    }


    while (addSub) {
        for (let i = 0; i < equation.length; i++) {
            if (!equation.includes("+") && !equation.includes("-")) {
                addSub = false;
                break;
            }
            if (/\+/.test(equation[i]) || /\-/.test(equation[i])) {
                if (equation[i] === "-" ) {
                    
                    numBef = Number(equation[i-1]);
                    if (i > 0 && !Number.isNaN(numBef)) {
                        numAft = Number(equation[i+1]);
                        let subResult = numBef - numAft;
                        equation.splice(i - 1, 3, subResult);
                        i = Math.max(-1, i - 2);
                    } else {
                        numAft = equation[i+1] * -1;
                        equation.splice(i, 2, numAft);
                    }
                    
                } 
                
                if (equation[i] === "+" ) {
                    
                    numBef = Number(equation[i-1]);
                    if (i > 0 && !Number.isNaN(numBef)) {
                        numAft = Number(equation[i+1]);
                        let addResult = numBef + numAft;
                        equation.splice(i - 1, 3, addResult);
                        i = Math.max(-1, i - 2);
                    } else {
                        numAft = equation[i+1]
                        equation.splice(i, 2, numAft);
                    }
                    
                } 
            }
        }
        
    
    }

    

}


function brackets(splitEquation) {
    
    console.log("brackets function start");
    console.log(splitEquation);
    let bracketArray = [];
    while (bracketsCon) {
        let numberToMultiply = 0;
        //check if brackets are in the equation
        if (!/[\(\)]/.test(splitEquation)) {
            //if no brackets are left within the equation, the condition is false and break out the loop
            bracketsCon = false;
            break;
        }
        //find the closing bracket and the corresponding opening bracket
        closingBracket = splitEquation.indexOf(")");
        startingBracket = splitEquation.lastIndexOf("(", closingBracket);
        if (closingBracket-startingBracket === 1) {
            bracketsCon = false;
            splitEquation.splice(startingBracket, 2);
            break;
        }
        //if either exists, go into the for loop
        if (closingBracket > -1 && startingBracket > -1) {
            //loop through the numbers beteen the closing brackets
            for (let v = startingBracket+ 1; v < closingBracket; v++) {
                
                //add them into a new array
                bracketArray.push(splitEquation[v]);   
            }
            //calculate whatever is within the brackets
            multDiv(bracketArray);
            //remove the brackets and the numbers between them from the starting array
            if (bracketArray[0] !== undefined) {
                if (startingBracket > 0) {
                    const prevToken = splitEquation[startingBracket - 1];
                    if (prevToken !== "" && prevToken !== undefined) {
                        const prevNum = Number(prevToken);
                        if (!Number.isNaN(prevNum)) {
                            if (prevToken === "-") {
                                
                            }
                            bracketArray[0] *= prevNum;
                            
                        }
                    } 
                    if (prevToken === "-") {
                        bracketArray[0] *= -1;
                        splitEquation.splice(startingBracket-1, (closingBracket - startingBracket)+1, bracketArray[0]);
                        bracketArray = [];   
                    } else {
                        splitEquation.splice(startingBracket-1, (closingBracket - startingBracket)+1, bracketArray[0]);
                        bracketArray = [];  
                    }
                    
                    
                    
                } else {
                splitEquation.splice(startingBracket, (closingBracket - startingBracket)+1, bracketArray[0]);
                bracketArray = [];
                }
            }
            //leaves the loop and checks again if there is anymore left

        } else {
            if (closingBracket > -1) {
                splitEquation.splice(closingBracket, 1);
            } else {
                const strayOpen = splitEquation.indexOf("(");
                if (strayOpen > -1) {
                    splitEquation.splice(strayOpen, 1);
                }
            }
        }
    }
    
    console.log("bracketsArray:")
    console.log(bracketArray);
}



function operation () {
    
    bracketsCon = true;
    
    
    
    equation = equation
        .replace(/[×x]/g, " * ")
        .replace(/÷/g, " / ")
        .replace(/\+/g, " + ")
        .replace(/\(/g, " ( ")
        .replace(/\)/g, " ) ")
        .replace(/--/g, " + ") 
        .replace(/%/g, " % ") 
        .replace(/-/g, " - ");
    
    let splitEquation = equation.split(" ");
    console.log("operation function start:")
    console.log(splitEquation);
    removeEmptyStrings(splitEquation);
    console.log("after removeEmptyString function");
    console.log(splitEquation);

    
    brackets(splitEquation);
    console.log("^the bracket function was called and returend this")
    multDiv(splitEquation);
    console.log("^the multdiv function was called, this should be after the bracket")


    //now add the results
    for (let i = 0; i < splitEquation.length; i++) {
        const raw = splitEquation[i];
        const num = Number(raw);
        
        if (error === false) {
            if (raw !== "" && !Number.isNaN(num)) {
                result += num;
            }
            historyRes = true;
            result = Math.round(result * 100) / 100;
            lowerScr.textContent = result;
            prevResult = result;
            equation = equation
                .replace(/\*/g, "×")
                .replace(/\//g, "÷")
            upperScr.textContent = equation;
            
            
        } else {
            console.log("SyntaxError");
            lowerScr.textContent = "SyntaxError"
            equation = equation
                .replace(/\*/g, "×")
                .replace(/\//g, "÷")
            upperScr.textContent = equation + "?";
        }
        


    }
    
    
    
    equation = "";
    splitEquation= [];
    console.log("result:")
    console.log(result);
    result = 0;
    
    
}









