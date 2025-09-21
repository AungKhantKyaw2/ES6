//---------------ex1----------------
console.log("i am file B");


//---------------ex2----------------


export function myfunone(){
console.log("i am myfunone from file B");
}

//---------------ex3----------------
// let greeting ="Hello Good Night Sir!";
// let id = 100;
// export {greeting ,id};

// export let greeting ="Hello Good Night Sir!";
// export let id =1001;

// export let greeting="Hello Good Night Sir!",id =1001;


// let greeting ="Hello Good Night Sir!";
// let id = 1001;
// export {greeting as sayhi,id};

// export let greeting ="Hello Good Night Sir!",id=1001
// export function myfuntwo(){
//     console.log("Hello i am fun two");
// }

//---------------ex4----------------

// Method 1
// let hifi ="Min ga lar par";
// export {hifi as default};



// Method 2
// let meassage ="Hello Sir";
// export default meassage;


// let welcome ="Hello";
// let id = 1002;
// export default [welcome,id];

let id =1003;
 export default{
     idx:id,
     fullname:"Honey Nway Oo",
     age:25
};


// export default function(){
//     console.log("Hello i am default function");
// }