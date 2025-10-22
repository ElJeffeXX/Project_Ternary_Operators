const prompt = require('prompt-sync')();
let temp= parseInt(prompt("what is the tempature "));

let result = temp>30?"hot":"Normal";

console.log("The tempature today will be " + result )