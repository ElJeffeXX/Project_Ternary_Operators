const prompt = require('prompt-sync')();
let amount= parseInt(prompt("what is the purchase amount "));

let result = amount>=100?"10":"0";

console.log("You will be offered a " + result + "% discount")                                    