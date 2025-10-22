const prompt = require('prompt-sync')();
let price= parseInt(prompt("what is your age "));

let result = price<12?"8":"15";

console.log("The price will be $" + result )