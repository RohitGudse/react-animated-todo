export default function RoomList({ setRoom }) {
  const rooms = ["general", "react", "firebase"];

  return (
    <div>
      {rooms.map(r => (
        <button key={r} onClick={() => setRoom(r)}>
          {r}
        </button>
      ))}
    </div>
  );
}
