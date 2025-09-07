const kelvin = 293;
// this is the baseline temperature for today in kelvin format

const celsius = kelvin - 273;
// variable for conversion of kelvin to celsuis

var fahrenheit = celsius * (9/5) +32;
// variable for conversion of celsuis to fahrenheit
// this variable can be reassigned

Math.floor(fahrenheit);
// rounds down the value of fahrenheit to the nearest wbole number

var TEMPERATURE = fahrenheit;

console.log(`The temperature is ${TEMPERATURE} degrees Fahrenheit.`);
