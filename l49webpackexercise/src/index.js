import "./style.css";

import TodoForm from "./components/todoform";

const app = document.getElementById('app');

console.log(typeof app);

new TodoForm(app);