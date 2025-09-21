import {Phone} from "./phone.js";

const phoneObj = new Phone("I phone","5G","Rose");

console.log(phoneObj._brandname);//undefined
console.log(phoneObj.getbrandname());//i Phone
console.log(phoneObj.getnetwork());//5G
console.log(phoneObj.getcolor());//My iPhone is Rose color.

// console.log(_brandname.get(phoneObj));//error
// console.log(_network.get(phoneObj));//error
// console.log(_color.get(phoneObj));//error
