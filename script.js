"use strict";

let input1 = Number(prompt("Enter first number: "))
let input2 = Number(prompt("Enter second number: "))
let op = prompt("Enter the desired operation: ")

let randNum = Math.random()

if(randNum < 0.1)
{
    console.log("Faulty Operation Alert!")
    if (op == "+") { console.log(input1 - input2) }
    else if (op == "-") { console.log(input1 / input2) }
    else if (op == "*") { console.log(input1 + input2) }
    else if (op == "/") { console.log(input1 ** input2) }
    else { console.log("Invalid operator") }
}

else
{
    if (op == "+") { console.log(input1 + input2) }
    else if (op == "-") { console.log(input1 - input2) }
    else if (op == "*") { console.log(input1 * input2) }
    else if (op == "/") { console.log(input1 / input2) }
    else if (op == "**") { console.log(input1 ** input2) }
    else { console.log("Invalid operator") }
}
