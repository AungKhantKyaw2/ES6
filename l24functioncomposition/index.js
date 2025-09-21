
import pkg  from "lodash/fp.js";
const {compose} = pkg; //Destructure
const {pipe} =pkg;

function sayhello(){
    return  function(){
          return 'Hello friend. How are you .';
    }
}

let getfun = sayhello();
let printmsg =getfun();

console.log(printmsg);


//=> (Method 1)

function sumfun(num1){
    return function(num2){
        return num1+num2;
    }
}

let getsumfun = sumfun(5);
let resulta1 = getsumfun(10);
console.log(resulta1);//25


let resulta2= sumfun(50);//
console.log(resulta2(1));//51

let resulta3= sumfun(50)(200);
console.log(resulta3);//250


//=>Shorthand(Method 2)

let multifun = (num1) => num2 => num1*num2;


let getmultifun = multifun(5);
let resulttone = getmultifun(2);
console.log(resulttone);//10

let resulttwo = multifun(50);
console.log(resulttwo(2));//100

let resultthree = multifun(25)(4);
console.log(resultthree);//100


let username =" Hsu Lae";

const removespace =(name)=>name.trim();

const setuppercase=(name)=>name.toUpperCase();
const sentmeassage1 = (name)=>`Hello ${name}. Have a nice day`;

const sentmeassage2 =(name)=> (message)=>`Hello ${name} ,${message} `;

const sentmeassage3 =(message)=> (name)=>`Hello ${name} ,${message} `;



//Without loadash
const result1 = sentmeassage1(setuppercase(removespace(username)));//Hello HSU LAE. Have a nice day
console.log(username);
console.log(result1);



//Without loadash
const result2 = sentmeassage2(setuppercase(removespace(username)))("Have a nice day");
console.log(result2);

// with loadsh(using compose)
const rstthree =compose(sentmeassage1,setuppercase,removespace);//excute from right to leftt
console.log(rstthree(username));



// with loadsh  (using pipe)
const rsttfour =pipe(removespace,setuppercase,sentmeassage1);//excute from left to right
console.log(rsttfour(username));//Hello HSU LAE ,Nice to meet you




// with loadsh(using compose)
const rsttfive=compose((name)=>sentmeassage2(name)("Nice to meet you"),setuppercase,removespace);
console.log(rsttfive(username));


// with loadsh  (using pipe)
const rsttsix =pipe(removespace,setuppercase,(name)=>sentmeassage2(name)("Nice to meet you"));//excute from left to right
console.log(rsttsix(username));//Hello HSU LAE ,Nice to meet you

const rsttseven =pipe(removespace,setuppercase,sentmeassage3("Nice to meet you"));//excute from left to right
console.log(rsttseven(username));//Hello HSU LAE ,Nice to meet you


//node index.js

//https://lodash.com/
// $ npm i --save lodash