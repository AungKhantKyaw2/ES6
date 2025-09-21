import {People} from "./people.js";


const peopleObj = new People("Yoon Yoon");


// console.log(personObj._fullname);//undefined
console.log(peopleObj.getname());//Yoon Yoon (method 1)
// console.log(_fullname.get(peopleObj));//Error  Note : direct WeakMap access(only possible inside the current file not use in other files)
