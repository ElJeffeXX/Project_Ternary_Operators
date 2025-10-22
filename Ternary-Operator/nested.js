const prompt = require('prompt-sync')();
let age= parseInt(prompt("what is your age "));

let result = age<13?"child":
             age<20?"teen":
             age<60?"adult":
             "Senior";

console.log("You are a " + result )