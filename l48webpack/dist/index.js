"use strict";

require("./style.css");
var city = "Yangon";
console.log("Hello ".concat(city));
var message = function message() {
  var country = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "Thailand";
  return "Hello ".concat(country);
};
document.getElementById("app").textContent = message("Myanmar");
