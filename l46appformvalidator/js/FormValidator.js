export default class FormValidator{

    constructor(){
        this.errors ={
    
        };
    }

    validate(fieldname,value){
        switch(fieldname){
            case "name":
                this.errors.name  = value.length < 3  ? "Name is too short" : "";
                break;

            case "age":
                this.errors.age = value <18 ? "Must be 18+" : "";
                break;
            
            case "email":
                this.errors.email = !value.includes("@") ? "Invalid email" : ""; 
                break;   
        }

    }


    geterrors(){

        //`Name: Name too short <br/> Age: Must be 18+ <br/> EMail:Invalid email`
         
        console.log(this.errors);//{name:"Name is too short", age: "Must be 18+",email:"Invalid email"}
        console.log(Object.entries(this.errors));//


        return Object.entries(this.errors)
        .filter(([_,error])=>error)
        .map(([key,val])=>`${key}:${val}`)
        .join("<br/>");
    }
}