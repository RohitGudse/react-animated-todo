import { motion } from "framer-motion";

export default function TodoItem({ todo, toggle, remove }) {
  return (
    <motion.div
      initial={{opacity:0,x:-20}}
      animate={{opacity:1,x:0}}
      exit={{opacity:0}}
      style={{display:"flex", gap:10}}
    >
      <input
        type="checkbox"
        checked={todo.done}
        onChange={()=>toggle(todo.id)}
      />

      <span style={{
        textDecoration: todo.done ? "line-through":"none"
      }}>
        {todo.text}
      </span>

      <button onClick={()=>remove(todo.id)}>X</button>
    </motion.div>
  );
}
