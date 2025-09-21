import Book from "./book.js";
export class BookManage{
    constructor(){
        this.books=[];
    }

    addBook=(title,author,year)=>{
       const newbook = new Book(title,author,year);
         this.books.push(newbook);
         console.log(`New book created: ${title}`);
    }
    listBooks=()=>{
        console.log("All books list:");
        this.books.forEach((book,index)=>{
            console.log(`${++index}. ${book.bookinfo()}`);
        });
    }
     searchbyauthor=(author)=>{
      return this.books.filter((book)=>book.author.toLowerCase()===author.toLowerCase());
     }
}