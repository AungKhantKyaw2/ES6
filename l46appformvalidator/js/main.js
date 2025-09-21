//Import 
import { formstateproxyfun } from "./stateProxy.js";

//UI 

const form = document.getElementById("form");
const errorsdiv = document.getElementById("errors");


const state={
    name:'',
    age:'',
    email:''
};

const stateProxyfun = formstateproxyfun(state,displayerrors);

console.log(stateProxyfun);


function displayerrors(htmlmsg){
    errorsdiv.innerHTML = htmlmsg;
}



form.addEventListener('input',e=>{
    // console.log(e.target.id,e.target.value);
    // console.log(e);
    stateProxyfun[e.target.id] = e.target.value;
    console.log(stateProxyfun);
});
form.addEventListener("submit",e=>{
    e.preventDefault();

    if(errorsdiv.innerHTML){
        alert("Please fix errors first");
    }else{
        alert("Form submitted");
    }

    console.log("hay");
});



///=>exe 1

// const colors = [
//     ["red","#1111"],
//     ["green",null],
//     ["blue","#2222"],
//     ["white",undefined],
//     ["black","#000"],
// ];

// const filtercolors = colors.filter(([_,color])=>color);
// console.log(filtercolors);//[0: (2) ['red', '#1111'] 1: (2) ['blue', '#2222'] 2: (2) ['black', '#000']] length: 3 [[Prototype]] :Array(0)

// // ex1 ex2 

// const colours=[

//     ["red","#1111"],
//     ["","#2222"],
//     [null,"#3333"],
//     ["white","4444"],
//     [undefined,"#5555"],
// ];

// const filtercolours = colours.filter(([colour])=>colour);
// console.log(filtercolours); //[0: (2) ['red', '#1111'] 1:(2) ['white', '4444']] length:2

// //=>exe 3
// const paints = [
//     ["red","#1111"],
//     ["green",null],
//     ["blue","#2222"],
//     ["white",undefined],
//     ["black","#000"],
// ];

// const filterpaints = paints.filter(([_,paint])=>paint)
// .map(([key,value])=>`${key}:${value}`).join('<br/>');

// console.log(filterpaints);//red:#1111<br/>blue:#2222<br/>black:#000

//18VF

//25MN