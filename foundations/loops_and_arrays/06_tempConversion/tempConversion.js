const convertToCelsius = function(temp) {
 
  let number = (temp - 32) * 0.555555556;
  let rounded = Math.round(number * 10) / 10;

  return rounded;
};

const convertToFahrenheit = function(temp) {
  let number = temp * 1.8 + 32;
  let rounded = Math.round(number * 10) / 10;

  return rounded;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
