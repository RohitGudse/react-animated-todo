import { useState } from "react";
import { v4 as uuid } from "uuid";
import Header from "./ui/Header";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import FilterBar from "./components/FilterBar";
import Stats from "./components/Stats";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    setTodos([...todos, { id: uuid(), text, done:false }]);
  };

  const toggle = id => {
    setTodos(todos.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const remove = id => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filtered = todos.filter(t =>
    filter === "all" ? true :
    filter === "done" ? t.done :
    !t.done
  );

  return (
    <div style={{maxWidth:500, margin:"auto"}}>
      <Header />
      <TodoInput addTodo={addTodo}/>
      <FilterBar setFilter={setFilter}/>
      <TodoList todos={filtered} toggle={toggle} remove={remove}/>
      <Stats todos={todos}/>
    </div>
  );
}
