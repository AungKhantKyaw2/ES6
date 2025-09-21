
//=>WeakMap()

//exe 1
const _fullname = new WeakMap();

export class People{
     constructor(name){
          //protected property with weakMap
         _fullname.set(this,name);
     }

     getname(){
         return _fullname.get(this);
     } 

}

