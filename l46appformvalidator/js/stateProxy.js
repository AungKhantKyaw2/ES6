import FormValidator from "./FormValidator.js";

const validatorObj = new FormValidator();


export function formstateproxyfun(stateobj,displayerrorsfun){
        
        return new Proxy(stateobj,{

             set(target,property,value){
                target[property] = value;
     
                    validatorObj.validate(property,value);
                    displayerrorsfun(validatorObj.geterrors());//{name:"Name is too short", age: "Must be 18+",email:"Invalid email"}
                    return true;
             }
        });
}
