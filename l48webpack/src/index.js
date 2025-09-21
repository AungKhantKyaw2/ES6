import "./style.css";
let city ="Yangon";
console.log(`Hello ${city}`);



const message = (country="Thailand")=>`Hello ${country}` ;
document.getElementById("app").textContent = message("Myanmar");