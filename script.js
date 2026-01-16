let firstNumber = ""

let operator 

let secondNumber = ""



let operatorTyped = false

function sum(a,b) {
    return(a+b)
}

function subtraction(a,b) {
    return(a-b)
}

function multiply(a,b) {
    return(a*b)
}

function divide(a,b) {
    if (b === 0) {
        return "Error"
    } else
        return(a/b)
}




let result = document.getElementById("result")

let display = []

display.push(firstNumber)
display.push(secondNumber)

function updateDisplay() {
    let output = display.join("")
    if (output.length > 4) {
        display.shift()
    }

    result.textContent = output
}

let button = document.querySelectorAll(".buttons.number")

button.forEach (btn => {
    btn.addEventListener("click", ()=> {
    if (operatorTyped == false) {
        firstNumber += btn.innerHTML
    } else
        secondNumber += btn.innerHTML 
    display.push(btn.innerHTML)
    updateDisplay()
    console.log(firstNumber)
    console.log(secondNumber)
    
})
})

let operatorsTyped = 0

function equal () {
    let calculatedResult = calculate()
    result.textContent = calculatedResult
    firstNumber = calculatedResult
    operatorTyped = false
    display.length = 0
    operator = ""
    display.push(calculatedResult)
    secondNumber = ""
}

let operators = document.querySelectorAll(".buttons.operator")

operators.forEach (btn => {
    btn.addEventListener("click", ()=> {
    display.push(btn.innerHTML)
    updateDisplay()
    if (operatorTyped == false) {
        operatorTyped = true
    } else
        operatorTyped = false

    operatorsTyped += 1

    if (operatorsTyped == 2 && firstNumber != "" && secondNumber != "") {
        operatorsTyped = 1
        equal()
        display.push(btn.innerHTML)
        updateDisplay()
        operator = btn.innerHTML
        if (operatorTyped == false) {
            operatorTyped = true
        } else
            operatorTyped = false
        } 
        operator = btn.innerHTML
        

    
})
})

function calculate() {
    let a = parseFloat(firstNumber)
    let b = parseFloat(secondNumber)
    if (operator == "+") {
       return sum(a, b)
    } else if (operator == "-") {
        return subtraction(a, b)
    } else if (operator == "/") {
        return divide(a, b)
    } else if (operator == "×") {
        return multiply(a, b)
    }

}

let equalsButton = document.getElementById("equalsButton")
equalsButton.addEventListener("click", ()=> {
    equal()
    operatorsTyped = 0

})

let clearButton = document.getElementById("clear")
clearButton.addEventListener("click", ()=> {
    display.length = 0
    firstNumber = ""
    secondNumber = ""
    operator = ""
    operatorTyped = false
    operatorsTyped = 0
    updateDisplay()
})



let deleteButton = document.getElementById("delete")
deleteButton.addEventListener("click", ()=> {
    let last = display[display.length -1]
    if (["×", "-", "+", "/"].includes(last)) {
        operator = ""
        operatorTyped = false
        operatorsTyped -= 1
    }
    else if (operatorTyped == false) {
        firstNumber = firstNumber.slice(0, -1)
    } else if (operatorTyped == true) {
        secondNumber = secondNumber.slice(0, -1)
    }
    display.pop()
    updateDisplay()
})


















