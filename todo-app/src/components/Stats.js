export default function Stats({ todos }) {
  const done = todos.filter(t=>t.done).length;

  return (
    <p>
      Total: {todos.length} | Done: {done}
    </p>
  );
}
