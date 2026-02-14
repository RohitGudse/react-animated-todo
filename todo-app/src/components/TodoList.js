import TodoItem from "./TodoItem";
import Empty from "../ui/Empty";

export default function TodoList({ todos, toggle, remove }) {
  if(!todos.length) return <Empty/>;

  return (
    <div>
      {todos.map(t=>(
        <TodoItem
          key={t.id}
          todo={t}
          toggle={toggle}
          remove={remove}
        />
      ))}
    </div>
  );
}
