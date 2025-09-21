

console.log("i am file A");
//  import "./fileb.js";

//---------------ex1----------------
//  import ("./fileb.js" );

//  import ("./fileb.js" );
//  import ("./fileb.js" );
//  import ("./fileb.js" );

//  -------------------------



//---------------ex2----------------


// import {myfunone} from "./fileb.js";
// myfunone();

// import {myfunone as myvipfunction} from "./fileb.js";
// myvipfunction();

//---------------ex3----------------

// import {greeting} from "./fileb.js";
// console.log(greeting);

// import {id,greeting } from "./fileb.js";
// console.log(id);
// console.log(greeting);

// import {greeting,id as idx } from "./fileb.js";
// console.log(idx);
// console.log(greeting);

// import {sayhi,id as idx } from "./fileb.js";
// console.log(idx);
// console.log(sayhi);

// import {id,greeting,myfuntwo} from "./fileb.js";
// console.log(id);
// console.log(greeting);
// myfuntwo();


//---------------ex4----------------

// import hifi from "./fileb.js";
// console.log(hifi);

// import message from "./fileb.js";
// console.log(message);

// import datas from "./fileb.js";
// console.log(datas);
// console.log(datas[0]);
// console.log(datas[1]);

import persondata from  "./fileb.js";
console.log(persondata);
console.log(persondata.idx);
console.log(persondata.fullname);
console.log(persondata.age);



// import getfun from "./fileb.js";
// getfun();

//npm init -y
//do not forget to put "type": "module" in package.json
//npm run test