//Immutability object
import {produce} from "immer"
  //Method 1

  const employee= {name:"Hsu Myat",age:20};
  const newemployee = Object.assign({},employee,{name:"Aye Aye"});

  console.log(employee);
  console.log(newemployee);

  //Method 2

  const staff = {name:"Aung Htet",age:30};
  
  const newstaff = {...staff,name:"Htet Aung"};
     
  console.log(staff);//{name: 'Aung Htet', age: 30}

  console.log(newstaff);//{name: 'Htet Aung', age: 30}


  const student = {
        name:"Thuzar",
        age:18,
        contact:{
        city:"Yangon",
        country:"Myanmar"
        }
  };
//const newstudent={
 //       ...student,
//        name:"Muyar"
//};

//newstudent.contact.city="Bago";// If we use this way , city will changed both objects

const newstudent={
    ...student,
    name:"Muyar",
    contact:{
        ...student.contact,
        city:"Mandalay"
    }
};


console.log(student);//{name: 'Thuzar', age: 18, contact: {…}}
console.log(newstudent);//{name: 'Muyar', age: 18, contact: {…}}

//with immer 
const newstudentbyimmer =produce(student,data=>{
        data.name = "Kyipyar";
        data.contact.city ="PyinOoLwin";
});

console.log(student);//{name: 'Thuzar', age: 18, contact: {…}}
console.log(newstudent);//{name: 'Muyar', age: 18, contact: {…}}

console.log(newstudentbyimmer);



// <!-- https://immerjs.github.io/immer/ -->
//  <!-- npm install immer  -->

//   <!-- node index js  -->