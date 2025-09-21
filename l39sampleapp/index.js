
import {BookManage} from "./app.js";

const manage = new BookManage();

//Add books
manage.addBook("Book One","Aung Kyaw",2024);
manage.addBook("Book Two","Su Su",2023);
manage.addBook("Book Three","Yu Yu",2022);
manage.addBook("Book Four","Zaw Zaw",2021);
manage.addBook("Book Five","Aung Kyaw",2020);
manage.addBook("Book Six","Aung Kyaw",2019);
manage.addBook("Book Seven","Aung Kyaw",2018);

//List books
manage.listBooks();

//Search books

const authorname ="Su Su";
const getfilters= manage.searchbyauthor(authorname);
console.log(getfilters);

for(const {title,year} of getfilters){
    console.log(`Book title: ${title} publish in Year: ${year}`);
}


// 11OV