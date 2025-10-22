const prompt = require('prompt-sync')();
let day = prompt("what is the day of the week ");

let result = (day==="Saturday" || day==="Sunday") ? "weekend":"weekday";

console.log("Today is a " + result );