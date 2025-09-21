
//=>WeakMap()


 //exe 3

 const _brandname=new WeakMap();
 const _network= new WeakMap();
 const _color =new WeakMap();

export class Phone{
     constructor(brand,network,color){
         _brandname.set(this,brand);
         _network.set(this,network);
         _color.set(this,()=>{
             return `My iPhone is ${color} color.`;
         });
     }

     getbrandname(){
         return _brandname.get(this);
     }
     getnetwork(){
         return _network.get(this);
     }
     getcolor(){
         return _color.get(this)();
     }
 }


//  16WW 





